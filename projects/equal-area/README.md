# Equal area criterion: how fast must a fault be cleared?

A short circuit near a generator stops it from sending power, so its rotor speeds up. This page finds the longest time the fault can last before the generator falls out of step with the grid.

<!--film-->
[![A moving picture from the film](film.webp)](https://minjekim7788.github.io/engineering-portfolio/watch/?f=projects/equal-area)

▶ **[Watch the 3D film with sound](https://minjekim7788.github.io/engineering-portfolio/watch/?f=projects/equal-area)** (51 seconds). It opens on my site, because GitHub cannot play films.
<!--/film-->

**[Open the page with the 3D model](https://minjekim7788.github.io/engineering-portfolio/projects/equal-area/)**

![3D model](preview.png)

A steam turbine drives a generator. Part of the stator is cut away to show the rotor with its copper bars. Each phase leaves the generator, passes through its own breaker pole from one end to the other, and continues over the gantry to the grid. The moving dots show the direction of power.

## How the numbers are found

1. **Starting angle.** Before the fault, the electrical power equals the turbine power.

   $$\delta_0=\sin^{-1}\left(\frac{P_m}{P_1}\right)$$

2. **Largest allowed angle.** This is where the curve after clearing falls back to the turbine power. Past this point the rotor speeds up again.

   $$\delta_{max}=180^\circ-\sin^{-1}\left(\frac{P_m}{P_3}\right)$$

3. **Critical clearing angle.** Setting the two areas equal gives this angle. The angle difference must be in radians.

   $$\cos\delta_{cr}=\frac{P_m(\delta_{max}-\delta_0)+P_3\cos\delta_{max}}{P_3}$$

4. **Critical clearing time.** With no electrical power, the rotor accelerates at a constant rate. The angles are in radians.

   $$t_{cr}=\sqrt{\frac{4H(\delta_{cr}-\delta_0)}{2\pi f P_m}}$$

5. **Time to spare.** Subtract the actual clearing time. A negative result means the breaker opens too late.

   $$t_{spare}=1000\,(t_{cr}-t_c)$$

The grid frequency is 60 Hz. The generator sends no electrical power during the fault. Turbine power stays constant, damping is zero, and the grid is an infinite bus with fixed voltage and frequency. This model covers one generator and one grid connection. It leaves out damping, voltage control and turbine governor action. The time formula only works when the power during the fault is zero.

Made with AI help (Claude).
