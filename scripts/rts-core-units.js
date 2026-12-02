// Make Erekir core units controllable through RTS... yeah that's it, used in scenarios where you have more than one core unit and it would do you very well to use it, like Version 2

const coreUnits = [
    UnitTypes.evoke,
    UnitTypes.incite,
    UnitTypes.emanate
];

const rtsCommands = Seq.with(
    UnitCommand.moveCommand,
    UnitCommand.repairCommand,
    UnitCommand.rebuildCommand,
    UnitCommand.assistCommand,
    UnitCommand.mineCommand
);

coreUnits.forEach(unit => {
    unit.playerControllable = false;
    unit.allowChangeCommands = true;
    unit.commands = rtsCommands.copy();
    unit.defaultCommand = UnitCommand.repairCommand;
});
