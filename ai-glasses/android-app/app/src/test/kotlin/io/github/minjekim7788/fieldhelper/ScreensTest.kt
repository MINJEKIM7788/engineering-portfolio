package io.github.minjekim7788.fieldhelper

import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.material3.MaterialTheme
import androidx.compose.runtime.getValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.test.assertIsEnabled
import androidx.compose.ui.test.assertIsNotEnabled
import androidx.compose.ui.test.junit4.createComposeRule
import androidx.compose.ui.test.onNodeWithText
import androidx.compose.ui.test.onRoot
import androidx.compose.ui.test.performClick
import androidx.lifecycle.compose.collectAsStateWithLifecycle
import androidx.xr.glimmer.GlimmerTheme
import com.github.takahirom.roborazzi.captureRoboImage
import io.github.minjekim7788.fieldhelper.rules.Step
import org.junit.Assert.assertEquals
import org.junit.Assert.assertTrue
import org.junit.Before
import org.junit.Rule
import org.junit.Test
import org.junit.runner.RunWith
import org.robolectric.RobolectricTestRunner
import org.robolectric.annotation.Config
import org.robolectric.annotation.GraphicsMode

/** Presses the real buttons of the app and saves pictures of the real screens. */
@RunWith(RobolectricTestRunner::class)
@GraphicsMode(GraphicsMode.Mode.NATIVE)
class ScreensTest {
    @get:Rule val compose = createComposeRule()

    @Before fun fresh() = JobStore.restart()

    private fun press(label: String) {
        compose.onNodeWithText(label).performClick()
        compose.waitForIdle()
    }

    private fun picture(name: String) = compose.onRoot().captureRoboImage("build/pictures/$name.png")

    @Test
    @Config(sdk = [36], qualifiers = "w480dp-h480dp-xhdpi")
    fun `the whole job works with the buttons on the glasses`() {
        compose.setContent {
            val screen by JobStore.screen.collectAsStateWithLifecycle()
            Box(Modifier.fillMaxSize().background(Color.Black)) {
                GlimmerTheme { GlassesScreen(screen, onEvent = JobStore::send, onRepeat = {}) }
            }
        }
        picture("glasses-1-find")
        press("Pump 3")
        compose.onNodeWithText("This is Pump 3. You need Pump 2.").assertExists()
        picture("glasses-2-wrong-pump")
        listOf("Pump 2", "It stopped", "It is off", "Lock is on", "No start", "120 V").forEach(::press)
        assertEquals(Step.TEST, JobStore.screen.value.job.step)
        picture("glasses-3-test")
        press("120 V")                                              // the hidden heater
        assertEquals(Step.OPEN_SECOND, JobStore.screen.value.job.step)
        picture("glasses-4-second-supply")
        listOf("It is off", "Lock is on", "0 V", "120 V").forEach(::press)
        assertEquals(Step.SAFE, JobStore.screen.value.job.step)
        picture("glasses-5-safe")
        assertTrue(spoken(JobStore.screen.value).contains("Safe to work"))
    }

    @Test
    @Config(sdk = [36], qualifiers = "w400dp-h800dp-xhdpi")
    fun `the phone shows the record and needs glasses for the start button`() {
        var connected = false
        compose.setContent {
            val screen by JobStore.screen.collectAsStateWithLifecycle()
            MaterialTheme { PhoneScreen(screen, connected, onStart = {}, onEvent = JobStore::send, onRestart = JobStore::restart) }
        }
        compose.onNodeWithText("No glasses connected").assertIsNotEnabled()
        connected = true
        press("Pump 3")
        compose.onNodeWithText("Show it on the glasses").assertIsEnabled()
        listOf("Pump 2", "It stopped", "It is off", "Lock is on", "No start", "120 V", "120 V").forEach(::press)
        assertEquals(8, JobStore.screen.value.record.size)
        picture("phone")
    }
}
