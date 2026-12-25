# Synchronous generator: field current and reactive power

A generator on a strong grid gets its real power from the turbine. This page shows how the field current sets the reactive power, the rotor angle and the stator current.

<!--film-->
[![A moving picture from the film](film.webp)](https://minjekim7788.github.io/engineering-portfolio/watch/?f=generators/v-curve)

▶ **[Watch the 3D film with sound](https://minjekim7788.github.io/engineering-portfolio/watch/?f=generators/v-curve)** (53 seconds). It opens on my site, because GitHub cannot play films.
<!--/film-->

**[Open the page with the 3D model](https://minjekim7788.github.io/engineering-portfolio/generators/v-curve/)**

![3D model](preview.png)

The generator is cut open to show the rotor, whose copper field coils lie in slots and loop around at both ends. Direct current from the slip rings makes it a magnet that turns inside the stator, and the stator copper carries the power to the grid. The rings that cover the rotor coil ends are left out.

## How the numbers are found

1. **Rotor angle.** The field current gives E. The angle then follows from the real power.

   $$E=I_f,\quad \delta=\arcsin\left(\frac{P X_s}{E V}\right)$$

2. **Reactive power.** Q is positive when E cos δ is larger than the grid voltage.

   $$Q=\frac{E V\cos\delta-V^2}{X_s}$$

3. **Stator current.** Real and reactive power both need current.

   $$I=\frac{\sqrt{P^2+Q^2}}{V}$$

4. **Power factor.** This is the real power divided by the total apparent power.

   $$\cos\varphi=\frac{P}{\sqrt{P^2+Q^2}}$$

All values are per unit on the generator rating. The rotor is round, the stator resistance is ignored, there is no saturation and the grid voltage is fixed. The internal voltage E is proportional to the field current, and 1 pu field current gives rated voltage with no load. Positive Q means the generator sends reactive power to the grid (lagging), and negative Q means it takes reactive power from the grid (leading). When P Xs / (E V) is above 1 there is no steady solution and the machine falls out of step. If there is no stator current at all, the power factor is shown as 1. Saturation, stator resistance and heating of the windings are left out. The results describe steady running only, not the swings after a sudden change. A real machine needs a margin before the point where it falls out of step.

Made with AI help (Claude).
