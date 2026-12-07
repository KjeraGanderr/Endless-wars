//This script makes it so you can access both Erekir and Serpulo tech in Dark Moon, will have limited functionality if you don't have everything unlocked in the mentioned planets, so it complements DM Exclusive Unlocks 


var Planets = Packages.mindustry.content.Planets;

var WorldLoadEvent =
    Packages.mindustry.game.EventType.WorldLoadEvent;

var darkMoonName = "dark-moon";

function applyDarkMoonAny(){

    var rules = Vars.state.rules;

    if(rules.planet == null) return;

    if(String(rules.planet.name) != darkMoonName) return;

    rules.attributes.clear();
    rules.env = Vars.defaultEnv;
    rules.planet = Planets.sun;
}

Events.on(WorldLoadEvent, function(){
    applyDarkMoonAny();
});
