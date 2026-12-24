package io.github.minjekim7788.fieldhelper

import android.os.Bundle
import android.speech.tts.TextToSpeech
import android.view.WindowManager
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.compose.runtime.getValue
import androidx.lifecycle.compose.collectAsStateWithLifecycle
import androidx.lifecycle.lifecycleScope
import androidx.xr.glimmer.GlimmerTheme
import androidx.xr.projected.ProjectedDisplayController
import androidx.xr.projected.experimental.ExperimentalProjectedApi
import io.github.minjekim7788.fieldhelper.rules.Step
import kotlinx.coroutines.launch

/** This screen runs on the glasses. The phone does the work, the glasses show and say it. */
@OptIn(ExperimentalProjectedApi::class)
class GlassesActivity : ComponentActivity() {
    private var voice: TextToSpeech? = null
    private var display: ProjectedDisplayController? = null

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)

        // The voice starts later, so say the current step as soon as it is ready.
        voice = TextToSpeech(this) { status -> if (status == TextToSpeech.SUCCESS) say(spoken(JobStore.screen.value)) }

        lifecycleScope.launch {
            // Glasses without a connection must not stop the app: then it works with the voice only.
            display = runCatching { ProjectedDisplayController.create(this@GlassesActivity) }.getOrNull()
            JobStore.screen.collect { screen ->
                say(spoken(screen))
                keepDisplayOn(screen.job.step != Step.SAFE)          // save the battery when the job is done
            }
        }

        setContent {
            val screen by JobStore.screen.collectAsStateWithLifecycle()
            GlimmerTheme { GlassesScreen(screen, onEvent = JobStore::send, onRepeat = { say(spoken(screen)) }) }
        }
    }

    private fun say(text: String) {
        voice?.speak(text, TextToSpeech.QUEUE_FLUSH, null, "step")
    }

    private fun keepDisplayOn(on: Boolean) {
        val flag = WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON
        if (on) display?.addLayoutParamsFlags(flag) else display?.removeLayoutParamsFlags(flag)
    }

    override fun onDestroy() {
        voice?.shutdown()
        display?.close()
        super.onDestroy()
    }
}
