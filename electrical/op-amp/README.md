# Op-amp amplifier for a small sensor voltage

A sensor often gives only a few millivolts, which is hard to read. This page shows how one op-amp and two resistors make that voltage larger, and where the supply stops it.

<!--film-->
[![A moving picture from the film](film.webp)](https://minjekim7788.github.io/engineering-portfolio/watch/?f=electrical/op-amp)

▶ **[Watch the 3D film with sound](https://minjekim7788.github.io/engineering-portfolio/watch/?f=electrical/op-amp)** (53 seconds). It opens on my site, because GitHub cannot play films.
<!--/film-->

**[Open the page with the 3D model](https://minjekim7788.github.io/engineering-portfolio/electrical/op-amp/)**

![3D model](preview.png)

The sensor probe connects on the left, and the black op-amp chip sits in the middle. The two striped resistors behind it set the gain, and the meter shows the output voltage. The moving dots show the current from the output through Rf and R1 to ground.

## How the numbers are found

1. **Gain.** The ratio of the two resistors sets the gain.

   $$G=1+\frac{R_f}{R_1}$$

2. **Output without a limit.** Multiply the sensor voltage by the gain. Divide by 1000 to change millivolts to volts.

   $$V_{ideal}=G\,\frac{V_{in}}{1000}$$

3. **Real output.** The output cannot go higher than 1.5 V below the supply, so take the smaller value.

   $$V_{out}=\min\left(V_{ideal},\;V_s-1.5\right)$$

4. **Largest clean input.** Divide the output limit by the gain to find where clipping starts, in millivolts.

   $$V_{in,max}=\frac{V_s-1.5}{G}\times 1000$$

5. **Range needed.** Compare the output without a limit to the highest possible output. Above 100 % the signal is clipped.

   $$r=\frac{V_{ideal}}{V_s-1.5}\times 100$$

The op-amp runs from a single supply. Its output can go from 0 V up to 1.5 V below the supply voltage. The op-amp is treated as ideal inside this range, so no current flows into its inputs and both inputs sit at the same voltage. Input offset voltage, noise, resistor tolerance and speed limits are left out. A real op-amp can have an offset of a few millivolts, which matters when the sensor voltage is very small. Some op-amps can get much closer to the supply than 1.5 V.

Made with AI help (Claude).
