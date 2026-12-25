# Distribution feeder: voltage drop and capacitor placement

A long 11 kV feeder loses voltage and wastes power in its wires. This page shows how the size and position of one capacitor bank change both.

<!--film-->
[![A moving picture from the film](film.webp)](https://minjekim7788.github.io/engineering-portfolio/watch/?f=work/feeder-capacitor)

▶ **[Watch the 3D film with sound](https://minjekim7788.github.io/engineering-portfolio/watch/?f=work/feeder-capacitor)** (51 seconds). It opens on my site, because GitHub cannot play films.
<!--/film-->

**[Open the page with the 3D model](https://minjekim7788.github.io/engineering-portfolio/work/feeder-capacitor/)**

![3D model](preview.png)

A substation transformer feeds a line of poles, and each pole supplies a small load. The capacitor bank sits on the pole nearest to the chosen position. The moving dots shrink where the line carries less current.

## How the numbers are found

1. **Voltage without the capacitor.** An even load gives the same end drop as the full load placed halfway along the line. Both real and reactive power add to the drop.

   $$V_0=100\left(1-\frac{L\,(rP+xQ)}{2V_n^2}\right),\quad Q=P\tan(\cos^{-1}pf)$$

2. **Voltage with the capacitor.** The capacitor raises the voltage in proportion to its size and its distance from the substation.

   $$V_1=V_0+100\,\frac{x\,a\,L\,Q_c}{V_n^2}$$

3. **Loss saved.** The capacitor cuts the reactive current between itself and the substation. The last term is the loss from its own current.

   $$\Delta P=1000\,\frac{rL}{V_n^2}\left[2QQ_c\left(a-\frac{a^2}{2}\right)-aQ_c^2\right]$$

4. **Loss left.** Take the saving away from the loss of the feeder without a capacitor.

   $$P_{loss}=1000\,\frac{rL}{V_n^2}\cdot\frac{P^2+Q^2}{3}-\Delta P$$

5. **Best position.** The saving peaks where the reactive load further down the line equals half the capacitor size. If the result is below zero, the best position is at the substation.

   $$a_{best}=100\left(1-\frac{Q_c}{2Q}\right)$$

The line voltage is 11 kV and the substation holds 100 % voltage. The line has a resistance of 0.25 ohm/km and a reactance of 0.35 ohm/km per phase. The load is balanced and spread evenly along the feeder. The lower voltage limit shown is 95 %. The formulas use MW, Mvar, km and kV, with 1000 kvar = 1 Mvar and position a as a fraction from 0 to 1. This is a hand method that uses the rated voltage to find the currents, so it is less accurate when the voltage drop is large. A full load flow in a tool such as ETAP or PowerWorld repeats the calculation until the voltages and currents agree. Real feeders also have uneven loads, branches and loads that change during the day.

Made with AI help (Claude).
