# RC circuit: charging a capacitor to set a delay

A resistor slows down the charging of a capacitor. This page shows how the resistor, the capacitor and a threshold voltage together set a time delay.

<!--film-->
[![A moving picture from the film](film.webp)](https://minjekim7788.github.io/engineering-portfolio/watch/?f=electrical/rc-timer)

▶ **[Watch the 3D film with sound](https://minjekim7788.github.io/engineering-portfolio/watch/?f=electrical/rc-timer)** (49 seconds). It opens on my site, because GitHub cannot play films.
<!--/film-->

**[Open the page with the 3D model](https://minjekim7788.github.io/engineering-portfolio/electrical/rc-timer/)**

![3D model](preview.png)

The switch connects the resistor to the supply, and the capacitor voltage starts to rise. A comparator chip turns on the LED when that voltage passes the threshold. The switch then moves back and the capacitor empties through the same resistor. Time is scaled so that every setting is easy to watch.

## How the numbers are found

1. **Time constant.** Resistance times capacitance gives a time. After one time constant the capacitor is at about 63% of the supply voltage.

   $$\tau=RC$$

2. **Current at the start.** The empty capacitor has no voltage, so the full supply voltage is across the resistor.

   $$I_0=\frac{V_s}{R}$$

3. **Threshold voltage.** The threshold is set as a share p of the supply voltage.

   $$V_{th}=\frac{p}{100}V_s$$

4. **Delay.** Set the charging curve equal to the threshold and solve for time.

   $$V_{th}=V_s\left(1-e^{-t_d/\tau}\right)\;\Rightarrow\; t_d=-\tau\ln\left(1-\frac{V_{th}}{V_s}\right)$$

The capacitor starts empty, at 0 V. The supply voltage is constant, and the supply and the switch have no resistance. The capacitor does not leak, and the comparator input draws no current. Real electrolytic capacitors often differ from their marked value by up to 20%, and they leak a little current. Both change the real delay, most of all with a large resistor and a high threshold.

Made with AI help (Claude).
