
/*
 * Dark Moon - Mixed Planet Rules
 * Mindustry v8 Build 160.8
 *
 * Enables Serpulo + Erekir environments and mixed technology
 * for the Dark Moon campaign planet.
 */

const darkMoon = Vars.content.planet("dark-moon");

// Serpulo environment:
// terrestrial | spores | groundOil | groundWater | oxygen
//
// Erekir environment:
// terrestrial | scorching
//
// Combined:
// terrestrial | spores | scorching | groundOil | groundWater | oxygen
const mixedEnvironment =
    Env.terrestrial |
    Env.spores |
    Env.scorching |
    Env.groundOil |
    Env.groundWater |
    Env.oxygen;

// Safety check: avoid registering a broken listener if the planet
// has a different internal name or failed to load.
if (darkMoon == null) {
    Log.err("[Dark Moon] Planet 'dark-moon' was not found.");
} else {

    Events.on(EventType.RulesLoadEvent, event => {
        const rules = event.rules;

        // Only affect campaign sectors belonging to Dark Moon.
        if (rules.sector == null || rules.sector.planet != darkMoon) {
            return;
        }

        // The Sun is Mindustry's mixed-technology sentinel.
        // This makes blocks from Serpulo and Erekir pass the
        // planet filter in the construction menu.
        rules.planet = Planets.sun;

        // Allow units from both planetary environments.
        rules.env = mixedEnvironment;

        Log.info("[Dark Moon] Mixed rules applied.");
    });

    Log.info("[Dark Moon] Mixed rules listener registered.");
}
