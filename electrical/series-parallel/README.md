# Two lamps in parallel behind one resistor

A battery feeds two lamps side by side through one series resistor. This page finds the total resistance, the current in each lamp and the voltage the lamps get.

<!--film-->
[![A moving picture from the film](film.webp)](https://minjekim7788.github.io/engineering-portfolio/watch/?f=electrical/series-parallel)

▶ **[Watch the 3D film with sound](https://minjekim7788.github.io/engineering-portfolio/watch/?f=electrical/series-parallel)** (49 seconds). It opens on my site, because GitHub cannot play films.
<!--/film-->

**[Open the page with the 3D model](https://minjekim7788.github.io/engineering-portfolio/electrical/series-parallel/)**

![3D model](preview.png)

Current leaves the battery, passes the wire-wound resistor and reaches the rear copper bar. There it splits between the two lamps, then joins again in the front bar. A lamp that takes more power has a larger glow with longer rays.

## How the numbers are found

1. **Total resistance.** Combine the two parallel lamps into one value, then add the series resistor.

   $$R_t=R_s+\frac{R_1R_2}{R_1+R_2}$$

2. **Battery current.** Ohm's law for the whole circuit gives the current from the battery.

   $$I=\frac{V}{R_t}$$

3. **Lamp voltage.** Subtract the voltage used by the series resistor.

   $$V_L=V-I R_s$$

4. **Lamp 1 current.** Use the lamp voltage, not the battery voltage.

   $$I_1=\frac{V_L}{R_1}$$

5. **Lamp 2 current.** The second lamp has the same voltage. The two lamp currents add up to the battery current.

   $$I_2=\frac{V_L}{R_2}$$

Each lamp is treated as a fixed resistance. The battery voltage stays constant, and the battery and wires have no resistance of their own. The result note assumes 6 V lamps and accepts 4.5 V to 7.5 V. A real lamp filament has a much lower resistance when cold, so the current is higher for a moment at switch-on. A real battery also loses some voltage inside itself when current flows.

Made with AI help (Claude).
