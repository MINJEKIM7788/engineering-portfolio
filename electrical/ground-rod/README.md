# Ground rod: resistance to earth and voltage rise

A metal rod in the soil gives fault current a path into the earth. This page shows how the soil and the rod size set the resistance, and how far the rod voltage rises during a fault.

<!--film-->
[![A moving picture from the film](film.webp)](https://minjekim7788.github.io/engineering-portfolio/watch/?f=electrical/ground-rod)

▶ **[Watch the 3D film with sound](https://minjekim7788.github.io/engineering-portfolio/watch/?f=electrical/ground-rod)** (51 seconds). It opens on my site, because GitHub cannot play films.
<!--/film-->

**[Open the page with the 3D model](https://minjekim7788.github.io/engineering-portfolio/electrical/ground-rod/)**

![3D model](preview.png)

The front of the soil is cut away, so the copper rod is visible from the clamp down to its pointed tip. A green conductor joins the transformer tank to the clamp, and the orange dots show fault current leaving the whole buried length. The rod and clamp are drawn thicker than real, and the rod length is not to scale.

## How the numbers are found

1. **Shape factor.** The length and diameter are compared inside a logarithm, so thickness has a small effect.

   $$K=\ln\left(\frac{8L}{d}\right)-1$$

2. **Resistance to earth.** Soil resistivity and rod length have the strongest effect.

   $$R=\frac{\rho}{2\pi L}K$$

3. **Voltage rise.** The fault current through this resistance lifts the rod above distant earth.

   $$V=I R$$

4. **Heating power.** The current heats the soil, mostly close to the rod. Dividing by 1000 gives kilowatts.

   $$P=\frac{V I}{1000}$$

One driven rod stands in uniform soil. The resistance is R = rho/(2 pi L) x (ln(8L/d) - 1), with L the length in the soil and d the rod diameter, both in metres. The diameter is entered in millimetres and divided by 1000. The voltage rise is the fault current into the rod times R. Current and voltage are RMS values, and the earth path is treated as a pure resistance. The levels of 100 V and 1000 V in the result message only choose the wording and are not code limits. Real soil has layers, and its resistivity changes with moisture and temperature. The fault current is an input here, but in a real circuit the source voltage and the total loop resistance limit it. Soil drying, nearby rods and touch or step voltages are not calculated.

Made with AI help (Claude).
