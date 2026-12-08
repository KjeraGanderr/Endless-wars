Events.on(EventType.RulesLoadEvent, event => {
    if (event.rules.sector == null) return;
    if (event.rules.sector.preset == null) return;

    if (event.rules.sector.preset.name.endsWith("-version-2")) {
        event.rules.planet = Planets.sun;
    }
});
