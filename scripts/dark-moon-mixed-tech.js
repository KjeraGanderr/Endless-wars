//This script makes it so you can access both Erekir and Serpulo tech in Dark Moon, will have limited functionality if you don't have everything unlocked in the mentioned planets, so it complements DM Exclusive Unlocks 

(function(){

    var planets = Packages.mindustry.content.Planets;
    var rulesLoadEvent =
        Packages.mindustry.game.EventType.RulesLoadEvent;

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
    }

    Events.on(rulesLoadEvent, function(){
        applyDarkMoonAny();
    });

})();
