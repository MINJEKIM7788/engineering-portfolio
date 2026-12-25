# Generator short circuit: three stages of current

When the terminals of a running generator are shorted, the current jumps to several times its rated value and then falls. This page shows how three reactances and two time constants shape that fall.

<!--film-->
[![A moving picture from the film](film.webp)](https://minjekim7788.github.io/engineering-portfolio/watch/?f=generators/fault-current-decay)

▶ **[Watch the 3D film with sound](https://minjekim7788.github.io/engineering-portfolio/watch/?f=generators/fault-current-decay)** (52 seconds). It opens on my site, because GitHub cannot play films.
<!--/film-->

**[Open the page with the 3D model](https://minjekim7788.github.io/engineering-portfolio/generators/fault-current-decay/)**

![3D model](preview.png)

The frame is cut open to show the rotor inside the copper stator winding, which sticks out at both ends. A red bar shorts the three terminals on top. The bars in the rotor surface glow when the chosen time is early enough for strong damper currents.

## How the numbers are found

1. **First instant.** Currents induced in the damper bars and the field winding keep the flux from changing. Only the small subtransient reactance limits the current.

   $$I_0=\frac{I_r}{X_d''}$$

2. **Steady current.** When the induced currents are gone, the large synchronous reactance limits the current.

   $$I_s=\frac{I_r}{X_d}$$

3. **Current at the chosen time.** Add the fast damper part, the slower field part and the steady part.

   $$I(t)=I_r\left[\left(\frac{1}{X_d''}-\frac{1}{X_d'}\right)e^{-t/T_d''}+\left(\frac{1}{X_d'}-\frac{1}{X_d}\right)e^{-t/T_d'}+\frac{1}{X_d}\right]$$

4. **Compare with rated current.** Divide by the rated current to see how severe the fault current is.

   $$m=\frac{I(t)}{I_r}$$

The fault is a three-phase short circuit at the terminals of an unloaded generator at rated voltage (1 pu). The rated current is 24 kA, for 1000 MVA at 24 kV. The subtransient time constant is 0.035 s. Currents are rms values of the AC part only. Usual ranges are 0.12 to 0.25 pu for the subtransient, 0.2 to 0.5 pu for the transient and 1.0 to 2.5 pu for the synchronous reactance. The DC part of the fault current is left out, so the real first peak can be higher. Winding resistance is ignored when finding the current size, and speed and field voltage are taken as constant. The result does not cover a loaded generator or a fault far from the terminals.

Made with AI help (Claude).
