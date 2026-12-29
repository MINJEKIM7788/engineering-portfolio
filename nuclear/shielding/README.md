# Radiation shielding: distance and thickness

Gamma rays get weaker with distance and when they pass through dense material. This page shows how both effects set the dose rate at a detector.

<!--film-->
[![A moving picture from the film](film.webp)](https://minjekim7788.github.io/engineering-portfolio/watch/?f=nuclear/shielding)

▶ **[Watch the 3D film with sound](https://minjekim7788.github.io/engineering-portfolio/watch/?f=nuclear/shielding)** (53 seconds). It opens on my site, because GitHub cannot play films.
<!--/film-->

**[Open the page with the 3D model](https://minjekim7788.github.io/engineering-portfolio/nuclear/shielding/)**

![3D model](preview.png)

A small gamma source sits in a heavy holder that lets out one beam. The shield block stops part of the beam, and the detector on its stand reads what is left. Lengths along the rail are not to scale.

## How the numbers are found

1. **Count the half-value layers.** Divide the shield thickness by the half-value layer for this source and material.

   $$n=\frac{x}{HVL}$$

2. **Effect of the shield.** Every layer halves the radiation, so the reduction doubles with each one.

   $$F=2^{n}$$

3. **Dose rate at the detector.** Distance divides the dose rate by d squared, and the shield divides it by F. The 1000 changes mSv to µSv.

   $$\dot{H}=\frac{1000\,D_1}{d^2}\cdot 0.5^{x/HVL}$$

4. **Time to receive 1 mSv.** Divide 1 mSv, which is 1000 µSv, by the dose rate.

   $$t=\frac{1000}{\dot{H}}$$

A half-value layer (HVL) is the thickness that lets half of the gamma radiation through. Published OSHA values are used. Cs-137: lead 0.7 cm, steel 1.6 cm, concrete 4.8 cm. Co-60: lead 1.2 cm, steel 2.1 cm, concrete 6.6 cm. The source is treated as a point, and 1 mSv equals 1000 µSv. The usual limit for the public in Canada is 1 mSv per year, and one year is 8760 hours. The half-value layers are narrow beam values. Scattered radiation (buildup) is left out, so the real dose rate can be higher. This is a study page and not a safety calculation.

Made with AI help (Claude).
