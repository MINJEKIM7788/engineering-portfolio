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
