
/*
 * Dark Moon - Mixed Planet Rules
 * Mindustry v8 Build 160.8
 */

const matches = [];

Vars.content.planets().each(planet => {
    if (
        planet.name == "dark-moon" ||
        planet.name.endsWith("-dark-moon")
    ) {
        matches.push(planet);
    }
});

if (matches.length == 0) {
    Log.err("[Dark Moon] No planet ending in 'dark-moon' was found.");
} else if (matches.length > 1) {
    Log.err("[Dark Moon] Multiple matching planets found:");
    matches.forEach(planet => {
        Log.err(" - @", planet.name);
    });
} else {
    const darkMoon = matches[0];

    const mixedEnvironment =
        Env.terrestrial |
        Env.spores |
        Env.scorching |
        Env.groundOil |
        Env.groundWater |
        Env.oxygen;

    Log.info("[Dark Moon] Found planet: @", darkMoon.name);

    Events.on(EventType.RulesLoadEvent, event => {
        const rules = event.rules;

        if (
            rules.sector == null ||
            rules.sector.planet != darkMoon
        ) {
            return;
        }

        rules.planet = Planets.sun;
        rules.env = mixedEnvironment;

        Log.info("[Dark Moon] Mixed rules applied.");
    });

    Log.info("[Dark Moon] Mixed rules listener registered.");
}
