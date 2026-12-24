package io.github.minjekim7788.fieldhelper

import io.github.minjekim7788.fieldhelper.rules.Answer
import io.github.minjekim7788.fieldhelper.rules.Event
import io.github.minjekim7788.fieldhelper.rules.Job
import java.time.LocalTime
import java.time.temporal.ChronoUnit
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.flow.update

/** One line of the job record. */
data class Line(val time: LocalTime, val answer: Answer)

/** Everything the screens need. */
data class JobScreen(val job: Job = Job(), val last: Answer? = null, val record: List<Line> = emptyList())

/** The job lives here, once, so the phone and the glasses always show the same thing. */
object JobStore {
    private val state = MutableStateFlow(JobScreen())
    val screen: StateFlow<JobScreen> = state.asStateFlow()

    fun send(event: Event) = state.update { old ->
        val answer = old.job.on(event)
        JobScreen(answer.job, answer, old.record + Line(LocalTime.now().truncatedTo(ChronoUnit.SECONDS), answer))
    }

    fun restart() {
        state.value = JobScreen()
    }
}
