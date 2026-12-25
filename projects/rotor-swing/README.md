# Rotor swing during a fault

A short circuit at a generator's terminals stops it from sending out power, but the turbine keeps pushing. This page shows how far the rotor moves ahead of the grid before the fault is cleared.

<!--film-->
[![A moving picture from the film](film.webp)](https://minjekim7788.github.io/engineering-portfolio/watch/?f=projects/rotor-swing)

▶ **[Watch the 3D film with sound](https://minjekim7788.github.io/engineering-portfolio/watch/?f=projects/rotor-swing)** (50 seconds). It opens on my site, because GitHub cannot play films.
<!--/film-->

**[Open the page with the 3D model](https://minjekim7788.github.io/engineering-portfolio/projects/rotor-swing/)**

![3D model](preview.png)

A steam turbine on the left drives the generator, which is cut open to show the slotted rotor inside the stator core and its copper windings. On the dial, the green pointer is the grid and the orange pointer is the rotor. The dial moves in step with the grid, so the green pointer stands still.

## How the numbers are found

1. **Fault duration.** One cycle lasts 1/f seconds, so the number of cycles gives the time.

   $$t_f=\frac{n_{cycles}}{f}$$

2. **Rotor acceleration.** The unused turbine power speeds up the rotor. A larger inertia constant makes this slower.

   $$\alpha=\frac{\pi f}{H}(P_m-P_e),\quad P_e=0$$

3. **Speed gained.** This is the extra speed at clearing, compared with grid speed.

   $$\Delta\omega=\frac{\alpha t_f}{2\pi f}\times 100$$

4. **Angle gained.** The acceleration is constant, so the angle grows with time squared. The last factor changes radians to degrees.

   $$\Delta\delta=\frac{1}{2}\alpha t_f^2\times\frac{180}{\pi}$$

5. **Angle at clearing.** Add the angle gained to the angle before the fault.

   $$\delta_1=\delta_0+\Delta\delta$$

The fault is a three-phase short circuit at the generator terminals, so the electrical power is 0 pu while it lasts. Turbine power stays constant, damping is zero, and the rotor starts at grid speed. Angles are electrical angles, and power and H use the generator rating as their base. The calculation stops when the fault is cleared. The rotor is still faster than the grid at that point, so the angle keeps rising for a while. Checking whether the generator stays in step also needs the network voltages and reactances.

Made with AI help (Claude).
