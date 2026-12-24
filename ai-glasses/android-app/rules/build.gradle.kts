// The safety rules. Plain Kotlin, no Android, so the tests run in a second.
plugins { id("org.jetbrains.kotlin.jvm") }

kotlin { compilerOptions { jvmTarget = org.jetbrains.kotlin.gradle.dsl.JvmTarget.JVM_17 } }
java { sourceCompatibility = JavaVersion.VERSION_17; targetCompatibility = JavaVersion.VERSION_17 }

dependencies {
    testImplementation(kotlin("test"))
    testImplementation("org.json:json:20261213")
}

tasks.test {
    useJUnitPlatform()
    inputs.file("../../field-helper/cases.json")          // the same test cases as the web page
    testLogging { events("passed", "failed"); showStandardStreams = true }
}
