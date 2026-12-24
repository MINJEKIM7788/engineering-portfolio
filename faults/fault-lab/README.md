# Fault lab: short circuits on a small grid

Choose one of five stations and one of four fault types. The page shows the current, the voltages, the relay and the breakers in slow motion.

**[Open the page](https://minjekim7788.github.io/engineering-portfolio/faults/fault-lab/)**

![Picture of the page](preview.png)

## Files

`faults.js` uses symmetrical components. `check.py` never uses them: it solves all 15 wires at once with real transformer windings. All 40 cases agree within 0.1 A.

Run the check with `python3 check.py`.

Made with AI help (Claude). This is for learning, not for real settings.
