# The Android app for the glasses

A study app for AI glasses, written in Kotlin. It guides a worker through a safe shutdown of a pump. The phone runs the app, and the glasses show one card at a time and read it aloud.

**[Open the page with real screens and explained code](https://minjekim7788.github.io/engineering-portfolio/ai-glasses/android-app/)**

![The app seen through the lens, and the phone screen](preview.png)

## Files

| File | What it does |
|---|---|
| [rules/.../Job.kt](rules/src/main/kotlin/io/github/minjekim7788/fieldhelper/rules/Job.kt) | The steps and the rules. No Android code, so it is easy to test. |
| [rules/.../JobTest.kt](rules/src/test/kotlin/io/github/minjekim7788/fieldhelper/rules/JobTest.kt) | Tries every possible order: 82 situations and 1,148 moves. |
| [app/.../JobStore.kt](app/src/main/kotlin/io/github/minjekim7788/fieldhelper/JobStore.kt) | Holds the one job that the phone and the glasses share. |
| [app/.../GlassesScreen.kt](app/src/main/kotlin/io/github/minjekim7788/fieldhelper/GlassesScreen.kt) | The card in the glasses. |
| [app/.../GlassesActivity.kt](app/src/main/kotlin/io/github/minjekim7788/fieldhelper/GlassesActivity.kt) | Starts the glasses, the voice and the display. |
| [app/.../PhoneActivity.kt](app/src/main/kotlin/io/github/minjekim7788/fieldhelper/PhoneActivity.kt) | The phone screen with the job record. |

## Build and test

You need Java 21 and Gradle 9, or Android Studio.

```
gradle :rules:test
gradle :app:testDebugUnitTest
gradle :app:assembleDebug
```

[GitHub runs all three after every change](https://github.com/MINJEKIM7788/engineering-portfolio/actions/workflows/glasses-app.yml).

It has not run on real glasses yet, and the camera is not connected yet. It is a study project, not a safety product, and it is not linked to Google. Made with AI help (Claude).
