# Overhead line: sag, tension and ground clearance

A conductor hung between two towers always hangs down in the middle. This page shows how span, weight and tension set the sag, the conductor length and the height left above the ground.

<!--film-->
[![A moving picture from the film](film.webp)](https://minjekim7788.github.io/engineering-portfolio/watch/?f=electrical/line-sag)

▶ **[Watch the 3D film with sound](https://minjekim7788.github.io/engineering-portfolio/watch/?f=electrical/line-sag)** (48 seconds). It opens on my site, because GitHub cannot play films.
<!--/film-->

**[Open the page with the 3D model](https://minjekim7788.github.io/engineering-portfolio/electrical/line-sag/)**

![3D model](preview.png)

Two steel lattice towers hold three conductors on insulator strings, with an earth wire at the top. The orange marker is the sag and the green marker is the clearance. The span is drawn shorter than it really is, so the sag is easy to see.

## How the numbers are found

1. **Sag.** The sag grows with the weight and with the square of the span. Use the tension in newtons here.

   $$D=\frac{wL^2}{8T}$$

2. **Conductor length.** The curved conductor is only slightly longer than the straight span.

   $$S=L+\frac{8D^2}{3L}$$

3. **Tension at the towers.** Each tower carries half the weight as well as the horizontal pull.

   $$T_s=\sqrt{T^2+\left(\frac{wL}{2}\right)^2}$$

4. **Clearance.** Subtract the sag from the conductor height at the towers.

   $$G=h-D$$

Both supports are at the same height and the ground is flat. The weight is spread evenly along the span, which gives a parabola. The height is measured to the point where the conductor is clamped below the insulator string. A minimum clearance of 8 m is used as an example limit. Wind, ice, temperature change and conductor stretch are left out. Real lines sag more on hot days, so the clearance must be checked at the highest conductor temperature. The required clearance depends on the voltage and on local rules.

Made with AI help (Claude).
