# Reactor simulator

A simple reactor with six groups of delayed neutrons, fuel temperature, xenon and decay heat. You can raise the power, shut it down and try to start it again.

<!--film-->
[![A moving picture from the film](film.webp)](https://minjekim7788.github.io/engineering-portfolio/watch/?f=nuclear/reactor-sim)

▶ **[Watch the 3D film with sound](https://minjekim7788.github.io/engineering-portfolio/watch/?f=nuclear/reactor-sim)** (43 seconds). It opens on my site, because GitHub cannot play films.
<!--/film-->

**[Open the page](https://minjekim7788.github.io/engineering-portfolio/nuclear/reactor-sim/)**

![Picture of the page](preview.png)

## Files

`reactor.js` has the model. `check.py` keeps the fast neutrons and uses tiny time steps. The two agree within 0.3% of full power.

Run the check with `python3 check.py`.

Made with AI help (Claude). This is for learning, not for real settings.
