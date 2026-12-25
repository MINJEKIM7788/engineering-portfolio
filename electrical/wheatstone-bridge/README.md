# Strain gauge bridge on a steel bar

A thin foil gauge is glued to a steel bar and stretches with it. This page shows how a Wheatstone bridge turns that tiny stretch into a voltage in millivolts.

<!--film-->
[![A moving picture from the film](film.webp)](https://minjekim7788.github.io/engineering-portfolio/watch/?f=electrical/wheatstone-bridge)

▶ **[Watch the 3D film with sound](https://minjekim7788.github.io/engineering-portfolio/watch/?f=electrical/wheatstone-bridge)** (48 seconds). It opens on my site, because GitHub cannot play films.
<!--/film-->

**[Open the page with the 3D model](https://minjekim7788.github.io/engineering-portfolio/electrical/wheatstone-bridge/)**

![3D model](preview.png)

A hydraulic cylinder pulls the flat bar while the left end is held still. The gauge on the front face is wired to a small board with three fixed resistors. The meter reads the bridge output.

## How the numbers are found

1. **Stress.** Divide the force by the cross-section of the bar.

   $$\sigma=\frac{F}{w\,d}$$

2. **Strain.** Divide the stress by the stiffness of steel. The result is shown in millionths.

   $$\varepsilon=\frac{\sigma}{E}$$

3. **Resistance change.** The gauge factor links the strain to the change in resistance.

   $$\Delta R=R\,GF\,\varepsilon$$

4. **Bridge output.** Only one arm changes, so the output is close to a quarter of the relative change times the supply.

   $$V_o=V_s\,\frac{GF\,\varepsilon}{4+2\,GF\,\varepsilon}$$

The steel has an elastic modulus of 200 GPa and a yield strength of 250 MPa. The gauge and the three fixed resistors are all 350 Ω at zero load. The gauge lies along the pull, the temperature is constant and the meter draws no current. Wire resistance, temperature effects, gauge heating and bending of the bar are left out. The results only hold while the steel is elastic, below its yield strength.

Made with AI help (Claude).
