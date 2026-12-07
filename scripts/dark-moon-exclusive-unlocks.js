//Basically, this script what does is, temporarily unlock both Serpulo and Erekir tech trees when you're playing a Dark Moon campaign map, but limited to Dark Moon, they would still require to be unlocked normally in their home planets

var TechTree = Packages.mindustry.content.TechTree;
var Planets = Packages.mindustry.content.Planets;

var WorldLoadBeginEvent =
    Packages.mindustry.game.EventType.WorldLoadBeginEvent;

var WorldLoadEvent =
    Packages.mindustry.game.EventType.WorldLoadEvent;

var ResetEvent =
    Packages.mindustry.game.EventType.ResetEvent;

var darkMoonName = "dark-moon";

var darkMoonUnlockBackup = [];
var darkMoonUnlockSeen = {};

function backupUnlockState(content){

    var key = String(content.id);

    if(darkMoonUnlockSeen[key]) return;

    darkMoonUnlockSeen[key] = true;

    darkMoonUnlockBackup.push({
        content: content,
        previous: content.alwaysUnlocked
    });
}

function restoreDarkMoonUnlocks(){

    for(var i = 0; i < darkMoonUnlockBackup.length; i++){

        var entry = darkMoonUnlockBackup[i];

        entry.content.alwaysUnlocked = entry.previous;
    }

    darkMoonUnlockBackup = [];
    darkMoonUnlockSeen = {};
}

function unlockPlanetTree(planet){

    TechTree.all.each(function(node){

        var nodePlanet = node.planet;

        if(nodePlanet == null){
            nodePlanet = Planets.serpulo;
        }

        if(nodePlanet != planet) return;

        var content = node.content;

        if(content == null) return;

        backupUnlockState(content);

        content.alwaysUnlocked = true;
    });
}

function updateDarkMoonUnlocks(){

    restoreDarkMoonUnlocks();

    var planet = Vars.state.getPlanet();

    if(planet == null) return;

    if(planet.name != darkMoonName) return;

    unlockPlanetTree(Planets.serpulo);
    unlockPlanetTree(Planets.erekir);
}

Events.on(WorldLoadBeginEvent, function(){
    restoreDarkMoonUnlocks();
});

Events.on(WorldLoadEvent, function(){
    updateDarkMoonUnlocks();
});

Events.on(ResetEvent, function(){
    restoreDarkMoonUnlocks();
});
