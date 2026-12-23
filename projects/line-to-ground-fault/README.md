# Single line-to-ground fault current

One phase of a power line touches ground. This page finds the current that flows into the fault and compares it with a three-phase fault at the same bus.

**[Open the interactive page](https://minjekim7788.github.io/engineering-portfolio/projects/line-to-ground-fault/)**

![Preview](preview.png)

*Protection and faults, 4PM3 Protection*

## Why it matters

Breakers and protection relays must be set for the fault currents they will see. Near a solidly grounded transformer, a one-phase fault can draw more current than a three-phase fault.

## Calculation

1. **Add the series reactances**

   $$X_s=X_1+X_2+X_0+3X_f$$

2. **Find the sequence current**

   $$I_{a1}=\frac{1.0}{X_s}$$

3. **Add the three sequence currents**

   $$I_f=3I_{a1}$$

4. **Find the base current in amperes**

   $$I_{base}=\frac{100\times 10^6}{\sqrt{3}\,V_{base}\times 10^3}$$

5. **Convert the fault current to kiloamperes**

   $$I_{f,kA}=\frac{I_f\,I_{base}}{1000}$$

6. **Compare with a three-phase fault**

   $$I_{3\phi}=\frac{1.0}{X_1}$$

## Key points

- A larger zero-sequence reactance gives a smaller line-to-ground fault current.
- The line-to-ground current is the larger of the two when X2 + X0 + 3Xf is less than 2X1.
- The base voltage changes the current in kA, but not the current in pu.

## Limits

The model uses reactances only and ignores resistance, load current and line charging. It assumes 1.0 pu voltage before the fault and a 100 MVA base. It gives the steady AC value in RMS, without the DC offset or the change in machine reactance over time. Any neutral grounding reactance must already be included in X0, as three times its value. Voltages on the healthy phases are not calculated.

Built with AI help (Claude). The JavaScript and Python versions were written separately and compared at three sets of inputs.
