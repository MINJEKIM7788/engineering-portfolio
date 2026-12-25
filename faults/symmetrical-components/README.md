# Symmetrical components: three uneven currents as three simple sets

Any uneven set of three currents is the sum of a positive, a negative and a zero sequence set. This page splits three phase currents into those sets and shows what each one means for a power system.

<!--film-->
[![A moving picture from the film](film.webp)](https://minjekim7788.github.io/engineering-portfolio/watch/?f=faults/symmetrical-components)

▶ **[Watch the 3D film with sound](https://minjekim7788.github.io/engineering-portfolio/watch/?f=faults/symmetrical-components)** (47 seconds). It opens on my site, because GitHub cannot play films.
<!--/film-->

**[Open the page with the 3D model](https://minjekim7788.github.io/engineering-portfolio/faults/symmetrical-components/)**

![3D model](preview.png)

Three phase conductors and a neutral pass through current transformers. Thin wires carry a small copy of each current to the protection relay, which can work out the three sets.

## How the numbers are found

1. **Zero sequence.** Add the three currents with their angles and divide by three.

   $$I_0=\frac{1}{3}\left|\mathbf{I}_a+\mathbf{I}_b+\mathbf{I}_c\right|$$

2. **Positive sequence.** Turn Ib by 120 degrees and Ic by 240 degrees before adding. A balanced set then lines up fully.

   $$I_1=\frac{1}{3}\left|\mathbf{I}_a+a\,\mathbf{I}_b+a^2\,\mathbf{I}_c\right|$$

3. **Negative sequence.** Swap the two turns. A balanced set now cancels to zero.

   $$I_2=\frac{1}{3}\left|\mathbf{I}_a+a^2\,\mathbf{I}_b+a\,\mathbf{I}_c\right|$$

4. **Neutral current.** The zero sequence currents of all three phases return together through the neutral or ground.

   $$I_n=3I_0$$

5. **Share of negative sequence.** Compare the negative set with the positive set.

   $$\frac{I_2}{I_1}\times 100$$

The operator a is 1 at 120 degrees, and Ia is the reference at 0 degrees. The phase order is a, b, c, so a balanced set has angles 0, -120 and +120 degrees and contains only I1. The current in the neutral or ground is 3 times I0, and I0 needs a neutral or ground path. I2 heats generator rotors because its field turns backwards against the rotor. The result messages change at 5 % for I2 and 20 A for the neutral. These levels were picked for this page and are not limits from a standard. The method uses steady sine-wave currents at one frequency. Harmonics, the short offset at the start of a fault and current transformer errors are left out.

Made with AI help (Claude).
