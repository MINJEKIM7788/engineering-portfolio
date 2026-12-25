# Power factor correction with a capacitor bank

Motors draw reactive power as well as real power, and this makes the supply current larger. This page sizes a capacitor bank that supplies part of the reactive power next to the load.

<!--film-->
[![A moving picture from the film](film.webp)](https://minjekim7788.github.io/engineering-portfolio/watch/?f=projects/power-factor-correction)

▶ **[Watch the 3D film with sound](https://minjekim7788.github.io/engineering-portfolio/watch/?f=projects/power-factor-correction)** (46 seconds). It opens on my site, because GitHub cannot play films.
<!--/film-->

**[Open the page with the 3D model](https://minjekim7788.github.io/engineering-portfolio/projects/power-factor-correction/)**

![3D model](preview.png)

The cabinet holds four groups of three capacitors, each switched by its own contactor. Orange dots show real power going to the motor. Blue dots show reactive power moving back and forth between the capacitors and the motor.

## How the numbers are found

1. **Reactive power of the load.** The power factor gives the angle, and the angle links real power to reactive power.

   $$Q_1=P\tan(\cos^{-1}\mathrm{pf}_1)$$

2. **Capacitor bank size.** The bank supplies the difference between the reactive power now and the amount allowed at the target.

   $$Q_C=Q_1-P\tan(\cos^{-1}\mathrm{pf}_2)$$

3. **Capacitance per phase.** Each phase gives one third of the bank size. The factor of one billion converts from kvar to µF.

   $$C=\frac{Q_C/3}{2\pi f\,(V_{LL}/\sqrt{3})^2}\times 10^{9}$$

4. **Supply current before.** A low power factor means more current for the same real power.

   $$I_1=\frac{1000\,P}{\sqrt{3}\,V_{LL}\,\mathrm{pf}_1}$$

5. **Supply current after.** The real power is the same, but the higher power factor lowers the current.

   $$I_2=\frac{1000\,P}{\sqrt{3}\,V_{LL}\,\mathrm{pf}_2}$$

The load is balanced, three-phase and lagging. The bank is connected in star (Y), so each phase capacitance sees the line-to-line voltage divided by √3. Voltage and current are pure sine waves, the supply voltage stays constant and the capacitors have no losses. Harmonics, resonance with the supply, switching surges and capacitor tolerance are left out. A real bank is built from standard sizes and is often switched in steps as the load changes.

Made with AI help (Claude).
