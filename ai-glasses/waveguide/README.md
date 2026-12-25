# See-through display: a picture carried inside glass

In AI glasses, a thin clear plate can carry a picture from a small projector to the eye. This page shows how total internal reflection keeps the light inside and what limits the width of the picture.

<!--film-->
[![A moving picture from the film](film.webp)](https://minjekim7788.github.io/engineering-portfolio/watch/?f=ai-glasses/waveguide)

▶ **[Watch the 3D film with sound](https://minjekim7788.github.io/engineering-portfolio/watch/?f=ai-glasses/waveguide)** (45 seconds). It opens on my site, because GitHub cannot play films.
<!--/film-->

**[Open the page with the 3D model](https://minjekim7788.github.io/engineering-portfolio/ai-glasses/waveguide/)**

![3D model](preview.png)

A projector at the hinge shines into the input grating. The light bounces inside the glass until the output grating sends it to the eye. The plate is drawn much thicker than real so the bounces are easy to see.

## How the numbers are found

1. **Critical angle.** Light that hits the surface at a larger angle than this stays inside the glass.

   $$\theta_c=\arcsin\left(\frac{1}{n}\right)$$

2. **Field of view.** This is the widest picture that fits between the critical angle and the largest angle.

   $$FOV=2\arcsin\left(\frac{n\sin\theta_{max}-1}{2}\right)$$

3. **Grating period.** This line spacing puts the picture in the middle of the usable range.

   $$\Lambda=\frac{2\lambda}{1+n\sin\theta_{max}}$$

4. **Angle of the picture centre.** The grating bends light that enters straight on to this angle.

   $$\theta_m=\arcsin\left(\frac{\lambda}{\Lambda n}\right)$$

5. **Distance between bounces.** Light crosses the plate twice before it meets the same face again.

   $$s=2d\tan\theta_m$$

The glass is one flat plate in air, and air has a refractive index of 1. Light stays inside when its angle is larger than the critical angle, asin(1/n). The grating follows n·sin(angle in glass) = sin(angle in air) + wavelength/period. The whole picture must fit between the critical angle and the chosen largest angle, and its centre enters straight on. The bounce distance is measured on the same face for the centre of the picture. The words narrow (below 30°) and wide (45° or more) are only labels chosen for this page. This is for one colour, one flat glass plate and one direction. The gratings are assumed to work the same at every angle, so brightness and colour errors are not included.

Made with AI help (Claude).
