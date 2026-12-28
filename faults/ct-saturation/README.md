# Current transformer saturation: when a CT shows too little current

A current transformer (CT) gives a protection relay a small copy of the line current. This page shows when a large fault fills the iron core with flux, so that the relay sees less current than it should.

<!--film-->
[![A moving picture from the film](film.webp)](https://minjekim7788.github.io/engineering-portfolio/watch/?f=faults/ct-saturation)

▶ **[Watch the 3D film with sound](https://minjekim7788.github.io/engineering-portfolio/watch/?f=faults/ct-saturation)** (51 seconds). It opens on my site, because GitHub cannot play films.
<!--/film-->

**[Open the page with the 3D model](https://minjekim7788.github.io/engineering-portfolio/faults/ct-saturation/)**

![3D model](preview.png)

The thick copper bar carries the line current through an iron ring. The winding on the ring sends a small copy of that current through two wires to the relay. Part of the casing and part of the winding are left out to show the bare iron core.

## How the numbers are found

1. **Secondary current.** The CT ratio scales the fault current down to a 5 A base. This is the current a perfect CT would give.

   $$I_s=5\cdot\frac{1000\,I_F}{I_p}$$

2. **Saturation number.** Multiply the DC offset factor, the fault current ratio and the burden ratio.

   $$N_s=\left(1+\frac{X}{R}\right)\cdot\frac{1000\,I_F}{I_p}\cdot\frac{Z_B}{Z_{std}}$$

3. **Share of the limit.** Compare the number with 20. Above 100 percent, saturation is expected.

   $$s=\frac{N_s}{20}\times 100$$

4. **Largest burden.** Set the number to 20 and solve for the burden in ohm.

   $$Z_{max}=\frac{20\,Z_{std}}{\left(1+\frac{X}{R}\right)\frac{1000\,I_F}{I_p}}$$

5. **Largest fault current.** Set the number to 20 again and solve for the fault current in kA.

   $$I_{max}=\frac{20\,I_p}{1000\left(1+\frac{X}{R}\right)\frac{Z_B}{Z_{std}}}$$

The CT secondary is rated 5 A. A class C CT must not saturate at 20 times its rated current (100 A) into its standard burden. The standard burden in ohm is the class voltage divided by 100. CT class setting 1 is C100 with 1 ohm, 2 is C200 with 2 ohm, 3 is C400 with 4 ohm and 4 is C800 with 8 ohm. The rule for no saturation is (1 + X/R) times If times Zb at or below 20. Here If is the fault current divided by the CT primary rating, and Zb is the total burden divided by the standard burden. The moving picture assumes 60 Hz, a fault current with full DC offset, a resistive burden, no flux in the core at the start, and iron that stops at a sharp limit. Flux left in the core from an earlier fault is not included, and it can make saturation come sooner. The rule tells if saturation is expected, but not how much current the relay still gets. The moving picture is a simplified model, because real iron saturates gradually.

Made with AI help (Claude).
