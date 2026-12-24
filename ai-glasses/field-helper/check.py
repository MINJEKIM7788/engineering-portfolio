# A second version of the rules, written separately. It tries every possible order of actions.
# Run: python3 check.py          (all states)
#      python3 check.py table    (every state and action, to compare with the web page)
import json
import sys
from pathlib import Path

ACTIONS = "read2 read3 stop start open close lock unlock openHeat closeHeat lockHeat unlockHeat outlet test".split()
# The world: (pump runs, main switch on, main locked, heater breaker on, heater locked)
# The memory: (right pump, tried to start, meter checked, second supply known, zero measured, meter checked again)
START = ((1, 1, 0, 1, 0), (0, 0, 0, 0, 0, 0))


def world_after(w, action):
    run, main, lock, heat, heat_lock = w
    if action == "stop":
        run = 0
    elif action == "start":
        run = main or run
    elif action == "open":
        run = main = 0
    elif action == "close" and not lock:
        main = 1
    elif action == "lock" and not main:
        lock = 1
    elif action == "unlock":
        lock = 0
    elif action == "openHeat":
        heat = 0
    elif action == "closeHeat" and not heat_lock:
        heat = 1
    elif action == "lockHeat" and not heat:
        heat_lock = 1
    elif action == "unlockHeat":
        heat_lock = 0
    return run, main, lock, heat, heat_lock


def voltage(w):
    return 600 if w[0] else 120 if w[3] else 0


def isolated(w):
    """Both supplies are off and locked."""
    return w == (0, 0, 1, 0, 1)


def after(state, action):
    w, (right, tried, checked, second, zero, again) = state
    new = world_after(w, action)
    if action == "read2":
        right = 1
    if action == "start":
        tried = 0 if new[1] else (1 if new[2] else tried)
    if not (not new[1] and new[2]):
        tried = 0                          # without the main lock the start test means nothing
    if action == "outlet":
        if zero:
            again = 1
        else:
            checked = 1
    if action == "test":
        volts = voltage(new)
        second = second or volts == 120
        zero = int(volts == 0 and isolated(new) and right and tried and checked)
        again = 0
    if w[3] and not new[3]:
        second = 1                         # the glasses saw somebody open breaker 14
    if new != w and action not in ("lock", "lockHeat", "stop"):
        zero = again = 0                   # something changed, so an old measurement does not count
    return new, (int(right), int(tried), int(checked), int(second), zero, again)


def next_step(state):
    (run, main, lock, heat, heat_lock), (right, tried, checked, second, zero, again) = state
    order = [("find", right), ("stop", not run), ("open", not main), ("lock", lock), ("try", tried), ("prove", checked),
             ("openHeat", not (second and heat)), ("lockHeat", not second or heat_lock), ("test", zero), ("again", again)]
    return next((name for name, done in order if not done), "safe")


def everything():
    seen, todo = {START}, [START]
    while todo:
        s = todo.pop()
        for a in ACTIONS:
            t = after(s, a)
            if t not in seen:
                seen.add(t)
                todo.append(t)
    return seen


if __name__ == "__main__":
    states = everything()
    if "table" in sys.argv:
        name = lambda s: "".join(map(str, s[0] + s[1]))
        print(json.dumps({name(s): [next_step(s)] + [name(after(s, a)) for a in ACTIONS] for s in states}))
        sys.exit()
    unsafe = [s for s in states if next_step(s) == "safe" and not (isolated(s[0]) and voltage(s[0]) == 0)]
    print(len(states), "states,", len(states) * len(ACTIONS), "moves. The helper says 'safe' in", sum(next_step(s) == "safe" for s in states), "of them.")
    print("Says 'safe' with a supply on or without a lock:", len(unsafe), "times")
    wrong = 0
    for case in json.loads((Path(__file__).parent / "cases.json").read_text()):
        s = START
        for a in case["actions"]:
            s = after(s, a)
        ok = next_step(s) == case["step"]
        wrong += not ok
        print("ok   " if ok else "WRONG", case["name"], "->", next_step(s))
    sys.exit(bool(unsafe or wrong))
