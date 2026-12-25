# Pelton wheel: bucket speed, flow and power

A Pelton wheel must deliver a set shaft power at a set speed. This page finds the water flow and head it needs, and shows how close the wheel is to its best speed.

<!--film-->
[![A moving picture from the film](film.webp)](https://minjekim7788.github.io/engineering-portfolio/watch/?f=projects/pelton-wheel)

▶ **[Watch the 3D film with sound](https://minjekim7788.github.io/engineering-portfolio/watch/?f=projects/pelton-wheel)** (62 seconds). It opens on my site, because GitHub cannot play films.
<!--/film-->

**[Open the page with the 3D model](https://minjekim7788.github.io/engineering-portfolio/projects/pelton-wheel/)**

![3D model](preview.png)

Water comes through the pipe and valve, and the nozzle turns it into one fast jet. The jet pushes the buckets, and the shaft carries the power to the generator behind the wheel.

## How the numbers are found

1. **Bucket speed.** The wheel size and speed set how fast the buckets move.

   $$u=\frac{\pi D N}{60}$$

2. **Jet speed.** The jet is faster than the bucket by the chosen ratio r.

   $$v_1=r\,u$$

3. **Water flow.** Divide the shaft power by the power that each cubic metre per second gives.

   $$Q=\frac{P}{\eta_m\,\rho\,u\,(v_1-u)(1-\cos\theta)}$$

4. **Net head.** This is the head needed to make a jet of that speed.

   $$H=\frac{(v_1/C_v)^2}{2g}$$

5. **Extra power at the best speed.** Keep the same jet and let the buckets move at half its speed. Then compare the two powers.

   $$\left(\frac{(v_1/2)^2}{u\,(v_1-u)}-1\right)\times 100$$

The bucket turns the water through 168 degrees, the nozzle velocity coefficient is 0.97 and the mechanical efficiency is 0.94. Water density is 1000 kg/m³ and gravity is 9.81 m/s². All the water goes through one round jet, and the head is the net head at the nozzle. Friction in the buckets and air drag on the wheel are left out, so a real wheel needs more water. If the wheel is less than about 10 times as wide as the jet, one jet is too thick and the flow should be shared between several nozzles.

Made with AI help (Claude).
