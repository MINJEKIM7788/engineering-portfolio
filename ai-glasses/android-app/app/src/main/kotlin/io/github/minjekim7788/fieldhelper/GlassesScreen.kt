package io.github.minjekim7788.fieldhelper

import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import androidx.xr.glimmer.Button
import androidx.xr.glimmer.Card
import androidx.xr.glimmer.GlimmerTheme
import androidx.xr.glimmer.Text
import androidx.xr.glimmer.TitleChip
import androidx.xr.glimmer.TitleChipDefaults
import androidx.xr.glimmer.onIndirectPointerGesture
import io.github.minjekim7788.fieldhelper.rules.Event
import io.github.minjekim7788.fieldhelper.rules.Mood

/**
 * The picture in the glasses. Black is see-through, so there is no background.
 * Everything stays at the bottom, so the worker still sees the machine.
 */
@Composable
fun GlassesScreen(screen: JobScreen, onEvent: (Event) -> Unit, onRepeat: () -> Unit) {
    val card = cardFor(screen.job.step)
    val warning = screen.last?.takeIf { it.mood == Mood.STOP }
    Box(
        modifier = Modifier.fillMaxSize().padding(20.dp).onIndirectPointerGesture(onSwipeBackward = onRepeat),
        contentAlignment = Alignment.BottomCenter,
    ) {
        Column(horizontalAlignment = Alignment.CenterHorizontally) {
            TitleChip {
                Text(
                    text = if (warning != null) "Stop" else "Step ${screen.job.step.ordinal + 1} of 11",
                    color = if (warning != null) GlimmerTheme.colors.negative else GlimmerTheme.colors.primary,
                )
            }
            Spacer(Modifier.height(TitleChipDefaults.associatedContentSpacing))
            Card(modifier = Modifier.fillMaxWidth(), focusable = false, title = { Text(card.title) }) {
                Text(warning?.text ?: card.text)
            }
            Spacer(Modifier.height(12.dp))
            Row(horizontalArrangement = Arrangement.spacedBy(10.dp)) {
                card.choices.forEach { choice -> Button(onClick = { onEvent(choice.event) }) { Text(choice.label) } }
            }
        }
    }
}
