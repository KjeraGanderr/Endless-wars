
(function(){

    var dmTechTree = Packages.mindustry.content.TechTree;
    var dmPlanets = Packages.mindustry.content.Planets;
    var dmEvents = Packages.mindustry.game.EventType;

    var dmPlanetName = "dark-moon";

    var dmBackup = [];
    var dmSeen = {};

    // ==========================================
    // TEMPORARY UNLOCKS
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

        if(planet == null) return false;
        if(String(planet.name) != dmPlanetName) return false;

        dmUnlockTree(dmPlanets.serpulo);
        dmUnlockTree(dmPlanets.erekir);

        return true;
    }

    // ==========================================
    // MIXED TECH
    // ==========================================

    function dmApplyMixedTech(rules){

        if(rules == null) return false;

        var sector = rules.sector;

        if(sector == null || sector.planet == null){
            sector = Vars.state.getSector();
        }

        if(sector == null || sector.planet == null) return false;

        if(String(sector.planet.name) != dmPlanetName) return false;

        rules.attributes.clear();
        rules.env = Vars.defaultEnv;
        rules.planet = dmPlanets.sun;

        return true;
    }

    // ==========================================
    // EVENTS
    // ==========================================

    Events.on(dmEvents.WorldLoadBeginEvent, function(){
        dmRestoreUnlocks();
    });

    Events.on(dmEvents.WorldLoadEvent, function(){

        dmUpdateUnlocks();
        dmApplyMixedTech(Vars.state.rules);
    });

    Events.on(dmEvents.RulesLoadEvent, function(event){

        dmApplyMixedTech(event.rules);
    });

    Events.on(dmEvents.PlayEvent, function(){

        dmApplyMixedTech(Vars.state.rules);
    });

    Events.on(dmEvents.ResetEvent, function(){
        dmRestoreUnlocks();
    });

    // ==========================================
    // IMMEDIATE APPLICATION
    // ==========================================

    dmUpdateUnlocks();

    var applied = dmApplyMixedTech(Vars.state.rules);

    if(applied){
        Log.info("[DM] Mixed Tech active. Rules planet: " + Vars.state.rules.planet.name);
    }else{
        Log.info("[DM] Loaded outside Dark Moon or sector not ready.");
    }

})();
