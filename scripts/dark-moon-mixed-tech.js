//This script makes it so you can access both Erekir and Serpulo tech in Dark Moon, will have limited functionality if you don't have everything unlocked in the mentioned planets, so it complements DM Exclusive Unlocks 


(function(){

    var planets = Packages.mindustry.content.Planets;
    var events = Packages.mindustry.game.EventType;

    var darkMoonName = "dark-moon";

    function applyDarkMoonAny(){

        var rules = Vars.state.rules;

        if(rules.sector == null) return;

        var actualPlanet = rules.sector.planet;

        if(actualPlanet == null) return;

        if(String(actualPlanet.name) != darkMoonName) return;

        rules.attributes.clear();
        rules.env = Vars.defaultEnv;
        rules.planet = planets.sun;

        Log.info("[DM DEBUG] Mixed Tech applied.");
    }

    Events.on(events.RulesLoadEvent, function(){
        applyDarkMoonAny();
    });

    Events.on(events.PlayEvent, function(){

        var rules = Vars.state.rules;

        if(rules.sector == null){
            Log.info("[DM DEBUG] No sector detected.");
            return;
        }

        var actualPlanet = rules.sector.planet;

        Log.info("[DM DEBUG] Rules planet: " + rules.planet.name);
        Log.info("[DM DEBUG] Rules env: " + rules.env);
        Log.info("[DM DEBUG] Sector planet: " + actualPlanet.name);
        Log.info("[DM DEBUG] Default core: " + actualPlanet.defaultCore.name);
        Log.info("[DM DEBUG] Launch loadout: " + actualPlanet.allowLaunchLoadout);
    });

})();
