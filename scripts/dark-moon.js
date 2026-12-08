
(function(){

    var dmTechTree = Packages.mindustry.content.TechTree;
    var dmPlanets = Packages.mindustry.content.Planets;
    var dmEvents = Packages.mindustry.game.EventType;

    var dmPlanetName = "dark-moon";

    var dmBackup = [];
    var dmSeen = {};

    Log.info("[DM] Combined script initialized.");

    // ==========================================
    // BACKUP AND RESTORE
    // ==========================================

    function dmBackupContent(content, planet){

        var key = String(content.id);

        if(dmSeen[key]) return;

        dmSeen[key] = true;

        dmBackup.push({
            content: content,
            previousUnlock: content.alwaysUnlocked,
            previousShown: content.shownPlanets.contains(planet)
        });
    }

    function dmRestore(){

        for(var i = 0; i < dmBackup.length; i++){

            var entry = dmBackup[i];

            entry.content.alwaysUnlocked = entry.previousUnlock;

            if(entry.previousShown){
                entry.content.shownPlanets.add(dmPlanets.serpulo);
            }
        }

        dmBackup = [];
        dmSeen = {};

        Log.info("[DM] Temporary changes restored.");
    }

    // ==========================================
    // UNLOCK AND SHOW CONTENT
    // ==========================================

    function dmUnlockTree(planet, darkMoon){

        var count = 0;

        dmTechTree.all.each(function(node){

            var nodePlanet = node.planet;

            if(nodePlanet == null){
                nodePlanet = dmPlanets.serpulo;
            }

            if(nodePlanet != planet) return;

            var content = node.content;

            if(content == null) return;

            dmBackupContent(content, darkMoon);

            content.alwaysUnlocked = true;
            content.shownPlanets.add(darkMoon);

            count++;
        });

        Log.info("[DM] Processed " + count + " nodes from " + planet.name + ".");
    }

    function dmUpdateContent(){

        var darkMoon = Vars.state.getPlanet();

        if(darkMoon == null) return;

        if(String(darkMoon.name) != dmPlanetName) return;

        dmUnlockTree(dmPlanets.serpulo, darkMoon);
        dmUnlockTree(dmPlanets.erekir, darkMoon);

        Log.info("[DM] Both tech trees unlocked and shown on Dark Moon.");
    }

    // ==========================================
    // MIXED TECH
    // ==========================================

    function dmApplyMixedTech(){

        var rules = Vars.state.rules;

        if(rules == null || rules.sector == null) return;
        if(rules.sector.planet == null) return;

        if(String(rules.sector.planet.name) != dmPlanetName) return;

        rules.attributes.clear();
        rules.env = Vars.defaultEnv;
        rules.planet = dmPlanets.sun;

        Log.info("[DM] Mixed Tech applied. Rules planet: " + rules.planet.name);
    }

    // ==========================================
    // EVENTS
    // ==========================================

    Events.on(dmEvents.WorldLoadBeginEvent, function(){

        Log.info("[DM] WorldLoadBeginEvent.");
        dmRestore();
    });

    Events.on(dmEvents.WorldLoadEvent, function(){

        Log.info("[DM] WorldLoadEvent.");

        dmUpdateContent();
        dmApplyMixedTech();
    });

    Events.on(dmEvents.RulesLoadEvent, function(){

        Log.info("[DM] RulesLoadEvent.");
        dmApplyMixedTech();
    });

    Events.on(dmEvents.PlayEvent, function(){

        Log.info("[DM] PlayEvent.");

        dmApplyMixedTech();
    });

    Events.on(dmEvents.ResetEvent, function(){

        Log.info("[DM] ResetEvent.");
        dmRestore();
    });

})();
