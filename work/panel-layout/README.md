# Industrial control panel: layout and cabinet heat

A control panel holds the power supply, controller, I/O modules and terminals on metal rails. This page checks two things: whether the I/O parts fit on their rail, and how warm the closed cabinet gets.

<!--film-->
[![A moving picture from the film](film.webp)](https://minjekim7788.github.io/engineering-portfolio/watch/?f=work/panel-layout)

▶ **[Watch the 3D film with sound](https://minjekim7788.github.io/engineering-portfolio/watch/?f=work/panel-layout)** (47 seconds). It opens on my site, because GitHub cannot play films.
<!--/film-->

**[Open the page with the 3D model](https://minjekim7788.github.io/engineering-portfolio/work/panel-layout/)**

![3D model](preview.png)

The top rail holds the breakers, three contactors and the 24 V supply. The middle rail holds the controller and I/O modules, and the bottom rail holds one group of terminals for each module. Orange dots show signals moving along the blue wires from the terminals to the modules, and they are out of sight inside the wire duct. The doors are left off so the rails can be seen. The cabinet in this model stays at 0.6 m wide and 0.8 m high, but the number of modules and terminal groups follows the input.

## How the numbers are found

1. **Rail used.** Add the widths of the controller and modules in millimetres, then compare them with the free rail length.

   $$U=\frac{100+25M}{1000W-100}\times 100$$

2. **Heat inside.** Add the heat from the modules, the controller, the switching parts and the losses in the 24 V supply.

   $$Q=3M+10+15+24I\left(\frac{1}{0.9}-1\right)$$

3. **Cooling area.** The back is against a wall, so the formula gives less weight to the faces that cool poorly. D is the cabinet depth.

   $$A=1.4W(H+D)+1.8HD$$

4. **Temperature rise.** The air warms until the walls lose as much heat as the devices make.

   $$\Delta T=\frac{Q}{kA}$$

5. **Inside temperature.** Add the rise to the room temperature.

   $$T_i=T_a+\Delta T$$

The cabinet is sealed, made of painted steel, mounted on a wall and 0.25 m deep. Its heat transfer coefficient is 5.5 W/m²K. The 24 V supply is 90 % efficient. Each 8-point I/O module gives off 3 W, the controller 10 W, and the breakers and contactors 15 W together. The controller is 100 mm wide and each module is 25 mm wide. Ducts and gaps take 100 mm of the cabinet width. The device limit is taken as 55 °C. The result is one average air temperature, so the top of a real cabinet will be warmer and spots near hot devices warmer still. Sunlight, fans and nearby cabinets are left out. Real heat values should come from the device data sheets.

Made with AI help (Claude).
