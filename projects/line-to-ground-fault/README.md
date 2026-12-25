# Single line-to-ground fault: how much current flows

One phase of a power system touches ground, and a large current flows back to the transformer through the ground. This page shows how the system reactances set the size of that current.

<!--film-->
[![A moving picture from the film](film.webp)](https://minjekim7788.github.io/engineering-portfolio/watch/?f=projects/line-to-ground-fault)

▶ **[Watch the 3D film with sound](https://minjekim7788.github.io/engineering-portfolio/watch/?f=projects/line-to-ground-fault)** (46 seconds). It opens on my site, because GitHub cannot play films.
<!--/film-->

**[Open the page with the 3D model](https://minjekim7788.github.io/engineering-portfolio/projects/line-to-ground-fault/)**

![3D model](preview.png)

The front phase flashes over to its steel support, and the moving dots mark the path back to the transformer neutral. The soil is cut away at the front to show the buried ground conductor. The real current alternates, so the dots show the path only.

## How the numbers are found

1. **Total reactance.** The three sequence networks are in series. The fault reactance carries all three sequence currents, so it appears as three times Xf.

   $$X_s=X_1+X_2+X_0+3X_f$$

2. **Sequence current.** One current flows around the whole loop.

   $$I_{a1}=I_{a2}=I_{a0}=\frac{V_{pre}}{X_s}$$

3. **Base current.** This value turns per unit current into amperes. The power base is 100 MVA.

   $$I_{base}=\frac{S_{base}}{\sqrt{3}\,V_{base}}$$

4. **Ground fault current.** The phase current is the sum of three equal sequence currents.

   $$I_f=3\,I_{a1}\,I_{base}$$

5. **Three-phase fault.** A balanced fault uses only the positive sequence network. The same fault reactance is included, so the two currents can be compared.

   $$I_{3\phi}=\frac{V_{pre}}{X_1+X_f}\,I_{base}$$

The power base is 100 MVA, three-phase, and the voltage before the fault is 1.0 pu. Per unit (pu) values are shares of these base values. The three-phase fault used for comparison has the same fault reactance Xf in each phase. Resistance, load current and the short DC offset at the start of a fault are left out. The result is the steady RMS current for the given reactances. Real protection settings need a full system study.

Made with AI help (Claude).
