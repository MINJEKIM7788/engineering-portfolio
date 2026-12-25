# Bus differential protection (87B)

A relay adds all the currents at a busbar. On a healthy bus they add up to zero, so a clear leftover means that current is escaping into a fault.

<!--film-->
[![A moving picture from the film](film.webp)](https://minjekim7788.github.io/engineering-portfolio/watch/?f=faults/bus-differential)

▶ **[Watch the 3D film with sound](https://minjekim7788.github.io/engineering-portfolio/watch/?f=faults/bus-differential)** (56 seconds). It opens on my site, because GitHub cannot play films.
<!--/film-->

**[Open the page with the 3D model](https://minjekim7788.github.io/engineering-portfolio/faults/bus-differential/)**

![3D model](preview.png)

Two lines come in through the blue bushings and one feeder leaves through the orange one, all joined by the copper busbar at the top. Each circuit has a breaker and a ring-shaped current transformer (CT), and green wires join the three rings to the relay, the white box on the right. If the relay trips, the breaker contacts move apart in slow motion, the flags turn from red to green and the current stops, then the sequence repeats. One phase is shown, and the contact gap is drawn larger than in real life.

## How the numbers are found

1. **Measured feeder current.** The feeder gets what the bus fault does not take. Its current transformer then reads too low by the set error.

   $$I_m=\left(I_1+I_2-\min(I_f,\,I_1+I_2)\right)\left(1-\frac{e}{100}\right)$$

2. **Operate current.** Add all currents with their direction. The feeder current leaves the bus, so it is subtracted.

   $$I_{op}=\left|I_1+I_2-I_m\right|$$

3. **Restraint current.** Add the sizes of all currents without their direction.

   $$I_{res}=|I_1|+|I_2|+|I_m|$$

4. **Ratio.** Compare the leftover with the total current that the relay sees.

   $$r=\frac{I_{op}}{I_{res}}\times 100$$

5. **Margin.** Subtract the slope setting. A margin above zero means trip, if the operate current is also above the pickup.

   $$m=r-s$$

The relay trips when the operate current is above the fixed pickup of 0.5 kA and also above the slope times the restraint current. The restraint current is the full sum of the current sizes. Some relays use half of it. All currents are in phase or opposite, so simple addition works. Only the feeder current transformer has an error, and it reads too low. The bus fault current is limited to the sum of the two line currents, and the feeder current is never below zero. Real currents have phase angles, and a current transformer in saturation gives a distorted wave, not just a low reading. This model leaves both out. It also shows one feeder, while a real bus often has many circuits.

Made with AI help (Claude).
