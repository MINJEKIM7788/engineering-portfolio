# Ideal Rankine cycle: from steam to shaft power

A steam power plant boils water, expands the steam in a turbine and turns it back into water. This page shows how the enthalpy at each point gives the efficiency of the ideal cycle.

<!--film-->
[![A moving picture from the film](film.webp)](https://minjekim7788.github.io/engineering-portfolio/watch/?f=projects/rankine-cycle)

▶ **[Watch the 3D film with sound](https://minjekim7788.github.io/engineering-portfolio/watch/?f=projects/rankine-cycle)** (50 seconds). It opens on my site, because GitHub cannot play films.
<!--/film-->

**[Open the page with the 3D model](https://minjekim7788.github.io/engineering-portfolio/projects/rankine-cycle/)**

![3D model](preview.png)

Steam leaves the boiler through the top pipe and spins the turbine, which drives the generator. The condenser below turns the used steam back into water, and the feed pump returns it to the boiler. The top half of the turbine casing is left off so the blades can be seen.

## How the numbers are found

1. **Boiler inlet enthalpy.** The pump work is added to the water, so its enthalpy rises a little.

   $$h_2=h_1+w_p$$

2. **Heat added.** The boiler raises the enthalpy from state 2 to state 3.

   $$q_{in}=h_3-h_2$$

3. **Net work.** Take the pump work away from the turbine work.

   $$w_{net}=(h_3-h_4)-(h_2-h_1)$$

4. **Cycle efficiency.** This is the share of the boiler heat that becomes net work.

   $$\eta=\frac{w_{net}}{q_{in}}\times 100$$

5. **Net power.** Multiply the net work per kilogram by the steam flow.

   $$P=\frac{\dot{m}\,w_{net}}{1000}$$

The flow is steady, and changes in speed and height are ignored. The turbine and pump are ideal, with no friction or heat loss, and the pipes lose no heat or pressure. The enthalpies are given values, as read from steam tables, and 1 MW is 1000 kJ/s. A real turbine and pump have losses, so a real plant is less efficient. The inputs move freely, so some combinations do not match a real steam state. In an ideal cycle, h4 must come from expansion at constant entropy down to the condenser pressure.

Made with AI help (Claude).
