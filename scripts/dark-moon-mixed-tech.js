//This script makes it so you can access both Erekir and Serpulo tech in Dark Moon, will have limited functionality if you don't have everything unlocked in the mentioned planets, so it complements DM Exclusive Unlocks 

(function(){

    var planets = Packages.mindustry.content.Planets;
    var events = Packages.mindustry.game.EventType;

    var darkMoonName = "dark-moon";

    function isDarkMoon(rules){
        if(rules == null || rules.sector == null) return false;
        if(rules.sector.planet == null) return false;

        return String(rules.sector.planet.name) == darkMoonName;
    }

    function applyMixedTech(){
        var rules = Vars.state.rules;

        if(!isDarkMoon(rules)) return;

        rules.attributes.clear();
        rules.env = Vars.defaultEnv;
        rules.planet = planets.sun;

        Log.info("[DM DEBUG] Applied mixed tech.");
        Log.info("[DM DEBUG] Current rules planet: " + rules.planet.name);
        Log.info("[DM DEBUG] Current rules env: " + rules.env);
    }

    Events.on(events.RulesLoadEvent, function(){
        applyMixedTech();
    });

    Events.on(events.PlayEvent, function(){
        applyMixedTech();

        var rules = Vars.state.rules;

        if(!isDarkMoon(rules)) return;

        Log.info("[DM DEBUG] Final rules planet: " + rules.planet.name);
        Log.info("[DM DEBUG] Final rules env: " + rules.env);
    });

})();
