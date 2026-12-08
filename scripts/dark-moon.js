
(function(){

    var dmTechTree = Packages.mindustry.content.TechTree;
    var dmPlanets = Packages.mindustry.content.Planets;
    var dmEvents = Packages.mindustry.game.EventType;

    var dmPlanetName = "dark-moon";

    var dmBackup = [];
    var dmSeen = {};

    // ==========================================
    // TEMPORARY TECH TREE UNLOCKS
    // ==========================================

    function dmRestoreUnlocks(){

        for(var i = 0; i < dmBackup.length; i++){

            var entry = dmBackup[i];

            entry.content.alwaysUnlocked = entry.previous;
        }

        dmBackup = [];
        dmSeen = {};
    }

    function dmBackupUnlock(content){

        var key = String(content.id);

        if(dmSeen[key]) return;

        dmSeen[key] = true;

        dmBackup.push({
            content: content,
            previous: content.alwaysUnlocked
        });
    }

    function dmUnlockTree(planet){

        dmTechTree.all.each(function(node){

            var nodePlanet = node.planet;

            if(nodePlanet == null){
                nodePlanet = dmPlanets.serpulo;
            }

            if(nodePlanet != planet) return;

            var content = node.content;

            if(content == null) return;

            dmBackupUnlock(content);
            content.alwaysUnlocked = true;
        });
    }

    function dmUpdateUnlocks(){

        var planet = Vars.state.getPlanet();

        if(planet == null) return;
        if(String(planet.name) != dmPlanetName) return;

        dmUnlockTree(dmPlanets.serpulo);
        dmUnlockTree(dmPlanets.erekir);
    }

    // ==========================================
    // MIXED TECH
    // ==========================================

    function dmApplyMixedTech(){

        var rules = Vars.state.rules;

        if(rules == null) return;
        if(rules.sector == null) return;
        if(rules.sector.planet == null) return;

        if(String(rules.sector.planet.name) != dmPlanetName) return;

        rules.attributes.clear();
        rules.env = Vars.defaultEnv;
        rules.planet = dmPlanets.sun;
    }

    // ==========================================
    // EVENTS
    // ==========================================

    Log.info("[DM] Script loaded.");

    Events.on(dmEvents.WorldLoadBeginEvent, function(){
        dmRestoreUnlocks();
    });

    Events.on(dmEvents.WorldLoadEvent, function(){
        dmUpdateUnlocks();
        dmApplyMixedTech();
    });

    Events.on(dmEvents.RulesLoadEvent, function(){
        dmApplyMixedTech();
    });

    Events.on(dmEvents.PlayEvent, function(){

        dmApplyMixedTech();

        var rules = Vars.state.rules;

        if(rules.sector == null || rules.sector.planet == null) return;
        if(String(rules.sector.planet.name) != dmPlanetName) return;

        Log.info("[DM] Final rules planet: " + rules.planet.name);
    });

    Events.on(dmEvents.ResetEvent, function(){
        dmRestoreUnlocks();
    });

})();
