//Basically, this script what does is, temporarily unlock both Serpulo and Erekir tech trees when you're playing a Dark Moon campaign map, but limited to Dark Moon, they would still require to be unlocked normally in their home planets


var dmUnlockTechTree = Packages.mindustry.content.TechTree;
var dmUnlockPlanets = Packages.mindustry.content.Planets;
var dmUnlockEvents = Packages.mindustry.game.EventType;

var dmUnlockPlanetName = "dark-moon";

var dmUnlockBackup = [];
var dmUnlockSeen = {};

function dmBackupUnlockState(content){

    var key = String(content.id);

    if(dmUnlockSeen[key]) return;

    dmUnlockSeen[key] = true;

    dmUnlockBackup.push({
        content: content,
        previous: content.alwaysUnlocked
    });
}

function dmRestoreUnlocks(){

    for(var i = 0; i < dmUnlockBackup.length; i++){

        var entry = dmUnlockBackup[i];

        entry.content.alwaysUnlocked = entry.previous;
    }

    dmUnlockBackup = [];
    dmUnlockSeen = {};
}

function dmUnlockPlanetTree(planet){

    dmUnlockTechTree.all.each(function(node){

        var nodePlanet = node.planet;

        if(nodePlanet == null){
            nodePlanet = dmUnlockPlanets.serpulo;
        }

        if(nodePlanet != planet) return;

        var content = node.content;

        if(content == null) return;

        dmBackupUnlockState(content);

        content.alwaysUnlocked = true;
    });
}

function dmUpdateUnlocks(){

    dmRestoreUnlocks();

    var planet = Vars.state.getPlanet();

    if(planet == null) return;

    if(planet.name != dmUnlockPlanetName) return;

    dmUnlockPlanetTree(dmUnlockPlanets.serpulo);
    dmUnlockPlanetTree(dmUnlockPlanets.erekir);
}

Events.on(dmUnlockEvents.WorldLoadBeginEvent, function(){
    dmRestoreUnlocks();
});

Events.on(dmUnlockEvents.WorldLoadEvent, function(){
    dmUpdateUnlocks();
});

Events.on(dmUnlockEvents.ResetEvent, function(){
    dmRestoreUnlocks();
});
