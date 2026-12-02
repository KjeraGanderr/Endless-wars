// Make Erekir core units controllable through RTS... yeah that's it, used in scenarios where you have more than one core unit and it would do you very well to use it, like Version 2

const coreUnits = [
    UnitTypes.evoke,
    UnitTypes.incite,
    UnitTypes.emanate
];

// Match Alpha, Beta and Gamma controller logic.
coreUnits.forEach(unit => {
    unit.playerControllable = true;

    unit.controller = u => u.team.isAI()
        ? new BuilderAI(true, 400)
        : new CommandAI();
});
