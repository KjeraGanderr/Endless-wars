
/*
 * Dark Moon - Mixed Content
 * Mindustry v8 Build 160.8
 *
 * All planet-dependent setup is deferred until ContentInitEvent.
 * This is necessary because scripts load BEFORE mod HJSON content.
 */

let darkMoon = null;
let initialized = false;

let trackedUnits = [];
let originalEnvEnabled = [];
let originalEnvDisabled = [];
let originalEnvRequired = [];

Events.on(EventType.ContentInitEvent, () => {
    if (initialized) return;
    initialized = true;

    // Find the Version 2 sector AFTER mod content has loaded.
    let matchingPresets = [];

    Vars.content.sectors().each(preset => {
        if (
            preset.localizedName == "Version 2" ||
            preset.name == "version-2" ||
            preset.name.endsWith("-version-2")
        ) {
            matchingPresets.push(preset);
        }
    });

    if (matchingPresets.length != 1) {
        Log.err(
            "[Dark Moon] Expected exactly one Version 2 preset, found @",
            matchingPresets.length
        );
        return;
    }

    darkMoon = matchingPresets[0].planet;

    if (darkMoon == null) {
        Log.err("[Dark Moon] Version 2 has no assigned planet.");
        return;
    }

    Log.info(
        "[Dark Moon] Initialized planet: @ (@)",
        darkMoon.localizedName,
        darkMoon.name
    );

    // Add Dark Moon to every block explicitly assigned
    // to Serpulo or Erekir.
    let addedBlocks = 0;

    Vars.content.blocks().each(block => {
        const shown = block.shownPlanets;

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
        "[Dark Moon] Added @ blocks to the planet.",
        addedBlocks
    );

    // Register every unit AFTER mod content has loaded.
    Vars.content.units().each(unit => {
        trackedUnits.push(unit);
        originalEnvEnabled.push(unit.envEnabled);
        originalEnvDisabled.push(unit.envDisabled);
        originalEnvRequired.push(unit.envRequired);
    });

    Log.info(
        "[Dark Moon] Registered @ unit types.",
        trackedUnits.length
    );
});

// Restore original environment restrictions whenever rules load.
// Then override them only while playing on Dark Moon.
Events.on(EventType.RulesLoadEvent, event => {

    for (let i = 0; i < trackedUnits.length; i++) {
        const unit = trackedUnits[i];

        unit.envEnabled = originalEnvEnabled[i];
        unit.envDisabled = originalEnvDisabled[i];
        unit.envRequired = originalEnvRequired[i];
    }

    if (
        darkMoon == null ||
        event.rules.planet != darkMoon
    ) {
        return;
    }

    const environment = event.rules.env;

    let adjustedUnits = 0;

    for (let i = 0; i < trackedUnits.length; i++) {
        const unit = trackedUnits[i];

        // Make every unit type compatible with Dark Moon's
        // active environment, including units from other mods.
        unit.envEnabled |= environment;
        unit.envDisabled &= ~environment;
        unit.envRequired = 0;

        adjustedUnits++;
    }

    Log.info(
        "[Dark Moon] Environment compatibility enabled for @ unit types.",
        adjustedUnits
    );
});
