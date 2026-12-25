# Bus fault: current from the grid and a generator

A three-phase fault on a substation bus is fed from two sides at once. This page shows how much current comes through the transformer, how much comes from a local generator, and what the total is.

<!--film-->
[![A moving picture from the film](film.webp)](https://minjekim7788.github.io/engineering-portfolio/watch/?f=faults/bus-fault)

▶ **[Watch the 3D film with sound](https://minjekim7788.github.io/engineering-portfolio/watch/?f=faults/bus-fault)** (52 seconds). It opens on my site, because GitHub cannot play films.
<!--/film-->

**[Open the page with the 3D model](https://minjekim7788.github.io/engineering-portfolio/faults/bus-fault/)**

![3D model](preview.png)

The transformer on the left and the turbine generator on the right each feed the three busbar tubes through a circuit breaker with three metal tanks. The jagged white arc with an orange edge touches all three tubes, and larger moving dots mean a larger share of the fault current.

## How the numbers are found

1. **Current from the grid.** Add the grid and transformer reactances in per unit, then multiply 1/X by the base current.

   $$I_{grid}=\frac{1}{\frac{100}{S_{grid}}+\frac{X_{\%}}{100}\cdot\frac{100}{S_T}}\cdot\frac{100}{\sqrt{3}\,V}$$

2. **Current from the generator.** Move the generator reactance to the 100 MVA base, then do the same.

   $$I_{gen}=\frac{1}{0.18\cdot\frac{100}{S_G}}\cdot\frac{100}{\sqrt{3}\,V}$$

3. **Total fault current.** The angles are equal, so the two currents add directly.

   $$I_{total}=I_{grid}+I_{gen}$$

4. **Fault level.** The same result can be written as a power in MVA.

   $$S_{fault}=\sqrt{3}\,V\,I_{total}$$

The per unit method is used with a 100 MVA base, and the voltage before the fault is 1 pu. Resistance is ignored, so the two currents have equal angles. The generator subtransient reactance is fixed at 0.18 pu on its own rating. The grid and the transformer are in series. The result is compared with an example breaker that can interrupt 25 kA. This is the symmetrical RMS current just after the fault starts. It leaves out the DC offset, the later decay of the generator current, motors, cables and the resistance of the arc.

Made with AI help (Claude).
