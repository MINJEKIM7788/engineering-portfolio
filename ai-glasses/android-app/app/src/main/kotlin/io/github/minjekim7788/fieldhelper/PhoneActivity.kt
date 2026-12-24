package io.github.minjekim7788.fieldhelper

import android.content.Intent
import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.safeDrawingPadding
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.material3.Button
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.remember
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import androidx.lifecycle.compose.collectAsStateWithLifecycle
import androidx.xr.projected.ProjectedContext
import androidx.xr.projected.experimental.ExperimentalProjectedApi
import io.github.minjekim7788.fieldhelper.rules.Event
import io.github.minjekim7788.fieldhelper.rules.Mood
import kotlinx.coroutines.Dispatchers

/** The phone: starts the job on the glasses and keeps the record. Everything also works without glasses. */
@OptIn(ExperimentalProjectedApi::class)
class PhoneActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        enableEdgeToEdge()
        setContent {
            val glasses = remember { ProjectedContext.isProjectedDeviceConnected(this, Dispatchers.Default) }
            val connected by glasses.collectAsStateWithLifecycle(initialValue = false)
            val screen by JobStore.screen.collectAsStateWithLifecycle()
            MaterialTheme {
                PhoneScreen(screen, connected, onStart = ::openOnGlasses, onEvent = JobStore::send, onRestart = JobStore::restart)
            }
        }
    }

    private fun openOnGlasses() {
        val options = ProjectedContext.createProjectedActivityOptions(this)
        startActivity(Intent(this, GlassesActivity::class.java), options.toBundle())
    }
}

@Composable
fun PhoneScreen(screen: JobScreen, connected: Boolean, onStart: () -> Unit, onEvent: (Event) -> Unit, onRestart: () -> Unit) {
    val card = cardFor(screen.job.step)
    Surface(Modifier.fillMaxSize()) {
        LazyColumn(Modifier.safeDrawingPadding(), contentPadding = PaddingValues(20.dp), verticalArrangement = Arrangement.spacedBy(12.dp)) {
            item { Text("Make Pump 2 safe", style = MaterialTheme.typography.headlineMedium) }
            item {
                Button(onClick = onStart, enabled = connected, modifier = Modifier.fillMaxWidth()) {
                    Text(if (connected) "Show it on the glasses" else "No glasses connected")
                }
            }
            item { Text(card.title, style = MaterialTheme.typography.titleLarge) }
            item { Text(card.text, style = MaterialTheme.typography.bodyLarge) }
            item {
                Row(horizontalArrangement = Arrangement.spacedBy(10.dp)) {
                    card.choices.forEach { choice -> OutlinedButton(onClick = { onEvent(choice.event) }) { Text(choice.label) } }
                }
            }
            if (screen.record.isNotEmpty()) item { Text("Job record", style = MaterialTheme.typography.titleLarge) }
            items(screen.record) { line ->
                Text(
                    text = "${line.time}  ${line.answer.text}",
                    color = if (line.answer.mood == Mood.STOP) MaterialTheme.colorScheme.error else MaterialTheme.colorScheme.onSurface,
                )
            }
            if (screen.record.isNotEmpty()) item { OutlinedButton(onClick = onRestart) { Text("Start over") } }
        }
    }
}
