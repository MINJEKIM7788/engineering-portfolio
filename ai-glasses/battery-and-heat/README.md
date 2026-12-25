# AI glasses: battery life and arm temperature

AI glasses hide a battery and a small computer in a thin arm. This page estimates how long the battery lasts and how warm the arm gets during long active use.

<!--film-->
[![A moving picture from the film](film.webp)](https://minjekim7788.github.io/engineering-portfolio/watch/?f=ai-glasses/battery-and-heat)

▶ **[Watch the 3D film with sound](https://minjekim7788.github.io/engineering-portfolio/watch/?f=ai-glasses/battery-and-heat)** (46 seconds). It opens on my site, because GitHub cannot play films.
<!--/film-->

**[Open the page with the 3D model](https://minjekim7788.github.io/engineering-portfolio/ai-glasses/battery-and-heat/)**

![3D model](preview.png)

The near arm is cut open along its straight part, and orange edges mark the cut. From the hinge back you see the circuit board with its chip, the touch pad on a piece of the cover, the battery cell and the flat speaker with its slots and sound port. Each blue dot sits on the part that its label names. The camera is the round lens with the white ring in the near front corner, and the small green frame in the other lens is the display area.

## How the numbers are found

1. **Battery energy.** Capacity in mAh times the cell voltage gives the stored energy.

   $$E=\frac{C}{1000}\times 3.85$$

2. **Average power.** Weigh active and standby power by their share of the time. Here d is the active share as a fraction, and both powers are in W.

   $$P_{avg}=d\,P_a+(1-d)\,P_s$$

3. **Run time.** Divide the usable energy by the average power.

   $$t=\frac{0.9\,E}{P_{avg}}$$

4. **Arm temperature.** The arm warms up until it gives off as much heat as it receives. The surface A is in m².

   $$T_s=25+\frac{P_a}{h\,A}$$

The cell voltage is 3.85 V and 90 percent of the battery energy is usable. The air is still and stays at 25 °C. All the active power becomes heat that leaves evenly through the outside surface of one arm. The heat transfer coefficient h is 10 W/(m²·K), which is an estimate: radiation gives about 6, natural convection on such a small part gives about 5 to 7, and the side near the head cools less. Published papers on smart glasses give about 40 °C as a comfort target and 43 °C as the usual limit for long skin contact. The input values are examples, not data of a real product. The temperature is a steady value, so a short task or a battery that empties early may not reach it. A real arm also has a hot spot near the chip, which this even-surface estimate does not show. A published test of an early pair of smart glasses measured more than 50 °C on the surface after ten minutes of video calling in a 23 °C room. Very high results mean the device would have to cut its power.

Made with AI help (Claude).
