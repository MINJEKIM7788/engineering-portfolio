# Voltage drop in a two-wire copper circuit

Every wire has some resistance, so the load gets less voltage than the panel sends out. This page shows how wire size, distance and current set the voltage lost and the heat made in the wire.

<!--film-->
[![A moving picture from the film](film.webp)](https://minjekim7788.github.io/engineering-portfolio/watch/?f=electrical/wire-voltage-drop)

▶ **[Watch the 3D film with sound](https://minjekim7788.github.io/engineering-portfolio/watch/?f=electrical/wire-voltage-drop)** (47 seconds). It opens on my site, because GitHub cannot play films.
<!--/film-->

**[Open the page with the 3D model](https://minjekim7788.github.io/engineering-portfolio/electrical/wire-voltage-drop/)**

![3D model](preview.png)

A breaker panel feeds a heater through a long pair of copper wires, folded here to fit on one board. The moving dots show the current path at one instant: out on the black wire and back on the white wire. The wires get thicker or thinner when you change the wire size.

## How the numbers are found

1. **Copper area.** The AWG number n gives the area of copper. A smaller number means a thicker wire.

   $$A=0.012668\times 92^{\frac{36-n}{19.5}}$$

2. **Resistance of both wires.** The length is doubled because the current uses both wires.

   $$R=\frac{\rho\,(2L)}{A}$$

3. **Voltage drop.** Ohm's law gives the voltage lost along the wires.

   $$V_d=I R$$

4. **Percent drop.** Compare the lost voltage with the supply voltage.

   $$\%V_d=\frac{V_d}{V_s}\times 100$$

5. **Heat lost.** The lost voltage times the current becomes heat in the wire.

   $$P_{loss}=I^2 R$$

Copper resistivity is 0.021 Ω·mm²/m, for warm wire at about 75 °C. The area in mm² is 0.012668 × 92^((36 − AWG)/19.5). The current goes out and comes back, so the wire length is twice the distance. The load is a pure resistance and the current is set directly by the input. Ontario's electrical code allows at most 3% voltage drop in a branch circuit and at most 3% in a feeder, with at most 5% in total. This page checks voltage drop only. It does not check how much current each wire size can carry safely. Wire reactance, the resistance of joints and the drop in the feeder are left out.

Made with AI help (Claude).
