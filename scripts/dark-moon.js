
/*
 * Dark Moon - Mixed Content
 * Mindustry v8 Build 160.8
 *
 * Enables Serpulo and Erekir blocks and units on Dark Moon
 * without changing the environment rules of the original planets.
 */

const darkMoonPresets = [];

Vars.content.sectors().each(preset => {
    if (
        preset.localizedName == "Version 2" ||
        preset.name == "version-2" ||
        preset.name.endsWith("-version-2")
    ) {
        darkMoonPresets.push(preset);
    }
});

let darkMoon = null;

if (darkMoonPresets.length != 1) {
    Log.err(
        "[Dark Moon] Expected exactly one Version 2 preset, found @",
        darkMoonPresets.length
    );
} else {
    darkMoon = darkMoonPresets[0].planet;

    if (darkMoon == null) {
        Log.err("[Dark Moon] Version 2 has no planet assigned.");
    } else {
        let addedBlocks = 0;

        Vars.content.blocks().each(block => {
            const shown = block.shownPlanets;

            // Empty shownPlanets means the block is already universal.
            // Only extend explicit Serpulo/Erekir restrictions.
            if (
                !shown.isEmpty() &&
                (
                    shown.contains(Planets.serpulo) ||
                    shown.contains(Planets.erekir)
                ) &&
                !shown.contains(darkMoon)
            ) {
                shown.add(darkMoon);
                addedBlocks++;
            }
        });

        Log.info(
            "[Dark Moon] Planet found: @",
            darkMoon.localizedName
        );

        Log.info(
            "[Dark Moon] Added @ restricted blocks to mixed construction.",
            addedBlocks
        );
    }
}

// Save the original environmental restrictions of every unit.
const trackedUnits = [];
const originalEnvDisabled = [];

Vars.content.units().each(unit => {
    trackedUnits.push(unit);
    originalEnvDisabled.push(unit.envDisabled);
});

Events.on(EventType.RulesLoadEvent, event => {
    // Restore original restrictions before applying any adjustment.
    // This prevents Dark Moon changes from carrying over to other planets.
    for (let i = 0; i < trackedUnits.length; i++) {
        trackedUnits[i].envDisabled = originalEnvDisabled[i];
    }

    if (darkMoon == null || event.rules.planet != darkMoon) {
        return;
    }

    let adjustedUnits = 0;

    for (let i = 0; i < trackedUnits.length; i++) {
        const unit = trackedUnits[i];

        // Only adjust units that support terrestrial environments
        // but explicitly reject scorching environments.
        if (
            (unit.envEnabled & Env.terrestrial) != 0 &&
            (unit.envDisabled & Env.scorching) != 0
        ) {
            unit.envDisabled =
                unit.envDisabled & ~Env.scorching;

            adjustedUnits++;
        }
    }

    Log.info(
        "[Dark Moon] Mixed environment active. Adjusted @ unit types.",
        adjustedUnits
    );
});
