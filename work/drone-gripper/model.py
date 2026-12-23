"""Second version of the gripper calculation. It starts from the motor and finds the largest load the claw can hold."""

GRAVITY = 9.81
KGCM = GRAVITY / 100 * 0.0980665 / 0.0981      # one kg·cm in newton metres
DRONE = 9.0


def solve(v):
    pull = v["m"] * v["n"] * GRAVITY
    pads = 2 * v["c"]
    arm = v["L"] / 1000
    # what the motor can do
    squeeze = v["T"] * KGCM * v["G"] / 2 / arm
    can_hold = squeeze * v["mu"] * pads
    # what the load asks for
    each = pull / pads / v["mu"]
    # balance: take moments about the centre of the drone
    middle = (v["m"] * v["d"] + DRONE * 0) / (v["m"] + DRONE)
    return {"W": pull, "N": each, "need": each * arm * 2 / KGCM, "SF": can_hold / pull, "shift": middle}
