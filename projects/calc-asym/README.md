# Asymmetrical fault current: AC plus a fading DC part

A short circuit near a generator gives a large AC current. For the first few cycles, a DC part can be added on top. This page finds the total rms current at a chosen time after the fault.

<!--film-->
[![A moving picture from the film](film.webp)](https://minjekim7788.github.io/engineering-portfolio/watch/?f=projects/calc-asym)

▶ **[Watch the 3D film with sound](https://minjekim7788.github.io/engineering-portfolio/watch/?f=projects/calc-asym)** (54 seconds). It opens on my site, because GitHub cannot play films.
<!--/film-->

**[Open the page with the 3D model](https://minjekim7788.github.io/engineering-portfolio/projects/calc-asym/)**

![3D model](preview.png)

Three copper bars carry current from the generator, through current sensors and a circuit breaker. At the far end, one bar joins all three phases and makes a bolted fault. The moving dots show the current swinging back and forth.

## How the numbers are found

1. **Base current.** This turns per-unit current into kA. MVA divided by kV gives kA directly.

   $$I_b=\frac{S_b}{\sqrt{3}\,V_b}$$

2. **AC part.** The voltage before the fault is 1.0 pu. Divide it by the reactance, then multiply by the base current.

   $$I_{ac}=\frac{1.0}{X''}\,I_b$$

3. **DC part.** It starts at the peak of the AC wave and fades with time. Here n is the time in cycles.

   $$I_{dc}=\sqrt{2}\,I_{ac}\,e^{-2\pi n/(X/R)}$$

4. **Asymmetry factor.** This shows how much the DC part raises the rms current. It can never be more than the square root of 3.

   $$K=\sqrt{1+2e^{-4\pi n/(X/R)}}$$

5. **Total rms current.** Multiply the AC part by the factor. The result equals the AC and DC parts combined as squares.

   $$I_{rms}=K\,I_{ac}=\sqrt{I_{ac}^2+I_{dc}^2}$$

The fault is a bolted three-phase fault, and the voltage before it is 1.0 pu. The frequency is 60 Hz, so one cycle lasts 16.7 ms. The fault starts at the instant that gives the largest DC part in one phase. The reactance stays constant, and resistance is ignored when finding the size of the AC part. In a real generator, the reactance rises after the first cycles, so the AC part also falls with time. The three phases have different DC parts, and this result is for the worst phase. At low X/R ratios, the resistance makes the AC part slightly smaller than shown.

Made with AI help (Claude).
