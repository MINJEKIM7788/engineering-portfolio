# Engineering portfolio

Interactive power, electrical and mechanical engineering calculations by Minje Kim, Power and Energy student at McMaster University.

**[Open the site](https://minjekim7788.github.io/engineering-portfolio/)**

Each page has a 3D model you can pull apart, a 2D drawing, a moving picture, charts, sliders, a short quiz and a Python version. Many pages also have a short narrated 3D film.

## Projects and lab work

- [CAD, simulation and 3D printing](https://minjekim7788.github.io/engineering-portfolio/work/cad-gallery/): Mechanical plotter, FEA strength checks, drawings and printed parts.
- [Motor load test: star and delta](https://minjekim7788.github.io/engineering-portfolio/work/motor-test/): Real readings, handwriting and recorded curves from a three-phase motor test.
- [Transformer test: what is inside the box](https://minjekim7788.github.io/engineering-portfolio/work/transformer-test/): My own meter readings and handwriting from two tests, with a 3D transformer you can pull apart.
- [Three-phase transformer: seven real tests](https://minjekim7788.github.io/engineering-portfolio/work/three-phase-test/): My own readings show what happens when one phase does most of the work.
- [500 kV corridor: when the voltage collapses](https://minjekim7788.github.io/engineering-portfolio/work/transfer-500kv/): A three-person PSS/E study, solved again live on the page, with one more line outage checked.
- [Drone gripper for a ladder, a tank and a radio](https://minjekim7788.github.io/engineering-portfolio/work/drone-gripper/): My design proposal for a student drone team, with a 3D release sequence and a grip calculator.
- [Small wind turbine with a stepper motor generator](https://minjekim7788.github.io/engineering-portfolio/work/wind-turbine/): A design study with a 3D model you can take apart, drawings, prices, build steps and simulations.
- [Mini power plants: solar, battery and two hydro turbines](https://minjekim7788.github.io/engineering-portfolio/work/mini-power-plants/): Four 3D-printable design studies with models, drawings, prices, calculators, simulations and STL files.
- [Overhead line reactance by hand](https://minjekim7788.github.io/engineering-portfolio/work/line-reactance/): My handwritten working, with a drawing and a chart of what it means.
- [DER interconnection impact study](https://minjekim7788.github.io/engineering-portfolio/work/der-interconnection/): A simulated 15 kW solar and battery system, with analysis of voltage rise and protection.
- [Feeder load flow and capacitor optimization](https://minjekim7788.github.io/engineering-portfolio/work/feeder-capacitor/): A feeder model used to analyze voltage drops and optimize capacitor placement.
- [Bakery conveyor machine](https://minjekim7788.github.io/engineering-portfolio/work/bakery-conveyor/): A custom conveyor for bakery equipment, designed for manufacturing and material selection.
- [Electrical panel layout](https://minjekim7788.github.io/engineering-portfolio/work/panel-layout/): A 2D layout for an industrial control panel, with terminal wiring and I/O modules.

## Interactive labs

- [Grid control room](https://minjekim7788.github.io/engineering-portfolio/labs/control-room/): A 3D game. Run a city’s power for one day and keep the frequency at 60 Hz, or let the autopilot do it.
- [Power flow solver](https://minjekim7788.github.io/engineering-portfolio/labs/power-flow/): Open lines on a 14-bus grid and watch the power find a new way. Checked against published answers.
- [PLC simulator](https://minjekim7788.github.io/engineering-portfolio/labs/plc-pump/): Live ladder logic for a pump and tank, with seven safety tests you can see.
- [A year on Ontario’s grid](https://minjekim7788.github.io/engineering-portfolio/labs/ontario-grid/): Every hour of 2025 from public data, plus the last seven days. Updates daily.
- [A 3-minute talk: why 60 Hz?](https://minjekim7788.github.io/engineering-portfolio/labs/talk-60hz/): Seven moving slides with speaker notes and a timer.
- [Signal lab: hear a false tone](https://minjekim7788.github.io/engineering-portfolio/labs/signal-lab/): Play a sound, sample it too slowly, and hear a tone that is not real. Then fix it with a filter.

## Electrical topics

[Map of all topics, code guide, symbols and key words](https://minjekim7788.github.io/engineering-portfolio/electrical/)

- [Bridge rectifier: AC to smooth DC](https://minjekim7788.github.io/engineering-portfolio/electrical/bridge-rectifier/): Four diodes turn an alternating voltage into pulses of one direction, and a capacitor fills the gaps between them. This page shows how the capacitor and the load set the ripple that is left.
- [GFCI: how missing current cuts the power](https://minjekim7788.github.io/engineering-portfolio/electrical/gfci/): A ground fault circuit interrupter (GFCI) compares the current going out with the current coming back. This page finds the current through a person, the current missing from the return wire and the longest time the device may take to trip.
- [Ground rod: resistance to earth and voltage rise](https://minjekim7788.github.io/engineering-portfolio/electrical/ground-rod/): A metal rod in the soil gives fault current a path into the earth. This page shows how the soil and the rod size set the resistance, and how far the rod voltage rises during a fault.
- [House service size: from loads to amperes](https://minjekim7788.github.io/engineering-portfolio/electrical/house-load/): A house service must carry the loads that are likely to run together. This page adds up the calculated load of one single dwelling on a 120/240 V service and turns it into a current.
- [Overhead line: sag, tension and ground clearance](https://minjekim7788.github.io/engineering-portfolio/electrical/line-sag/): A conductor hung between two towers always hangs down in the middle. This page shows how span, weight and tension set the sag, the conductor length and the height left above the ground.
- [Three-phase motor circuit: running current, starting current and conductor rating](https://minjekim7788.github.io/engineering-portfolio/electrical/motor-circuit/): A motor nameplate gives power, voltage, power factor and efficiency. This page turns those numbers into the full-load current, the starting current and the smallest conductor rating.
- [Op-amp amplifier for a small sensor voltage](https://minjekim7788.github.io/engineering-portfolio/electrical/op-amp/): A sensor often gives only a few millivolts, which is hard to read. This page shows how one op-amp and two resistors make that voltage larger, and where the supply stops it.
- [RC circuit: charging a capacitor to set a delay](https://minjekim7788.github.io/engineering-portfolio/electrical/rc-timer/): A resistor slows down the charging of a capacitor. This page shows how the resistor, the capacitor and a threshold voltage together set a time delay.
- [Series RLC circuit: reactance, phase and resonance](https://minjekim7788.github.io/engineering-portfolio/electrical/rlc-resonance/): A resistor, an inductor and a capacitor share one AC current. This page shows how the supply frequency sets the size of that current and how far it is out of step with the voltage.
- [Two lamps in parallel behind one resistor](https://minjekim7788.github.io/engineering-portfolio/electrical/series-parallel/): A battery feeds two lamps side by side through one series resistor. This page finds the total resistance, the current in each lamp and the voltage the lamps get.
- [Strain gauge bridge on a steel bar](https://minjekim7788.github.io/engineering-portfolio/electrical/wheatstone-bridge/): A thin foil gauge is glued to a steel bar and stretches with it. This page shows how a Wheatstone bridge turns that tiny stretch into a voltage in millivolts.
- [Voltage drop in a two-wire copper circuit](https://minjekim7788.github.io/engineering-portfolio/electrical/wire-voltage-drop/): Every wire has some resistance, so the load gets less voltage than the panel sends out. This page shows how wire size, distance and current set the voltage lost and the heat made in the wire.

## Interactive pages

| Added | Project | Area |
|---|---|---|
| 2026-12-23 | [Overcurrent relay: more current, faster trip](projects/inverse-time-relay/) | Protection and faults |
| 2026-12-23 | [Ideal Rankine cycle: from steam to shaft power](projects/rankine-cycle/) | Mechanical and thermal |
| 2026-12-23 | [Equal area criterion: how fast must a fault be cleared?](projects/equal-area/) | Power systems |
| 2026-12-23 | [Wind statistics: from wind speed to yearly power density](projects/weibull-wind/) | Renewable energy |
| 2026-12-23 | [Buck converter: ripple in the inductor current](projects/buck-ripple/) | Machines and drives |
| 2026-12-22 | [Pelton wheel: bucket speed, flow and power](projects/pelton-wheel/) | Renewable energy |
| 2026-12-22 | [Single line-to-ground fault: how much current flows](projects/line-to-ground-fault/) | Protection and faults |
| 2026-12-22 | [Rotor swing during a fault](projects/rotor-swing/) | Power systems |

## How it is made

The topics come from my studies. I use AI (Claude) to help write the pages and draw the models. A script checks each page before it is published: a second Python version of the calculation is written separately, and both must agree within 0.5% at three sets of inputs. The page must also load and animate without errors.
