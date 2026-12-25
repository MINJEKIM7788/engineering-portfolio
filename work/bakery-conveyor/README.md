# Bakery conveyor: belt pull and motor power

A flat belt carries loaded trays over a stainless steel bed. This page shows how the load, belt speed and friction decide the belt pull and the motor size.

<!--film-->
[![A moving picture from the film](film.webp)](https://minjekim7788.github.io/engineering-portfolio/watch/?f=work/bakery-conveyor)

▶ **[Watch the 3D film with sound](https://minjekim7788.github.io/engineering-portfolio/watch/?f=work/bakery-conveyor)** (49 seconds). It opens on my site, because GitHub cannot play films.
<!--/film-->

**[Open the page with the 3D model](https://minjekim7788.github.io/engineering-portfolio/work/bakery-conveyor/)**

![3D model](preview.png)

A gearmotor turns the drive roller, and the belt slides over a flat bed. The frame is designed in 304 stainless steel with a #4 finish, which is easy to clean. The side panels are flat sheet with CNC punched slots, so few separate parts are needed.

## How the numbers are found

1. **Tray rate.** Belt speed divided by spacing gives the trays that arrive each minute.

   $$n_t=\frac{v_b}{s}$$

2. **Load per metre.** Spread the mass of one tray over the spacing between trays.

   $$w=\frac{m}{s}$$

3. **Belt pull.** The pull must overcome friction under the trays and the carrying belt.

   $$F=\mu g L (w+w_b)$$

4. **Roller torque.** The pull acts at the radius of the drive roller.

   $$T=\frac{F D}{2}$$

5. **Motor power.** Pull times speed is the useful power. The service factor adds margin and the efficiency covers drive losses.

   $$P=\frac{K_s F v_b}{60\,\eta}$$

The conveyor is level and the belt is 500 mm wide with a mass of 1.2 kg per metre. The effective drive diameter is 80 mm, the drive efficiency is 0.70 and the service factor is 1.5. Gravity is 9.81 m/s² and each tray is 0.4 m long. The return belt, roller bearings, belt cleaning scrapers and starting loads are left out. Trays held back by a stop would add more friction. The 3D model keeps a fixed length.

Made with AI help (Claude).
