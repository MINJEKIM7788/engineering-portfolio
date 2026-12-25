# Series RLC circuit: reactance, phase and resonance

A resistor, an inductor and a capacitor share one AC current. This page shows how the supply frequency sets the size of that current and how far it is out of step with the voltage.

<!--film-->
[![A moving picture from the film](film.webp)](https://minjekim7788.github.io/engineering-portfolio/watch/?f=electrical/rlc-resonance)

▶ **[Watch the 3D film with sound](https://minjekim7788.github.io/engineering-portfolio/watch/?f=electrical/rlc-resonance)** (51 seconds). It opens on my site, because GitHub cannot play films.
<!--/film-->

**[Open the page with the 3D model](https://minjekim7788.github.io/engineering-portfolio/electrical/rlc-resonance/)**

![3D model](preview.png)

An AC supply feeds a wire-wound resistor, a coil on an iron core and a film capacitor, one after the other. The yellow dots move back and forth in the return wire because the current is alternating.

## How the numbers are found

1. **Net reactance.** The inductor's reactance grows with frequency and the capacitor's reactance falls. The difference between them is what remains.

   $$X=X_L-X_C=2\pi f L-\frac{1}{2\pi f C}$$

2. **Impedance.** Resistance and reactance act at right angles, so they combine like the sides of a right triangle.

   $$Z=\sqrt{R^2+(X_L-X_C)^2}$$

3. **Current.** Ohm's law for AC uses the impedance in place of the resistance.

   $$I=\frac{V}{Z}$$

4. **Phase angle.** This angle shows how far the current lags the voltage. A negative angle means it leads.

   $$\varphi=\arctan\left(\frac{X_L-X_C}{R}\right)$$

5. **Resonant frequency.** At this frequency the two reactances are equal and cancel.

   $$f_0=\frac{1}{2\pi\sqrt{LC}}$$

The supply is a pure sine wave and the circuit has settled. The parts are ideal, so R, L and C do not change with frequency or current. Voltage and current are rms values. In the formulas, L is in henry (1 H = 1000 mH) and C is in farad (1 F = 1 000 000 µF). A positive phase angle means the current lags the voltage. Real coils have winding resistance and core losses, which lower and widen the resonance peak. Near resonance, the voltage across the inductor or capacitor can be higher than the supply voltage, so real parts need a suitable rating.

Made with AI help (Claude).
