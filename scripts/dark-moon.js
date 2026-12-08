
(function(){

    // ==========================================
    // DARK MOON - EXCLUSIVE UNLOCKS + MIXED TECH
    // ==========================================

    var dmTechTree = Packages.mindustry.content.TechTree;
    var dmPlanets = Packages.mindustry.content.Planets;
    var dmEvents = Packages.mindustry.game.EventType;

    var dmPlanetName = "dark-moon";

    // ==========================================
    // TEMPORARY UNLOCK BACKUP
    // ==========================================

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

    // ==========================================
    // PLANET TECH TREE UNLOCKS
    // ==========================================

    function dmUnlockPlanetTree(planet){

        dmTechTree.all.each(function(node){

            var nodePlanet = node.planet;

            if(nodePlanet == null){
                nodePlanet = dmPlanets.serpulo;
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

        if(String(planet.name) != dmPlanetName) return;

        dmUnlockPlanetTree(dmPlanets.serpulo);
        dmUnlockPlanetTree(dmPlanets.erekir);

        Log.info("[DM] Serpulo and Erekir tech trees temporarily unlocked.");
    }

    // ==========================================
    // MIXED TECH
    // ==========================================

    function dmIsDarkMoon(){

        var rules = Vars.state.rules;

        if(rules == null) return false;
        if(rules.sector == null) return false;
        if(rules.sector.planet == null) return false;

        return String(rules.sector.planet.name) == dmPlanetName;
    }

    function dmApplyMixedTech(){

        if(!dmIsDarkMoon()) return;

        var rules = Vars.state.rules;

        rules.attributes.clear();
        rules.env = Vars.defaultEnv;
        rules.planet = dmPlanets.sun;

        Log.info("[DM] Mixed Tech applied.");
        Log.info("[DM] Rules planet: " + rules.planet.name);
        Log.info("[DM] Rules env: " + rules.env);
    }

    // ==========================================
    // EVENT REGISTRATION
    // ==========================================

    Log.info("[DM] Combined Dark Moon script loaded.");

    // Restore temporary unlocks before another world loads.
    Events.on(dmEvents.WorldLoadBeginEvent, function(){

        dmRestoreUnlocks();

        Log.info("[DM] Previous temporary unlocks restored.");
    });

    // Unlock both tech trees and apply mixed tech after world loading.
    Events.on(dmEvents.WorldLoadEvent, function(){

        dmUpdateUnlocks();
        dmApplyMixedTech();
    });

    // Apply mixed tech after map rules have been loaded.
    Events.on(dmEvents.RulesLoadEvent, function(){

        dmApplyMixedTech();
    });

    // Final mixed-tech check when gameplay starts.
    Events.on(dmEvents.PlayEvent, function(){

        dmApplyMixedTech();

        if(!dmIsDarkMoon()) return;

        var rules = Vars.state.rules;

        Log.info("[DM] Final rules planet: " + rules.planet.name);
        Log.info("[DM] Final rules env: " + rules.env);
    });

    // Restore temporary unlocks when leaving/resetting the world.
    Events.on(dmEvents.ResetEvent, function(){

        dmRestoreUnlocks();

        Log.info("[DM] Temporary unlocks restored after reset.");
    });

})();
