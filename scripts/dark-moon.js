
/*
 * Dark Moon - Mixed Content
 * Mindustry v8 Build 160.8
 *
 * Gets Dark Moon through its SectorPreset,
 * then adds Serpulo and Erekir blocks to it.
 */

const presets = [];

Vars.content.sectors().each(preset => {
    if (
        preset.localizedName == "Version 2" ||
        preset.name == "version-2" ||
        preset.name.endsWith("-version-2")
    ) {
        presets.push(preset);
    }
});

if (presets.length != 1) {
    Log.err(
        "[Dark Moon] Expected one Version 2 preset, found @",
        presets.length
    );
} else {
    const darkMoon = presets[0].planet;

    if (darkMoon == null) {
        Log.err("[Dark Moon] Version 2 has no planet assigned.");
    } else {
        let added = 0;

        Vars.content.blocks().each(block => {
            const shown = block.shownPlanets;

            if (
                shown.contains(Planets.serpulo) ||
                shown.contains(Planets.erekir)
            ) {
                if (!shown.contains(darkMoon)) {
                    shown.add(darkMoon);
                    added++;
                }
            }
        });

        Log.info(
            "[Dark Moon] Planet found: @",
            darkMoon.localizedName
        );

        Log.info(
            "[Dark Moon] Added @ blocks to mixed construction.",
            added
        );
    }
}
