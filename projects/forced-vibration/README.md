# Forced vibration: when a mass on springs resonates

A steady back-and-forth force shakes a mass that sits on springs and a damper. This page shows how the driving frequency decides how far the mass moves.

<!--film-->
[![A moving picture from the film](film.webp)](https://minjekim7788.github.io/engineering-portfolio/watch/?f=projects/forced-vibration)

▶ **[Watch the 3D film with sound](https://minjekim7788.github.io/engineering-portfolio/watch/?f=projects/forced-vibration)** (49 seconds). It opens on my site, because GitHub cannot play films.
<!--/film-->

**[Open the page with the 3D model](https://minjekim7788.github.io/engineering-portfolio/projects/forced-vibration/)**

![3D model](preview.png)

The shaker on top pushes and pulls the mass through the orange rod. Four springs carry the mass, and the yellow damper in the middle takes energy out of the motion. The movement is enlarged and slowed down so it can be seen.

## How the numbers are found

1. **Natural frequency.** This is how fast the mass would bounce on its springs with no damper and no driving force.

   $$f_n=\frac{1}{2\pi}\sqrt{\frac{k}{m}}$$

2. **Damping ratio.** This compares the damper with the one that would just stop free bouncing.

   $$\zeta=\frac{c}{2\sqrt{k m}}$$

3. **Magnification.** This compares the motion with the deflection under a steady force of the same size. Here r is the driving frequency divided by the natural frequency.

   $$M=\frac{1}{\sqrt{(1-r^2)^2+(2\zeta r)^2}},\quad r=\frac{f}{f_n}$$

4. **Motion amplitude.** Multiply the steady deflection by the magnification. The result is the distance from rest to the highest point.

   $$X=\frac{F_0}{k}\,M$$

5. **Lag behind the force.** The angle runs from 0 to 180 degrees and shows how late the motion is.

   $$\varphi=\operatorname{atan2}\left(2\zeta r,\;1-r^2\right)\times\frac{180}{\pi}$$

The spring is linear, the damper force is proportional to speed, and the mass moves only up and down. The force is a sine wave with constant amplitude, and the starting motion has died out. Stiffness is changed from kN/m to N/m before use, with 1 kN/m = 1000 N/m. No other fixed constants are needed. Real springs have some mass and can become stiffer at large deflections, and guides add friction. The results describe steady shaking only, not the first few cycles after the force starts.

Made with AI help (Claude).
