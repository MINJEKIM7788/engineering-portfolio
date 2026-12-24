package io.github.minjekim7788.fieldhelper.rules

import java.io.File
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertFalse
import kotlin.test.assertTrue
import org.json.JSONArray

/** The real world in the test: a pump with a main supply, and a heater with its own supply. */
private data class World(
    val runs: Boolean = true,
    val main: Boolean = true,
    val lock: Boolean = false,
    val heater: Boolean = true,
    val heaterLock: Boolean = false,
) {
    val volts get() = if (runs) 600 else if (heater) 120 else 0
    val dead get() = !main && lock && !heater && heaterLock && volts == 0

    /** Does an action of the test cases, and says what the glasses see. */
    fun act(action: String): Pair<World, Event> = when (action) {
        "read2" -> this to Event.ReadName("PUMP 2")
        "read3" -> this to Event.ReadName("PUMP 3")
        "stop" -> copy(runs = false) to Event.Stopped
        "start" -> copy(runs = runs || main).let { it to Event.PressedStart(it.runs) }
        "open" -> copy(runs = false, main = false) to Event.MainOff
        "close" -> copy(main = main || !lock) to Event.MainOn
        "lock" -> copy(lock = lock || !main) to Event.MainLocked
        "unlock" -> copy(lock = false) to Event.MainUnlocked
        "openHeat" -> copy(heater = false) to Event.SecondOff
        "closeHeat" -> copy(heater = heater || !heaterLock) to Event.SecondOn
        "lockHeat" -> copy(heaterLock = heaterLock || !heater) to Event.SecondLocked
        "unlockHeat" -> copy(heaterLock = false) to Event.SecondUnlocked
        "outlet" -> this to Event.MeterOnOutlet(120)
        "test" -> this to Event.MeterInBox(volts)
        else -> error("unknown action $action")
    }
}

private val ACTIONS = "read2 read3 stop start open close lock unlock openHeat closeHeat lockHeat unlockHeat outlet test".split(" ")

/** The action that belongs to each step. */
private val ADVICE = mapOf(
    Step.FIND to "read2", Step.STOP to "stop", Step.OPEN to "open", Step.LOCK to "lock", Step.TRY to "start",
    Step.PROVE to "outlet", Step.OPEN_SECOND to "openHeat", Step.LOCK_SECOND to "lockHeat", Step.TEST to "test", Step.AGAIN to "outlet",
)

/** The names of the steps in the shared file of test cases. */
private val WEB_NAME = mapOf(Step.OPEN_SECOND to "openHeat", Step.LOCK_SECOND to "lockHeat")

class JobTest {
    private fun play(state: Pair<World, Job>, action: String): Pair<World, Job> {
        val (world, event) = state.first.act(action)
        return world to state.second.on(event).job
    }

    @Test
    fun `the test cases of the web page give the same step`() {
        val cases = JSONArray(File("../../field-helper/cases.json").readText())
        for (i in 0 until cases.length()) {
            val case = cases.getJSONObject(i)
            val end = case.getJSONArray("actions").fold(World() to Job()) { state, action -> play(state, action as String) }
            val step = WEB_NAME[end.second.step] ?: end.second.step.name.lowercase()
            assertEquals(case.getString("step"), step, case.getString("name"))
        }
        println("${cases.length()} shared test cases passed")
    }

    @Test
    fun `it never says safe while a supply is on, in any order`() {
        val start = World() to Job()
        val seen = mutableSetOf(start)
        val todo = ArrayDeque(seen)
        while (todo.isNotEmpty()) {
            val state = todo.removeLast()
            if (state.second.step == Step.SAFE) assertTrue(state.first.dead, "says safe, but it is not: $state")
            // Whoever follows the advice always gets to the end.
            var next = state
            var moves = 0
            while (next.second.step != Step.SAFE) {
                next = play(next, ADVICE.getValue(next.second.step))
                assertTrue(++moves < 25, "the advice never ends: $state")
            }
            for (action in ACTIONS) play(state, action).let { if (seen.add(it)) todo += it }
        }
        println("${seen.size} situations and ${seen.size * ACTIONS.size} moves checked")
        assertEquals(82, seen.size, "the web page finds 82 situations")
    }

    @Test
    fun `a broken meter is not trusted`() {
        val ready = listOf("read2", "stop", "open", "lock", "start").fold(World() to Job()) { state, action -> play(state, action) }.second
        val answer = ready.on(Event.MeterOnOutlet(0))
        assertEquals(Mood.STOP, answer.mood)
        assertFalse(answer.job.meterChecked)
        assertEquals(Step.PROVE, answer.job.step)
    }

    @Test
    fun `the hidden supply is found with the meter`() {
        val ready = listOf("read2", "stop", "open", "lock", "start", "outlet").fold(World() to Job()) { state, action -> play(state, action) }
        assertEquals(Step.TEST, ready.second.step)
        assertEquals(Step.OPEN_SECOND, play(ready, "test").second.step)
    }
}
