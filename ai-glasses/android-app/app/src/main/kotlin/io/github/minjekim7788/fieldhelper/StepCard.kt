package io.github.minjekim7788.fieldhelper

import io.github.minjekim7788.fieldhelper.rules.Event
import io.github.minjekim7788.fieldhelper.rules.Step

/** One possible answer of the worker. */
data class Choice(val label: String, val event: Event)

/** What the glasses show for one step: a short title, one sentence, and one to three answers. */
data class StepCard(val title: String, val text: String, val choices: List<Choice>)

fun cardFor(step: Step): StepCard = when (step) {
    Step.FIND -> StepCard("Find Pump 2", "Which name is on the door?", listOf(Choice("Pump 2", Event.ReadName("Pump 2")), Choice("Pump 3", Event.ReadName("Pump 3"))))
    Step.STOP -> StepCard("Stop the pump", "Press the red button next to the motor.", listOf(Choice("It stopped", Event.Stopped)))
    Step.OPEN -> StepCard("Main switch off", "Pull the handle of Pump 2 down.", listOf(Choice("It is off", Event.MainOff)))
    Step.LOCK -> StepCard("Lock and tag", "Keep the key with you.", listOf(Choice("Lock is on", Event.MainLocked)))
    Step.TRY -> StepCard("Try to start it", "Press START. It must not run.", listOf(Choice("No start", Event.PressedStart(false)), Choice("It runs", Event.PressedStart(true))))
    Step.PROVE -> StepCard("Check your meter", "Test it on the live outlet.", listOf(Choice("120 V", Event.MeterOnOutlet(120)), Choice("0 V", Event.MeterOnOutlet(0))))
    Step.OPEN_SECOND -> StepCard("Breaker 14 off", "Panel LP-1. It feeds the heater.", listOf(Choice("It is off", Event.SecondOff)))
    Step.LOCK_SECOND -> StepCard("Lock breaker 14", "Use a second lock.", listOf(Choice("Lock is on", Event.SecondLocked)))
    Step.TEST -> StepCard("Test for voltage", "What does the meter show in the motor box?", listOf(Choice("0 V", Event.MeterInBox(0)), Choice("120 V", Event.MeterInBox(120)), Choice("600 V", Event.MeterInBox(600))))
    Step.AGAIN -> StepCard("Check the meter again", "Test the live outlet once more.", listOf(Choice("120 V", Event.MeterOnOutlet(120)), Choice("0 V", Event.MeterOnOutlet(0))))
    Step.SAFE -> StepCard("Safe to work", "All supplies are off and locked.", emptyList())
}

/** What the glasses say. The first glasses have no display, so the voice must be enough. */
fun spoken(screen: JobScreen): String {
    val card = cardFor(screen.job.step)
    return listOfNotNull(screen.last?.text, card.title + ".", card.text).joinToString(" ")
}
