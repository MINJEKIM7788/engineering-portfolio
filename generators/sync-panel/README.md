# Connect a generator to the grid

A 3D control room where you match speed, voltage and phase, then close the breaker. A bad closing shows the current and the force on the shaft.

<!--film-->
[![A moving picture from the film](film.webp)](https://minjekim7788.github.io/engineering-portfolio/watch/?f=generators/sync-panel)

▶ **[Watch the 3D film with sound](https://minjekim7788.github.io/engineering-portfolio/watch/?f=generators/sync-panel)** (52 seconds). It opens on my site, because GitHub cannot play films.
<!--/film-->

**[Open the page](https://minjekim7788.github.io/engineering-portfolio/generators/sync-panel/)**

![Picture of the page](preview.png)

## Files

`sync.js` has the equations of the machine and the grid. `check.py` solves the same case in a different way (complex numbers and small time steps).

Run the check with `python3 check.py`.

Made with AI help (Claude). This is for learning, not for real settings.
