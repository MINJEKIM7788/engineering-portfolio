package io.github.minjekim7788.fieldhelper.rules

/** The steps, in the order the glasses ask for them. */
enum class Step { FIND, STOP, OPEN, LOCK, TRY, PROVE, OPEN_SECOND, LOCK_SECOND, TEST, AGAIN, SAFE }

/** How the answer sounds: a good step, a warning, or only a remark. */
enum class Mood { GOOD, STOP, NOTE }

/** Something the worker did, read or measured. */
sealed interface Event {
    data class ReadName(val name: String) : Event
    data object Stopped : Event
    data class PressedStart(val pumpRuns: Boolean) : Event
    data object MainOff : Event
    data object MainOn : Event
    data object MainLocked : Event
    data object MainUnlocked : Event
    data object SecondOff : Event
    data object SecondOn : Event
    data object SecondLocked : Event
    data object SecondUnlocked : Event
    data class MeterOnOutlet(val volts: Int) : Event
    data class MeterInBox(val volts: Int) : Event
}

/** The new state of the job, and what the glasses say. */
data class Answer(val job: Job, val mood: Mood, val text: String)

/**
 * One job: make a pump safe to work on.
 *
 * The object never changes. Every event gives a new one, so the phone and the glasses always
 * show the same job, and a test can try every possible order.
 */
data class Job(
    val pump: String = "Pump 2",
    // The machine, as the glasses have seen it.
    val running: Boolean = true,
    val mainOn: Boolean = true,
    val mainLocked: Boolean = false,
    val secondKnown: Boolean = false,          // a second supply was found
    val secondOn: Boolean = true,
    val secondLocked: Boolean = false,
    // The checks.
    val found: Boolean = false,
    val triedToStart: Boolean = false,
    val meterChecked: Boolean = false,
    val zeroMeasured: Boolean = false,
    val meterCheckedAgain: Boolean = false,
) {
    /** The first thing that is still missing. */
    val step: Step
        get() = when {
            !found -> Step.FIND
            running -> Step.STOP
            mainOn -> Step.OPEN
            !mainLocked -> Step.LOCK
            !triedToStart -> Step.TRY
            !meterChecked -> Step.PROVE
            secondKnown && secondOn -> Step.OPEN_SECOND
            secondKnown && !secondLocked -> Step.LOCK_SECOND
            !zeroMeasured -> Step.TEST
            !meterCheckedAgain -> Step.AGAIN
            else -> Step.SAFE
        }

    fun on(event: Event): Answer = when (event) {
        is Event.ReadName ->
            if (event.name.trim().equals(pump, ignoreCase = true)) copy(found = true).good("$pump. This is the right one.")
            else stop("This is ${event.name.trim()}. You need $pump.")

        Event.Stopped -> copy(running = false).good("The pump has stopped.")

        is Event.PressedStart -> when {
            event.pumpRuns -> copy(running = true, mainOn = true, triedToStart = false).measureAgain().stop("The pump runs. The power is still on.")
            mainLocked -> copy(triedToStart = true).good("It does not start. Good.")
            else -> note("It does not start, but there is no lock yet.")
        }

        Event.MainOff -> when {
            !mainOn -> note("The main switch is already off.")
            running -> copy(mainOn = false, running = false).measureAgain().note("The main switch is off. Next time, stop the pump first.")
            else -> copy(mainOn = false).measureAgain().good("The main switch is off.")
        }

        Event.MainOn -> when {
            mainOn -> note("The main switch is already on.")
            mainLocked -> good("The lock holds. The switch cannot move.")
            else -> copy(mainOn = true, triedToStart = false).measureAgain().stop("The main switch is on again.")
        }

        Event.MainLocked ->
            if (mainOn) stop("Turn the switch off first. A lock on a switch that is on does not protect you.")
            else copy(mainLocked = true).good("Your lock and tag are on.")

        Event.MainUnlocked ->
            if (!mainLocked) note("There is no lock here.")
            else copy(mainLocked = false, triedToStart = false).measureAgain().stop("You removed your lock. Somebody can switch it on.")

        Event.SecondOff ->
            if (!secondOn) note("Breaker 14 is already off.")
            else copy(secondKnown = true, secondOn = false).measureAgain().good("Breaker 14 is off. The heater has no power.")

        Event.SecondOn -> when {
            secondOn -> note("Breaker 14 is already on.")
            secondLocked -> good("The lock holds. The breaker cannot move.")
            else -> copy(secondOn = true).measureAgain().stop("Breaker 14 is on again.")
        }

        Event.SecondLocked ->
            if (secondOn) stop("Turn breaker 14 off first.")
            else copy(secondLocked = true).good("Breaker 14 is locked.")

        Event.SecondUnlocked ->
            if (!secondLocked) note("There is no lock here.")
            else copy(secondLocked = false).measureAgain().stop("You removed the lock from breaker 14.")

        is Event.MeterOnOutlet -> when {
            event.volts !in 105..130 -> copy(meterChecked = false).measureAgain().stop("The outlet is live, but the meter shows ${event.volts} V. Do not trust this meter.")
            zeroMeasured -> copy(meterCheckedAgain = true).good("${event.volts} V. The meter still works, so the zero was real.")
            else -> copy(meterChecked = true).good("${event.volts} V. The meter works.")
        }

        is Event.MeterInBox -> measureAgain().inBox(event.volts)
    }

    private fun inBox(volts: Int): Answer = when {
        volts >= 300 -> copy(mainOn = true).stop("$volts V! Do not touch.")
        volts >= 50 -> copy(secondKnown = true, secondOn = true).stop("$volts V! Another supply feeds this box: the heater, from panel LP-1, breaker 14.")
        volts != 0 -> stop("$volts V. This is not zero. Find out why.")
        !found -> stop("0 V, but I have not checked the name of this pump.")
        mainOn -> stop("0 V, but this is not safe. The main switch is still on.")
        !mainLocked || secondKnown && !secondLocked -> stop("0 V, but a lock is missing.")
        !triedToStart -> stop("0 V, but nobody has tried to start the pump.")
        !meterChecked -> stop("0 V, but does your meter work? Check it first.")
        else -> copy(zeroMeasured = true).good("0 V on all wires.")
    }

    /** Something changed, so an old measurement does not count any more. */
    private fun measureAgain() = copy(zeroMeasured = false, meterCheckedAgain = false)

    private fun good(text: String) = Answer(this, Mood.GOOD, text)
    private fun stop(text: String) = Answer(this, Mood.STOP, text)
    private fun note(text: String) = Answer(this, Mood.NOTE, text)
}
