# Generator capability curve: which part gets too hot first

A generator gives real power, which does work, and reactive power, which supports the grid voltage. This page shows how much of both it can give before a winding gets too hot or the rotor angle gets too large.

<!--film-->
[![A moving picture from the film](film.webp)](https://minjekim7788.github.io/engineering-portfolio/watch/?f=generators/capability-curve)

▶ **[Watch the 3D film with sound](https://minjekim7788.github.io/engineering-portfolio/watch/?f=generators/capability-curve)** (54 seconds). It opens on my site, because GitHub cannot play films.
<!--/film-->

**[Open the page with the 3D model](https://minjekim7788.github.io/engineering-portfolio/generators/capability-curve/)**

![3D model](preview.png)

The casing and part of the stator core are cut away to show the copper stator bars and the rotor. The stator winding carries the output current, and the rotor winding carries the field current that makes the magnetism. A winding glows orange when it is above its limit.

## How the numbers are found

1. **Stator loading.** Real and reactive power together set the stator current. At 1 pu voltage, the current in pu equals the total power in pu.

   $$\text{Stator}=\sqrt{P^2+Q^2}\times 100$$

2. **Field loading.** Find the internal voltage E for this working point. Then divide it by the E at the rated point, where the reactive power is Qr.

   $$\begin{aligned}\text{Field}&=\frac{E}{E_{max}}\times 100\\[6pt]E&=\sqrt{(1+QX_s)^2+(PX_s)^2}\\[6pt]E_{max}&=\sqrt{(1+Q_rX_s)^2+(p_fX_s)^2}\\[6pt]Q_r&=\sqrt{1-p_f^2}\end{aligned}$$

3. **Rotor angle.** This is the angle between the internal voltage and the terminal voltage. It grows when the field is weak.

   $$\delta=\operatorname{atan2}(PX_s,\;1+QX_s)$$

4. **Largest reactive power.** Qa is the stator limit and Qb is the field limit at this real power. The smaller one counts, and the rating S turns it into Mvar.

   $$\begin{aligned}Q_{max}&=S\,\min(Q_a,\;Q_b)\\[6pt]Q_a&=\sqrt{1-P^2}\\[6pt]Q_b&=\frac{\sqrt{E_{max}^2-(PX_s)^2}-1}{X_s}\end{aligned}$$

All values are per unit on the MVA rating, so P and Q in the formulas are the percentages divided by 100. Terminal voltage is 1 pu, the rotor is round and saturation is left out. Stator limit: the square root of P² + Q² is at most 1. Field limit: E is at most Emax, which is the E needed at the rated point P = pf, Q = √(1 − pf²). The rotor angle is kept at 75 degrees or less in this example, to leave a margin to the theoretical limit of 90 degrees. The largest reactive power is the smaller of the stator limit and the field limit. Saturation, changes in terminal voltage, heating of the stator core ends and the turbine power limit are left out. A real generator should be run by the capability chart from its maker.

Made with AI help (Claude).
