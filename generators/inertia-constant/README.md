# Inertia constant of a turbine generator

A large generator rotor stores energy because it spins. This page turns the rotor's moment of inertia into the inertia constant H, a time in seconds that lets machines of different sizes be compared. The 3D model shows the turbine, the generator rotor and the exciter on one shaft line.

<!--film-->
[![A moving picture from the film](film.webp)](https://minjekim7788.github.io/engineering-portfolio/watch/?f=generators/inertia-constant)

▶ **[Watch the 3D film with sound](https://minjekim7788.github.io/engineering-portfolio/watch/?f=generators/inertia-constant)** (50 seconds). It opens on my site, because GitHub cannot play films.
<!--/film-->

**[Open the page with the 3D model](https://minjekim7788.github.io/engineering-portfolio/generators/inertia-constant/)**

![3D model](preview.png)

The turbine, the generator rotor and the exciter turn together on one shaft line. The casing and stator are cut open to show the parts that spin. Only the spinning parts store kinetic energy.

## How the numbers are found

1. **Rated apparent power.** H is defined on the MVA rating, so first divide the real power by the power factor.

   $$S=\frac{P}{\mathrm{pf}}$$

2. **Mechanical speed.** The grid frequency and the number of poles fix how fast the rotor turns.

   $$\omega_{sm}=\frac{2}{p}\,2\pi f$$

3. **Stored energy.** This is the kinetic energy of all the spinning parts, in megajoules.

   $$W=\frac{\tfrac{1}{2}J\omega_{sm}^2}{10^6}$$

4. **Inertia constant.** Divide the stored energy by the MVA rating. The result is a time in seconds.

   $$H=\frac{W}{S}$$

5. **Inertia coefficient.** M is the angular momentum of the rotor at synchronous speed. Its unit is also written as MJ·s/rad, because the radian has no dimension.

   $$M=\frac{J\omega_{sm}}{10^6}$$

The rotor turns at synchronous speed. J is the total for all parts on the shaft line, and the shaft is treated as rigid. The factor 10⁶ changes joules to megajoules, and 1 MJ per MVA equals 1 s. Shaft twist, friction and losses are left out. In a real event the turbine and grid controls act while the speed is still close to normal, so only a small part of the stored energy is used. A real rotor always has some inertia, so J = 0 is only the start of the graph.

Made with AI help (Claude).
