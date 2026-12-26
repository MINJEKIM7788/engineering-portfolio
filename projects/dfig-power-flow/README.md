# Doubly fed induction generator: where the power flows

Many wind turbines use a generator that connects to the grid in two places: directly through the stator, and through a converter on the rotor. This page shows how the shaft speed decides which way the rotor power flows.

<!--film-->
[![A moving picture from the film](film.webp)](https://minjekim7788.github.io/engineering-portfolio/watch/?f=projects/dfig-power-flow)

▶ **[Watch the 3D film with sound](https://minjekim7788.github.io/engineering-portfolio/watch/?f=projects/dfig-power-flow)** (50 seconds). It opens on my site, because GitHub cannot play films.
<!--/film-->

**[Open the page with the 3D model](https://minjekim7788.github.io/engineering-portfolio/projects/dfig-power-flow/)**

![3D model](preview.png)

The gearbox drives the generator, which is cut open here to show the copper windings. The stator cables end at the grid terminal box on top of the converter cabinet, and three slip rings connect the turning rotor to the converter. The moving dots show the direction of power, and a plus sign means power going to the grid.

## How the numbers are found

1. **Slip.** Slip compares the shaft speed with the synchronous speed. It is negative when the shaft is faster.

   $$s=\frac{n_s-n}{n_s}\times 100,\quad n_s=\frac{120f}{p}=1{,}500\ \text{rpm}$$

2. **Air-gap power.** Take windage and friction off the turbine power, then use the slip to find the power that crosses the air gap.

   $$P_{ag}=\frac{P_t-P_v}{1-s/100}$$

3. **Stator power.** The stator copper and core losses come off the air-gap power.

   $$P_s=P_{ag}-L_s$$

4. **Rotor power.** The slip sets the size and direction of the rotor power. The rotor and converter losses always reduce what reaches the grid.

   $$P_r=-\frac{s}{100}P_{ag}-L_r$$

5. **Net power.** Add the two paths, keeping the sign of the rotor power.

   $$P_{net}=P_s+P_r$$

The generator has 4 poles and the grid is 50 Hz, so the synchronous speed is 1,500 rpm. Windage and friction take a fixed 38 kW. The other losses stay at the values you set and do not change with speed. Positive rotor power flows into the grid. Only real power is shown, so reactive power and voltage control are left out. In a real turbine, the wind and the controller link speed and power, and the losses change with load. Here each one is set separately.

Made with AI help (Claude).
