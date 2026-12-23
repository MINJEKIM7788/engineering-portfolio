# Rotor swing during a fault

A fault stops a generator from sending power, so its rotor speeds up. This page shows how far the rotor angle moves before the breaker clears the fault.

**[Open the interactive page](https://minjekim7788.github.io/engineering-portfolio/projects/rotor-swing/)**

![Preview](preview.png)

*Power systems, 4PD3 Power Systems*

## Why it matters

If the rotor angle moves too far, the generator loses step with the grid and must be disconnected. This is why protection engineers count breaker time in cycles.

## Calculation

1. **Change cycles to seconds**

   $$t_c=\frac{\text{cycles}}{f}$$

2. **Find the acceleration**

   $$\alpha=\frac{\pi f}{H}P_m$$

3. **Find the angle increase**

   $$\Delta\delta=\frac{1}{2}\alpha t_c^2\times\frac{180}{\pi}$$

## Key points

- The angle grows with the square of the fault time, so clearing twice as fast gives one quarter of the movement.
- A larger inertia constant gives a slower swing.

## Limits

The model assumes zero electrical power during the fault, constant turbine power and no damping. It finds the angle at clearing, not whether the machine is stable afterwards.

Built with AI help (Claude). The JavaScript and Python versions were written separately and compared at three sets of inputs.
