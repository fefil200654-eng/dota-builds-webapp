/**
 * Данные о героях Dota 2.
 * Вынесены в отдельный файл для уменьшения размера app.js.
 * @type {Array<Object>}
 */
const HEROES_DATA = [
    {
        id: 1,
        name: "Pudge",
        name_ru: "Pudge",
        image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/pudge.png",
        builds: {
            start: ["Tango", "Gauntlets", "Circlet"],
            early: ["Phase Boots", "Magic Wand"],
            core: ["Aghanim's Scepter", "Eternal Shroud", "Blink Dagger"],
            late: ["BKB", "Shiva's Guard", "Heart of Tarrasque"]
        },
        // Dotabuff: Worst Versus (Лучшие контр-пики)
        counters: ["Lifestealer", "Ursa", "Slardar", "Monkey King", "Timbersaw"]
    },
    {
        id: 2,
        name: "Invoker",
        name_ru: "Invoker",
        image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/invoker.png",
        builds: {
            start: ["Tango", "Circlet", "Mantle of Intelligence", "Iron Branch"],
            early: ["Power Treads", "Hand of Midas", "Witch Blade"],
            core: ["Dragon Lance", "Aghanim's Scepter", "BKB"],
            late: ["Parasma", "Octarine Core", "Refresher Orb", "Scythe of Vyse"]
        },
        counters: ["Broodmother", "Faceless Void", "Templar Assassin", "Viper", "Anti-Mage"]
    },
    {
        id: 3,
        name: "Lich",
        name_ru: "Lich",
        image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/lich.png",
        builds: {
            start: ["Tango", "Sentry Ward", "Mango", "Blood Grenade"],
            early: ["Tranquil Boots", "Magic Wand", "Phylactery"],
            core: ["Aghanim's Shard", "Glimmer Cape", "Force Staff"],
            late: ["Aghanim's Scepter", "Octarine Core", "Wind Waker"]
        },
        counters: ["Anti-Mage", "Slark", "Huskar", "Lifestealer"]
    },
    {
        id: 4,
        name: "Axe",
        name_ru: "Axe",
        image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/axe.png",
        builds: {
            start: ["Tango", "Quelling Blade", "Ring of Protection"],
            early: ["Phase Boots", "Blade Mail"],
            core: ["Blink Dagger", "BKB", "Eternal Shroud"],
            late: ["Bloodstone", "Shiva's Guard", "Heart of Tarrasque"]
        },
        counters: ["Outworld Destroyer", "Timbersaw", "Venomancer", "Viper", "Ursa"]
    },
    {
        id: 5,
        name: "Juggernaut",
        name_ru: "Juggernaut",
        image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/juggernaut.png",
        builds: {
            start: ["Tango", "Quelling Blade", "Slippers of Agility"],
            early: ["Phase Boots", "Battle Fury", "Magic Wand"],
            core: ["Manta Style", "Aghanim's Scepter"],
            late: ["Butterfly", "Eye of Skadi", "Swift Blink", "Nullifier"]
        },
        counters: ["Ursa", "Axe", "Troll Warlord", "Slardar", "Morphling"]
    },
    {
        id: 6,
        name: "Sniper",
        name_ru: "Sniper",
        image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/sniper.png",
        builds: {
            start: ["Tango", "Slippers of Agility", "Circlet"],
            early: ["Power Treads", "Dragon Lance", "Mask of Madness"],
            core: ["Maelstrom", "Hurricane Pike", "BKB"],
            late: ["Daedalus", "Mjollnir", "Satanic", "Disperser"] // Khanda опционально для бурст билда
        },
        counters: ["Spectre", "Phantom Assassin", "Storm Spirit", "Clockwerk", "Mars"]
    },
    {
        id: 7,
        name: "Drow Ranger",
        name_ru: "Drow Ranger",
        image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/drow_ranger.png",
        builds: {
            start: ["Tango", "Slippers of Agility", "Circlet"],
            early: ["Power Treads", "Dragon Lance"],
            core: ["Manta Style", "Hurricane Pike", "Aghanim's Shard"],
            late: ["Butterfly", "Daedalus", "Satanic", "Swift Blink"]
        },
        counters: ["Mars", "Phantom Lancer", "Lycan", "Tusk", "Primal Beast"]
    },
    {
        id: 8,
        name: "Crystal Maiden",
        name_ru: "Crystal Maiden",
        image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/crystal_maiden.png",
        builds: {
            start: ["Tango", "Sentry Ward", "Mango", "Blood Grenade"],
            early: ["Tranquil Boots", "Magic Wand", "Drums of Endurance"],
            core: ["Glimmer Cape", "Force Staff", "BKB"],
            late: ["Aghanim's Scepter", "Blink Dagger", "Shiva's Guard"]
        },
        counters: ["Nyx Assassin", "Tusk", "Bounty Hunter", "Clockwerk"]
    },
    {
        id: 9,
        name: "Bristleback",
        name_ru: "Bristleback",
        image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/bristleback.png",
        builds: {
            start: ["Tango", "Quelling Blade", "Gauntlets"],
            early: ["Power Treads", "Vanguard", "Soul Ring"],
            core: ["Aghanim's Scepter", "Bloodstone", "BKB"],
            late: ["Lotus Orb", "Heart of Tarrasque", "Assault Cuirass"]
        },
        counters: ["Viper", "Hoodwink", "Legion Commander", "Slark", "Grimstroke"]
    },
    {
        id: 10,
        name: "Zeus",
        name_ru: "Zeus",
        image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/zuus.png",
        builds: {
            start: ["Tango", "Clarity", "Null Talisman"],
            early: ["Arcane Boots", "Bottle", "Phylactery"],
            core: ["Khanda", "Manta Style", "Aghanim's Shard"], // Manta сейчас мета на Зевса для снятия сайленса и фарма шардом
            late: ["Octarine Core", "Refresher Orb", "Wind Waker"]
        },
        counters: ["Anti-Mage", "Templar Assassin", "Puck", "Void Spirit", "Huskar"]
    },
    {
        id: 11,
        name: "Shadow Fiend",
        name_ru: "Shadow Fiend",
        image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/nevermore.png",
        builds: {
            start: ["Tango", "Iron Branch", "Faerie Fire"],
            early: ["Power Treads", "Mask of Madness", "Dragon Lance"],
            core: ["BKB", "Manta Style", "Butterfly"],
            late: ["Satanic", "Daedalus", "Swift Blink"]
        },
        counters: ["Tinker", "Zeus", "Sniper", "Spirit Breaker", "Primal Beast"]
    },
    {
        id: 12,
        name: "Anti-Mage",
        name_ru: "Anti-Mage",
        image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/antimage.png",
        builds: {
            start: ["Tango", "Quelling Blade", "Circlet"],
            early: ["Power Treads", "Cornucopia", "Battle Fury"],
            core: ["Manta Style", "Skull Basher", "BKB"],
            late: ["Abyssal Blade", "Butterfly", "Disperser"]
        },
        counters: ["Meepo", "Legion Commander", "Troll Warlord", "Phantom Assassin", "Slardar"]
    },
    {
        id: 13,
        name: "Chaos Knight",
        name_ru: "Chaos Knight",
        image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/chaos_knight.png",
        builds: {
            start: ["Tango", "Quelling Blade", "Gauntlets"],
            early: ["Power Treads", "Magic Wand", "Armlet of Mordiggian"],
            core: ["Echo Sabre", "Phylactery", "BKB"], // Phylactery собирается в Harpoon
            late: ["Harpoon", "Heart of Tarrasque", "Assault Cuirass", "Bloodthorn"]
        },
        counters: ["Timbersaw", "Sand King", "Phoenix", "Sven", "Underlord"]
    },
    {
        id: 14,
        name: "Viper",
        name_ru: "Viper",
        image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/viper.png",
        builds: {
            start: ["Tango", "Iron Branch", "Circlet"],
            early: ["Power Treads", "Dragon Lance"],
            core: ["Mage Slayer", "Manta Style", "Hurricane Pike"],
            late: ["Butterfly", "Bloodthorn", "Scythe of Vyse"]
        },
        counters: ["Lifestealer", "Chaos Knight", "Legion Commander", "Windranger"]
    },
    {
        id: 15,
        name: "Luna",
        name_ru: "Luna",
        image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/luna.png",
        builds: {
            start: ["Tango", "Slippers of Agility", "Iron Branch"],
            early: ["Power Treads", "Mask of Madness", "Dragon Lance"],
            core: ["Manta Style", "BKB", "Khanda"],
            late: ["Butterfly", "Satanic", "Refresher Orb", "Divine Rapier"]
        },
        counters: ["Bristleback", "Tinker", "Meepo", "Slark", "Spectre"]
    },
    {
        id: 16,
        name: "Shadow Shaman",
        name_ru: "Shadow Shaman",
        image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/shadow_shaman.png",
        builds: {
            start: ["Tango", "Blood Grenade", "Enchanted Mango"],
            early: ["Arcane Boots", "Aether Lens"],
            core: ["Blink Dagger", "Aghanim's Shard", "Octarine Core"],
            late: ["Refresher Orb", "Aghanim's Scepter", "Wind Waker"]
        },
        counters: ["Rubick", "Silencer", "Night Stalker", "Visage", "Primal Beast"]
    },
    {
        id: 17,
        name: "Storm Spirit",
        name_ru: "Storm Spirit",
        image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/storm_spirit.png",
        builds: {
            start: ["Tango", "Null Talisman", "Bottle"],
            early: ["Power Treads", "Witch Blade", "Kaya"],
            core: ["Parasma", "BKB", "Aghanim's Scepter"],
            late: ["Bloodstone", "Scythe of Vyse", "Shiva's Guard"]
        },
        counters: ["Anti-Mage", "Silencer", "Doom", "Night Stalker", "Riki"]
    },
    {
        id: 18,
        name: "Lifestealer",
        name_ru: "Lifestealer",
        image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/life_stealer.png",
        builds: {
            start: ["Tango", "Quelling Blade", "Gauntlets"],
            early: ["Phase Boots", "Orb of Corrosion", "Armlet of Mordiggian"],
            core: ["Radiance", "Sange and Yasha", "Nullifier"],
            late: ["Abyssal Blade", "Eye of Skadi", "Daedalus"]
        },
        counters: ["Razor", "Slardar", "Ursa", "Weaver", "Windranger"]
    },
    {
        id: 19,
        name: "Bloodseeker",
        name_ru: "Bloodseeker",
        image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/bloodseeker.png",
        builds: {
            start: ["Tango", "Quelling Blade", "Slippers of Agility"],
            early: ["Phase Boots", "Maelstrom", "Blade Mail"],
            core: ["BKB", "Mjollnir", "Aghanim's Scepter"],
            late: ["Abyssal Blade", "Butterfly", "Nullifier"]
        },
        counters: ["Medusa", "Troll Warlord", "Omniknight", "Lifestealer", "Morphling"]
    },
    {
        id: 20,
        name: "Necrophos",
        name_ru: "Necrophos",
        image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/necrolyte.png",
        builds: {
            start: ["Tango", "Circlet", "Faerie Fire"],
            early: ["Power Treads", "Magic Wand", "Radiance"],
            core: ["Eternal Shroud", "Lotus Orb", "Aghanim's Shard"],
            late: ["Heart of Tarrasque", "Scythe of Vyse", "Wind Waker"]
        },
        counters: ["Ancient Apparition", "Muerta", "Viper", "Leshrac", "Nullifier heroes"]
    },
    {
        id: 21,
        name: "Tidehunter",
        name_ru: "Tidehunter",
        image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/tidehunter.png",
        builds: {
            start: ["Tango", "Gauntlets", "Iron Branch"],
            early: ["Arcane Boots", "Vanguard", "Blink Dagger"],
            core: ["Shiva's Guard", "Pipe of Insight", "Aghanim's Scepter"],
            late: ["Refresher Orb", "Overwhelming Blink", "Octarine Core"]
        },
        counters: ["Slark", "Ursa", "Monkey King", "Timbersaw", "Lifestealer"]
    },
    {
        id: 22,
        name: "Phantom Assassin",
        name_ru: "Phantom Assassin",
        image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/phantom_assassin.png",
        builds: {
            start: ["Tango", "Quelling Blade", "Circlet"],
            early: ["Power Treads", "Battle Fury"],
            core: ["Desolator", "BKB", "Skull Basher"],
            late: ["Nullifier", "Satanic", "Divine Rapier", "Aghanim's Scepter"]
        },
        counters: ["Axe", "Morphling", "Troll Warlord", "Spectre", "Razor"]
    },
    {
        id: 23,
        name: "Spectre",
        name_ru: "Spectre",
        image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/spectre.png",
        builds: {
            start: ["Tango", "Quelling Blade", "Iron Branch"],
            early: ["Power Treads", "Blade Mail", "Radiance"], // Radiance снова в мете
            core: ["Manta Style", "Orchid Malevolence", "Aghanim's Scepter"],
            late: ["Bloodthorn", "Heart of Tarrasque", "Abyssal Blade", "Nullifier"]
        },
        counters: ["Viper", "Necrophos", "Undying", "Lifestealer", "Pudge"]
    },
    {
        id: 24,
        name: "Bounty Hunter",
        name_ru: "Bounty Hunter",
        image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/bounty_hunter.png",
        builds: {
            start: ["Tango", "Orb of Venom", "Iron Branch"],
            early: ["Phase Boots", "Urn of Shadows", "Phylactery"],
            core: ["Aghanim's Scepter", "BKB", "Octarine Core"], // Магический билд через сюрикен сейчас популярен
            late: ["Scythe of Vyse", "Shiva's Guard", "Wind Waker"]
        },
        counters: ["Slardar", "Zeus", "Bloodseeker", "Abaddon"]
    },
    {
        id: 25,
        name: "Broodmother",
        name_ru: "Broodmother",
        image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/broodmother.png",
        builds: {
            start: ["Tango", "Quelling Blade", "Soul Ring"],
            early: ["Power Treads", "Orchid Malevolence"],
            core: ["BKB", "Nullifier", "Bloodthorn"],
            late: ["Butterfly", "Disperser", "Assault Cuirass"]
        },
        counters: ["Earthshaker", "Legion Commander", "Axe", "Sven", "Kunkka"]
    },
    {
        id: 26,
        name: "Slark",
        name_ru: "Slark",
        image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/slark.png",
        builds: {
            start: ["Tango", "Circlet", "Slippers of Agility"],
            early: ["Power Treads", "Diffusal Blade", "Mage Slayer"],
            core: ["Aghanim's Scepter", "BKB", "Disperser"],
            late: ["Eye of Skadi", "Butterfly", "Nullifier"]
        },
        counters: ["Bloodseeker", "Leshrac", "Disruptor", "Grimstroke", "Ancient Apparition"]
    },
    {
        id: 27,
        name: "Vengeful Spirit",
        name_ru: "Vengeful Spirit",
        image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/vengefulspirit.png",
        builds: {
            start: ["Tango", "Sentry Ward", "Blood Grenade"],
            early: ["Tranquil Boots", "Solar Crest", "Magic Wand"],
            core: ["Aghanim's Scepter", "Force Staff", "Pavise"],
            late: ["Octarine Core", "Assault Cuirass", "Wind Waker"]
        },
        counters: ["Phantom Lancer", "Naga Siren", "Meepo", "Tinker"]
    },
    {
        id: 28,
        name: "Ursa",
        name_ru: "Ursa",
        image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/ursa.png",
        builds: {
            start: ["Tango", "Quelling Blade", "Orb of Venom"],
            early: ["Phase Boots", "Battle Fury", "Blink Dagger"],
            core: ["BKB", "Skull Basher", "Diffusal Blade"],
            late: ["Abyssal Blade", "Disperser", "Satanic"]
        },
        counters: ["Venomancer", "Viper", "Razor", "Windranger", "Troll Warlord"]
    },
    {
        id: 29,
        name: "Ember Spirit",
        name_ru: "Ember Spirit",
        image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/ember_spirit.png",
        builds: {
            start: ["Tango", "Faerie Fire", "Quelling Blade"],
            early: ["Phase Boots", "Maelstrom", "Mage Slayer"],
            core: ["BKB", "Gleipnir", "Shiva's Guard"],
            late: ["Octarine Core", "Refresher Orb", "Wind Waker"]
        },
        counters: ["Huskar", "Ursa", "Monkey King", "Silencer", "Doom"]
    },
    {
        id: 30,
        name: "Phantom Lancer",
        name_ru: "Phantom Lancer",
        image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/phantom_lancer.png",
        builds: {
            start: ["Tango", "Quelling Blade", "Circlet"],
            early: ["Power Treads", "Diffusal Blade", "Aghanim's Scepter"], // Аганим обязателен сейчас
            core: ["Manta Style", "Heart of Tarrasque", "Disperser"],
            late: ["Butterfly", "Bloodthorn", "Eye of Skadi"]
        },
        counters: ["Leshrac", "Sven", "Axe", "Earthshaker", "Sand King"]
    },
    {
        id: 31,
        name: "Monkey King",
        name_ru: "Monkey King",
        image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/monkey_king.png",
        builds: {
            start: ["Tango", "Quelling Blade", "Orb of Corrosion"],
            early: ["Phase Boots", "Echo Sabre", "Maelstrom"],
            core: ["BKB", "Harpoon", "Gleipnir"],
            late: ["Eye of Skadi", "Nullifier", "Butterfly"]
        },
        counters: ["Batrider", "Viper", "Beastmaster", "Primal Beast", "Windranger"]
    },
    {
        id: 32,
        name: "Queen of Pain",
        name_ru: "Queen of Pain",
        image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/queenofpain.png",
        builds: {
            start: ["Tango", "Bottle", "Null Talisman"],
            early: ["Power Treads", "Witch Blade", "Kaya and Sange"],
            core: ["BKB", "Aghanim's Scepter", "Parasma"],
            late: ["Shiva's Guard", "Scythe of Vyse", "Bloodstone"]
        },
        counters: ["Puck", "Skywrath Mage", "Nyx Assassin", "Disruptor", "Riki"]
    },
    {
        id: 33,
        name: "Death Prophet",
        name_ru: "Death Prophet",
        image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/death_prophet.png",
        builds: {
            start: ["Tango", "Circlet", "Iron Branch"],
            early: ["Power Treads", "Discord (to Shiva)", "Eul's Scepter"],
            core: ["Shiva's Guard", "Eternal Shroud", "BKB"],
            late: ["Octarine Core", "Wind Waker", "Refresher Orb"]
        },
        counters: ["Ancient Apparition", "Ursa", "Sniper", "Lifestealer", "Juggernaut"]
    },
    {
        id: 34,
        name: "Templar Assassin",
        name_ru: "Templar Assassin",
        image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/templar_assassin.png",
        builds: {
            start: ["Tango", "Blight Stone", "Iron Branch"],
            early: ["Power Treads", "Dragon Lance", "Desolator"],
            core: ["Blink Dagger", "BKB", "Daedalus"],
            late: ["Nullifier", "Swift Blink", "Butterfly"]
        },
        counters: ["Venomancer", "Viper", "Batrider", "Huskar", "Jakiro"]
    },
    {
        id: 35,
        name: "Faceless Void",
        name_ru: "Faceless Void",
        image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/faceless_void.png",
        builds: {
            start: ["Tango", "Quelling Blade", "Wraith Band"],
            early: ["Power Treads", "Maelstrom", "Mask of Madness"],
            core: ["Mjollnir", "BKB", "Manta Style"],
            late: ["Butterfly", "Eye of Skadi", "Refresher Orb"]
        },
        counters: ["Wraith King", "Abaddon", "Vengeful Spirit", "Shadow Demon", "Oracle"]
    },
    {
        id: 36,
        name: "Dazzle",
        name_ru: "Dazzle",
        image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/dazzle.png",
        builds: {
            start: ["Tango", "Sage's Mask", "Blight Stone"],
            early: ["Arcane Boots", "Mekansm"],
            core: ["Holy Locket", "Aghanim's Shard", "Force Staff"],
            late: ["Guardian Greaves", "Octarine Core", "Wind Waker"]
        },
        counters: ["Axe", "Ancient Apparition", "Doom", "Silencer"]
    },
    {
        id: 37,
        name: "Tinker",
        name_ru: "Tinker",
        image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/tinker.png",
        builds: {
            start: ["Tango", "Bottle", "Null Talisman"],
            early: ["Blink Dagger", "Soul Ring"],
            core: ["Shiva's Guard", "Arcane Blink", "Aghanim's Scepter"],
            late: ["Wind Waker", "Scythe of Vyse", "Bloodstone"] // Hex больше не реармится, но все еще полезен
        },
        counters: ["Zeus", "Nyx Assassin", "Clockwerk", "Spectre", "Storm Spirit"]
    },
    {
        id: 38,
        name: "Mirana",
        name_ru: "Mirana",
        image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/mirana.png",
        builds: {
            start: ["Tango", "Circlet", "Iron Branch"],
            early: ["Power Treads", "Maelstrom", "Dragon Lance"],
            core: ["Gleipnir", "Manta Style", "BKB"],
            late: ["Butterfly", "Daedalus", "Eye of Skadi"]
        },
        counters: ["Puck", "Void Spirit", "Slark", "Abaddon"]
    },
    {
        id: 39,
        name: "Magnus",
        name_ru: "Magnus",
        image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/magnataur.png",
        builds: {
            start: ["Tango", "Quelling Blade", "Gauntlets"],
            early: ["Power Treads", "Blink Dagger", "Echo Sabre"],
            core: ["Harpoon", "BKB", "Aghanim's Shard"],
            late: ["Refresher Orb", "Assault Cuirass", "Satanic"]
        },
        counters: ["Rubick", "Tinker", "Huskar", "Ursa", "Monkey King"]
    },
    {
        id: 40,
        name: "Weaver",
        name_ru: "Weaver",
        image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/weaver.png",
        builds: {
            start: ["Tango", "Circlet", "Faerie Fire"],
            early: ["Power Treads", "Maelstrom", "Falcon Blade"],
            core: ["Gleipnir", "BKB", "Dragon Lance"],
            late: ["Daedalus", "Butterfly", "Satanic"]
        },
        counters: ["Faceless Void", "Bloodseeker", "Zeus", "Naga Siren", "Riki"]
    },
    {
        id: 41,
        name: "Chen",
        name_ru: "Chen",
        image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/chen.png",
        builds: {
            start: ["Tango", "Sentry Ward", "Blood Grenade"],
            early: ["Arcane Boots", "Mekansm"],
            core: ["Solar Crest", "Guardian Greaves", "Vladmir's Offering"],
            late: ["Aghanim's Scepter", "Pipe of Insight", "Drum of Endurance"]
        },
        counters: ["Sven", "Earthshaker", "Legion Commander", "Crystal Maiden"]
    },
    {
        id: 42,
        name: "Spirit Breaker",
        name_ru: "Spirit Breaker",
        image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/spirit_breaker.png",
        builds: {
            start: ["Tango", "Ogre Axe", "Gauntlets"],
            early: ["Phase Boots", "Urn of Shadows", "Shadow Blade"],
            core: ["BKB", "Octarine Core", "Aghanim's Scepter"],
            late: ["Wind Waker", "Assault Cuirass", "Refresher Orb"]
        },
        counters: ["Underlord", "Clockwerk", "Eul's Scepter heroes", "Disruptor"]
    },
    {
        id: 43,
        name: "Beastmaster",
        name_ru: "Beastmaster",
        image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/beastmaster.png",
        builds: {
            start: ["Tango", "Quelling Blade", "Circlet"],
            early: ["Phase Boots", "Helm of the Dominator"],
            core: ["Helm of the Overlord", "Blink Dagger", "BKB"],
            late: ["Aghanim's Scepter", "Refresher Orb", "Assault Cuirass"]
        },
        counters: ["Winter Wyvern", "Earthshaker", "Tidehunter", "Bristleback"]
    },
    {
        id: 44,
        name: "Winter Wyvern",
        name_ru: "Winter Wyvern",
        image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/winter_wyvern.png",
        builds: {
            start: ["Tango", "Sage's Mask", "Sentry Ward"],
            early: ["Arcane Boots", "Glimmer Cape"],
            core: ["Blink Dagger", "Holy Locket", "Aghanim's Shard"],
            late: ["Refresher Orb", "Octarine Core", "Wind Waker"]
        },
        counters: ["Silencer", "Skywrath Mage", "Pugna", "Timbersaw"]
    },
    {
        id: 45,
        name: "Treant Protector",
        name_ru: "Treant Protector",
        image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/treant.png",
        builds: {
            start: ["Orb of Venom", "Tango", "Blood Grenade"],
            early: ["Arcane Boots", "Meteor Hammer"],
            core: ["Blink Dagger", "Aghanim's Shard", "Manta Style"], // Манта для сброса пыли/сайленса при пуше линий
            late: ["Refresher Orb", "Octarine Core", "Overwhelming Blink"]
        },
        counters: ["Timbersaw", "Slardar", "Batrider", "Phoenix"]
    },

    {
        id: 47,
        name: "Troll Warlord",
        name_ru: "Troll Warlord",
        image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/troll_warlord.png",
        builds: {
            start: ["Tango", "Quelling Blade", "Circlet"],
            early: ["Phase Boots", "Battle Fury", "Yasha"],
            core: ["BKB", "Sange and Yasha", "Satanic"],
            late: ["Aghanim's Scepter", "Nullifier", "Swift Blink"]
        },
        counters: ["Axe", "Winter Wyvern", "Outworld Destroyer", "Razor", "Bane"]
    },
    {
        id: 48,
        name: "Earthshaker",
        name_ru: "Earthshaker",
        image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/earthshaker.png",
        builds: {
            start: ["Tango", "Clarity", "Enchanted Mango"],
            early: ["Tranquil Boots", "Soul Ring", "Blink Dagger"],
            core: ["Aghanim's Scepter", "BKB", "Octarine Core"],
            late: ["Refresher Orb", "Wind Waker", "Overwhelming Blink"]
        },
        counters: ["Clockwerk", "Venomancer", "Lifestealer", "Zeus", "Spectre"]
    },
    {
        id: 50,
        name: "Slardar",
        name_ru: "Slardar",
        image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/slardar.png",
        builds: {
            start: ["Tango", "Quelling Blade", "Gauntlets"],
            early: ["Power Treads", "Blink Dagger", "Echo Sabre"],
            core: ["BKB", "Harpoon", "Aghanim's Scepter"],
            late: ["Assault Cuirass", "Overwhelming Blink", "Moon Shard"]
        },
        counters: ["Troll Warlord", "Naga Siren", "Phantom Lancer", "Medusa", "Oracle"]
    },
    {
        id: 51,
        name: "Clinkz",
        name_ru: "Clinkz",
        image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/clinkz.png",
        builds: {
            start: ["Tango", "Blight Stone", "Iron Branch"],
            early: ["Power Treads", "Desolator", "Orchid Malevolence"],
            core: ["BKB", "Nullifier", "Daedalus"],
            late: ["Scythe of Vyse", "Bloodthorn", "Refresher Orb"]
        },
        counters: ["Slardar", "Bounty Hunter", "Bloodseeker", "Zeus", "Naga Siren"]
    },
    {
        id: 52,
        name: "Lina",
        name_ru: "Lina",
        image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/lina.png",
        builds: {
            start: ["Tango", "Faerie Fire", "Null Talisman"],
            early: ["Boots of Travel", "Kaya", "Aether Lens"],
            core: ["BKB", "Aghanim's Scepter", "Ethereal Blade"],
            late: ["Refresher Orb", "Parasma", "Satanic"] // Satanic берется в физ. билде, Parasma в маг.
        },
        counters: ["Anti-Mage", "Spectre", "Mars", "Nyx Assassin", "Spirit Breaker"]
    },
    {
        id: 53,
        name: "Leshrac",
        name_ru: "Leshrac",
        image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/leshrac.png",
        builds: {
            start: ["Tango", "Iron Branch", "Null Talisman"],
            early: ["Arcane Boots", "Eternal Shroud"],
            core: ["Bloodstone", "Kaya and Sange", "Shiva's Guard"],
            late: ["Wind Waker", "Aghanim's Scepter", "Scythe of Vyse"]
        },
        counters: ["Anti-Mage", "Pugna", "Lifestealer", "Huskar", "Nyx Assassin"]
    },
    {
        id: 54,
        name: "Warlock",
        name_ru: "Warlock",
        image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/warlock.png",
        builds: {
            start: ["Tango", "Sentry Ward", "Clarities"],
            early: ["Arcane Boots", "Hand of Midas"], // Midas популярен на Warlock для быстрого Aghs
            core: ["Aghanim's Shard", "Aghanim's Scepter", "Glimmer Cape"],
            late: ["Refresher Orb", "Octarine Core", "Guardian Greaves"]
        },
        counters: ["Weaver", "Clinkz", "Riki", "Lycan", "Beastmaster"]
    },
    {
        id: 55,
        name: "Puck",
        name_ru: "Puck",
        image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/puck.png",
        builds: {
            start: ["Tango", "Bottle", "Null Talisman"],
            early: ["Power Treads", "Witch Blade", "Blink Dagger"],
            core: ["Parasma", "Aghanim's Scepter", "Eul's Scepter"],
            late: ["Daedalus", "Octarine Core", "Wind Waker"]
        },
        counters: ["Templar Assassin", "Night Stalker", "Riki", "Disruptor", "Silencer"]
    },
    {
        id: 56,
        name: "Dragon Knight",
        name_ru: "Dragon Knight",
        image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/dragon_knight.png",
        builds: {
            start: ["Tango", "Quelling Blade", "Gauntlets"],
            early: ["Power Treads", "Mage Slayer", "Manta Style"],
            core: ["BKB", "Aghanim's Scepter", "Blink Dagger"],
            late: ["Assault Cuirass", "Bloodthorn", "Overwhelming Blink"]
        },
        counters: ["Timbersaw", "Necrophos", "Lifestealer", "Ursa", "Slark"]
    },
    {
        id: 57,
        name: "Lion",
        name_ru: "Lion",
        image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/lion.png",
        builds: {
            start: ["Tango", "Tranquil Boots", "Sentry Ward"],
            early: ["Blink Dagger", "Aghanim's Shard"],
            core: ["Aghanim's Scepter", "Glimmer Cape", "Aether Lens"],
            late: ["Ethereal Blade", "Wind Waker", "Octarine Core"]
        },
        counters: ["Slark", "Tidehunter", "Lifestealer", "Rubick", "Puck"]
    },
    {
        id: 58,
        name: "Witch Doctor",
        name_ru: "Witch Doctor",
        image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/witch_doctor.png",
        builds: {
            start: ["Tango", "Blood Grenade", "Sentry Ward"],
            early: ["Arcane Boots", "Glimmer Cape"],
            core: ["Aghanim's Shard", "Aghanim's Scepter", "BKB"],
            late: ["Holy Locket", "Aeon Disk", "Wind Waker"]
        },
        counters: ["Rubick", "Silencer", "Night Stalker", "Riki", "Juggernaut"]
    },
    {
        id: 59,
        name: "Skywrath Mage",
        name_ru: "Skywrath Mage",
        image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/skywrath_mage.png",
        builds: {
            start: ["Tango", "Null Talisman", "Clarities"],
            early: ["Arcane Boots", "Phylactery"], // Phylactery собирается в Khanda
            core: ["Khanda", "Aghanim's Scepter", "Ethereal Blade"],
            late: ["Scythe of Vyse", "BKB", "Wind Waker"]
        },
        counters: ["Anti-Mage", "Pugna", "Nyx Assassin", "Phantom Lancer", "Bristleback"]
    },
    {
        id: 60,
        name: "Tusk",
        name_ru: "Tusk",
        image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/tusk.png",
        builds: {
            start: ["Tango", "Orb of Venom", "Blood Grenade"],
            early: ["Phase Boots", "Blink Dagger", "Medallion of Courage"],
            core: ["Aghanim's Scepter", "Solar Crest", "BKB"],
            late: ["Octarine Core", "Assault Cuirass", "Wind Waker"]
        },
        counters: ["Phantom Lancer", "Meepo", "Naga Siren", "Underlord"]
    },
    {
        id: 61,
        name: "Undying",
        name_ru: "Undying",
        image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/undying.png",
        builds: {
            start: ["Tango", "Mango", "Blood Grenade"],
            early: ["Arcane Boots", "Mekansm"],
            core: ["Guardian Greaves", "Holy Locket", "Aghanim's Shard"],
            late: ["Aghanim's Scepter", "Pipe of Insight", "Shiva's Guard"]
        },
        counters: ["Sniper", "Luna", "Gyrocopter", "Medusa", "Ember Spirit"]
    },
    {
        id: 62,
        name: "Rubick",
        name_ru: "Rubick",
        image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/rubick.png",
        builds: {
            start: ["Tango", "Sentry Ward", "Iron Branch"],
            early: ["Arcane Boots", "Aether Lens"],
            core: ["Blink Dagger", "Aghanim's Shard", "Force Staff"],
            late: ["Aghanim's Scepter", "Octarine Core", "Wind Waker"]
        },
        counters: ["Riki", "Clinkz", "Slark", "Storm Spirit", "Bristleback"]
    },
    {
        id: 63,
        name: "Elder Titan",
        name_ru: "Elder Titan",
        image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/elder_titan.png",
        builds: {
            start: ["Tango", "Wind Lace", "Orb of Venom"],
            early: ["Phase Boots", "Echo Sabre"],
            core: ["BKB", "Aghanim's Scepter", "Harpoon"],
            late: ["Refresher Orb", "Daedalus", "Assault Cuirass"]
        },
        counters: ["Ursa", "Slark", "Juggernaut", "Lifestealer", "Brewmaster"]
    },
    {
        id: 64,
        name: "Silencer",
        name_ru: "Silencer",
        image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/silencer.png",
        builds: {
            start: ["Tango", "Null Talisman", "Iron Branch"],
            early: ["Power Treads", "Witch Blade", "Force Staff"],
            core: ["Parasma", "Hurricane Pike", "Aghanim's Scepter"],
            late: ["BKB", "Scythe of Vyse", "Refresher Orb"]
        },
        counters: ["Phantom Lancer", "Broodmother", "Lycan", "Naga Siren", "Legion Commander"]
    },
    {
        id: 65,
        name: "Shadow Demon",
        name_ru: "Shadow Demon",
        image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/shadow_demon.png",
        builds: {
            start: ["Tango", "Sentry Ward", "Blood Grenade"],
            early: ["Tranquil Boots", "Aether Lens"],
            core: ["Aghanim's Scepter", "Glimmer Cape", "Blink Dagger"],
            late: ["Octarine Core", "Wind Waker", "Force Staff"]
        },
        counters: ["Riki", "Weaver", "Queen of Pain", "Anti-Mage"]
    },
    {
        id: 66,
        name: "Visage",
        name_ru: "Visage",
        image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/visage.png",
        builds: {
            start: ["Tango", "Circlet", "Blight Stone"],
            early: ["Tranquil Boots", "Vladmir's Offering", "Phylactery"],
            core: ["Aghanim's Scepter", "Khanda", "Assault Cuirass"],
            late: ["Scythe of Vyse", "Bloodthorn", "BKB"]
        },
        counters: ["Crimson Guard buyers", "Bristleback", "Tidehunter", "Axe", "Mars"]
    },
    {
        id: 67,
        name: "Batrider",
        name_ru: "Batrider",
        image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/batrider.png",
        builds: {
            start: ["Tango", "Wind Lace", "Faerie Fire"],
            early: ["Boots of Travel", "Witch Blade", "Blink Dagger"],
            core: ["BKB", "Octarine Core", "Force Staff"],
            late: ["Refresher Orb", "Shiva's Guard", "Wind Waker"]
        },
        counters: ["Abaddon", "Oracle", "Vengeful Spirit", "Slark", "Weaver"]
    },
    {
        id: 68,
        name: "Huskar",
        name_ru: "Huskar",
        image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/huskar.png",
        builds: {
            start: ["Tango", "Gauntlets", "Faerie Fire"],
            early: ["Power Treads", "Armlet of Mordiggian"],
            core: ["Heaven's Halberd", "BKB", "Aghanim's Scepter"],
            late: ["Satanic", "Hurricane Pike", "Assault Cuirass"]
        },
        counters: ["Ancient Apparition", "Necrophos", "Axe", "Viper", "Lina"]
    },
    {
        id: 69,
        name: "Brewmaster",
        name_ru: "Brewmaster",
        image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/brewmaster.png",
        builds: {
            start: ["Tango", "Quelling Blade", "Circlet"],
            early: ["Phase Boots", "Hand of Midas", "Radiance"],
            core: ["BKB", "Aghanim's Scepter", "Shiva's Guard"],
            late: ["Refresher Orb", "Assault Cuirass", "Octarine Core"]
        },
        counters: ["Death Prophet", "Outworld Destroyer", "Shadow Demon", "Doom"]
    },
    {
        id: 70,
        name: "Alchemist",
        name_ru: "Alchemist",
        image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/alchemist.png",
        builds: {
            start: ["Tango", "Quelling Blade", "Gauntlets"],
            early: ["Phase Boots", "Radiance", "Blink Dagger"],
            core: ["BKB", "Assault Cuirass", "Sange and Yasha"],
            late: ["Swift Blink", "Nullifier", "Abyssal Blade"]
        },
        counters: ["Ancient Apparition", "Slardar", "Ursa", "Lifestealer", "Razor"]
    },
    {
        id: 71,
        name: "Shadow Fiend",
        name_ru: "Shadow Fiend",
        image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/nevermore.png",
        builds: {
            start: ["Tango", "Iron Branch", "Faerie Fire"],
            early: ["Power Treads", "Mask of Madness", "Dragon Lance"],
            core: ["BKB", "Manta Style", "Butterfly"],
            late: ["Satanic", "Daedalus", "Swift Blink"]
        },
        counters: ["Tinker", "Zeus", "Sniper", "Spirit Breaker", "Primal Beast"]
    },
    {
        id: 72,
        name: "Techies",
        name_ru: "Techies",
        image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/techies.png",
        builds: {
            start: ["Tango", "Circlet", "Iron Branch"],
            early: ["Power Treads", "Dragon Lance", "Maelstrom"],
            core: ["Gleipnir", "Parasma", "BKB"], // Techies теперь универсал, бьет с руки больно
            late: ["Daedalus", "Hurricane Pike", "Octarine Core"]
        },
        counters: ["Pugna", "Lifestealer", "Abaddon", "Anti-Mage", "Juggernaut"]
    },
    {
        id: 73,
        name: "Oracle",
        name_ru: "Oracle",
        image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/oracle.png",
        builds: {
            start: ["Tango", "Sentry Ward", "Clarities"],
            early: ["Arcane Boots", "Spirit Vessel"],
            core: ["Glimmer Cape", "Aghanim's Shard", "Force Staff"],
            late: ["Aghanim's Scepter", "Blink Dagger", "Guardian Greaves"]
        },
        counters: ["Slark", "Riki", "Axe", "Bristleback", "Spectre"]
    },
    {
        id: 74,
        name: "Pangolier",
        name_ru: "Pangolier",
        image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/pangolier.png",
        builds: {
            start: ["Tango", "Quelling Blade", "Circlet"],
            early: ["Arcane Boots", "Diffusal Blade", "Maelstrom"],
            core: ["Aghanim's Scepter", "Disperser", "BKB"],
            late: ["Abyssal Blade", "Blink Dagger", "Shiva's Guard"]
        },
        counters: ["Bloodseeker", "Grimstroke", "Viper", "Doom", "Puck"]
    },
    {
        id: 75,
        name: "Dark Willow",
        name_ru: "Dark Willow",
        image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/dark_willow.png",
        builds: {
            start: ["Tango", "Wind Lace", "Sentry Ward"],
            early: ["Tranquil Boots", "Eul's Scepter"],
            core: ["Blink Dagger", "Aghanim's Scepter", "Aghanim's Shard"],
            late: ["Moon Shard", "Octarine Core", "Wind Waker"]
        },
        counters: ["Bristleback", "Spectre", "Juggernaut", "Zeus"]
    },
    {
        id: 76,
        name: "Grimstroke",
        name_ru: "Grimstroke",
        image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/grimstroke.png",
        builds: {
            start: ["Tango", "Ring of Basilius", "Sentry Ward"],
            early: ["Arcane Boots", "Aether Lens"],
            core: ["Aghanim's Shard", "Aghanim's Scepter", "Glimmer Cape"],
            late: ["Ethereal Blade", "Scythe of Vyse", "Octarine Core"]
        },
        counters: ["Rubick", "Weaver", "Slark", "Lifestealer"]
    },
    {
        id: 77,
        name: "Void Spirit",
        name_ru: "Void Spirit",
        image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/void_spirit.png",
        builds: {
            start: ["Tango", "Bottle", "Null Talisman"],
            early: ["Power Treads", "Echo Sabre", "Maelstrom"],
            core: ["BKB", "Aghanim's Scepter", "Harpoon"],
            late: ["Daedalus", "Parasma", "Shiva's Guard"]
        },
        counters: ["Meepo", "Dragon Knight", "Huskar", "Techies"]
    },
    {
        id: 78,
        name: "Snapfire",
        name_ru: "Snapfire",
        image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/snapfire.png",
        builds: {
            start: ["Tango", "Blood Grenade", "Mango"],
            early: ["Arcane Boots", "Mekansm" ],
            core: ["Guardian Greaves", "Solar Crest", "Force Staff"], // Саппорт билд
            late: ["Aghanim's Scepter", "Blink Dagger", "Gleipnir"]
        },
        counters: ["Nyx Assassin", "Silencer", "Rubick", "Slark"]
    },
    {
        id: 79,
        name: "Mars",
        name_ru: "Mars",
        image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/mars.png",
        builds: {
            start: ["Tango", "Quelling Blade", "Gauntlets"],
            early: ["Phase Boots", "Soul Ring", "Blink Dagger"],
            core: ["BKB", "Desolator", "Harpoon"],
            late: ["Refresher Orb", "Satanic", "Assault Cuirass"]
        },
        counters: ["Viper", "Necrophos", "Lifestealer", "Timbesaw", "Underlord"]
    },
    {
        id: 80,
        name: "Dawnbreaker",
        name_ru: "Dawnbreaker",
        image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/dawnbreaker.png",
        builds: {
            start: ["Tango", "Quelling Blade", "Gauntlets"],
            early: ["Phase Boots", "Soul Ring", "Echo Sabre"],
            core: ["Desolator", "BKB", "Harpoon"],
            late: ["Aghanim's Scepter", "Assault Cuirass", "Overwhelming Blink"]
        },
        counters: ["Nyx Assassin", "Silencer", "Underlord", "Batrider"]
    },
    {
        id: 81,
        name: "Hoodwink",
        name_ru: "Hoodwink",
        image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/hoodwink.png",
        builds: {
            start: ["Tango", "Faerie Fire", "Iron Branch"],
            early: ["Arcane Boots", "Maelstrom", "Aether Lens"],
            core: ["Gleipnir", "Mage Slayer", "Parasma"], // Parasma отлично работает с Acorn Shot
            late: ["Daedalus", "Hurricane Pike", "Ethereal Blade"]
        },
        counters: ["Zeus", "Spectre", "Storm Spirit", "Nyx Assassin", "Bounty Hunter"]
    },
    {
        id: 82,
        name: "Muerta",
        name_ru: "Muerta",
        image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/muerta.png",
        builds: {
            start: ["Tango", "Circlet", "Iron Branch"],
            early: ["Power Treads", "Maelstrom", "Dragon Lance"],
            core: ["Mjollnir", "Hurricane Pike", "BKB"],
            late: ["Daedalus", "Silver Edge", "Refresher Orb"]
        },
        counters: ["Anti-Mage", "Huskar", "Lifestealer", "Omniknight", "Oracle"]
    },
    {
        id: 83,
        name: "Primal Beast",
        name_ru: "Primal Beast",
        image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/primal_beast.png",
        builds: {
            start: ["Tango", "Gauntlets", "Bracer"],
            early: ["Phase Boots", "Blade Mail", "Wind Lace"],
            core: ["BKB", "Eternal Shroud", "Aghanim's Scepter"], // Shroud - лучший предмет на танка сейчас
            late: ["Heart of Tarrasque", "Shiva's Guard", "Overwhelming Blink"]
        },
        counters: ["Lifestealer", "Faceless Void", "Death Prophet", "Necrophos"]
    },
    {
        id: 84,
        name: "Marci",
        name_ru: "Marci",
        image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/marci.png",
        builds: {
            start: ["Tango", "Quelling Blade", "Orb of Venom"],
            early: ["Phase Boots", "Armlet of Mordiggian"],
            core: ["BKB", "Skull Basher", "Daedalus"],
            late: ["Nullifier", "Satanic", "Swift Blink"]
        },
        counters: ["Viper", "Venomancer", "Bloodseeker", "Treant Protector"]
    },
    {
        id: 85,
        name: "Ringmaster",
        name_ru: "Ringmaster",
        image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/ringmaster.png",
        builds: {
            start: ["Tango", "Sentry Ward", "Blood Grenade"],
            early: ["Arcane Boots", "Aether Lens"],
            core: ["Glimmer Cape", "Force Staff", "Guardian Greaves"], // Полный саппорт-билд
            late: ["Blink Dagger", "Aeon Disk", "Wind Waker"]
        },
        counters: ["Rubick", "Silencer", "Storm Spirit", "Weaver"]
    },
    {
        id: 86,
        name: "Kez",
        name_ru: "Kez",
        image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/kez.png",
        builds: {
            start: ["Tango", "Quelling Blade", "Circlet"],
            early: ["Phase Boots", "Orb of Corrosion", "Echo Sabre"],
            core: ["Desolator", "BKB", "Skull Basher"],
            late: ["Abyssal Blade", "Butterfly", "Nullifier"]
        },
        counters: ["Axe", "Legion Commander", "Tiny", "Primal Beast"]
    },
    {
        id: 87,
        name: "Abaddon",
        name_ru: "Abaddon",
        image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/abaddon.png",
        builds: {
            start: ["Tango", "Circlet", "Quelling Blade"],
            early: ["Phase Boots", "Echo Sabre"],
            core: ["Harpoon", "Manta Style", "Aghanim's Scepter"],
            late: ["Assault Cuirass", "Nullifier", "Overwhelming Blink"]
        },
        counters: ["Ancient Apparition", "Shadow Demon", "Outworld Destroyer", "Brewmaster"]
    },
    {
        id: 88,
        name: "Arc Warden",
        name_ru: "Arc Warden",
        image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/arc_warden.png",
        builds: {
            start: ["Tango", "Circlet", "Slippers"],
            early: ["Boots of Travel", "Hand of Midas", "Maelstrom"],
            core: ["Gleipnir", "Manta Style", "Octarine Core"],
            late: ["Eye of Skadi", "Bloodthorn", "Wind Waker"]
        },
        counters: ["Lycan", "Broodmother", "Meepo", "Phantom Lancer", "Anti-Mage"]
    },
    {
        id: 89,
        name: "Bane",
        name_ru: "Bane",
        image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/bane.png",
        builds: {
            start: ["Tango", "Sentry Ward", "Mango"],
            early: ["Tranquil Boots", "Aether Lens"],
            core: ["Glimmer Cape", "Blink Dagger", "BKB"],
            late: ["Aghanim's Scepter", "Octarine Core", "Wind Waker"]
        },
        counters: ["Abaddon", "Vengeful Spirit", "Silencer", "Oracle", "Rubick"]
    },
    {
        id: 90,
        name: "Clockwerk",
        name_ru: "Clockwerk",
        image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/rattletrap.png",
        builds: {
            start: ["Tango", "Gauntlets", "Circlet"],
            early: ["Phase Boots", "Blade Mail", "Urn of Shadows"],
            core: ["Aghanim's Scepter", "Lotus Orb", "BKB"],
            late: ["Shiva's Guard", "Heart of Tarrasque", "Overwhelming Blink"]
        },
        counters: ["Lifestealer", "Juggernaut", "Omniknight", "Huskar"]
    },
    {
        id: 91,
        name: "Dark Seer",
        name_ru: "Dark Seer",
        image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/dark_seer.png",
        builds: {
            start: ["Tango", "Circlet", "Mango"],
            early: ["Arcane Boots", "Soul Ring", "Mekansm"],
            core: ["Guardian Greaves", "Blink Dagger", "Aghanim's Scepter"],
            late: ["Shiva's Guard", "Wind Waker", "Hex"]
        },
        counters: ["Oracle", "Disruptor", "Sven", "Anti-Mage", "Earthshaker"]
    },
    {
        id: 92,
        name: "Doom",
        name_ru: "Doom",
        image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/doom_bringer.png",
        builds: {
            start: ["Tango", "Ring of Protection", "Gauntlets"],
            early: ["Phase Boots", "Hand of Midas", "Blink Dagger"],
            core: ["BKB", "Octarine Core", "Shiva's Guard"],
            late: ["Refresher Orb", "Wind Waker", "Aghanim's Scepter"]
        },
        counters: ["Wraith King", "Lifestealer", "Morphling", "Alchemist"]
    },
    {
        id: 93,
        name: "Earth Spirit",
        name_ru: "Earth Spirit",
        image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/earth_spirit.png",
        builds: {
            start: ["Tango", "Ogre Axe", "Blood Grenade"],
            early: ["Tranquil Boots", "Urn of Shadows", "Blink Dagger"],
            core: ["Spirit Vessel", "BKB", "Aghanim's Scepter"],
            late: ["Octarine Core", "Shiva's Guard", "Wind Waker"]
        },
        counters: ["Bloodseeker", "Techies", "Disruptor", "Silencer"]
    },
    {
        id: 94,
        name: "Enchantress",
        name_ru: "Enchantress",
        image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/enchantress.png",
        builds: {
            start: ["Tango", "Circlet", "Faerie Fire"],
            early: ["Power Treads", "Dragon Lance"],
            core: ["Hurricane Pike", "Aghanim's Scepter", "BKB"],
            late: ["Moon Shard", "Bloodthorn", "Butterfly"]
        },
        counters: ["Juggernaut", "Lifestealer", "Windranger", "Tinker"]
    },
    {
        id: 95,
        name: "Gyrocopter",
        name_ru: "Gyrocopter",
        image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/gyrocopter.png",
        builds: {
            start: ["Tango", "Slippers of Agility", "Circlet"],
            early: ["Power Treads", "Falcon Blade", "Maelstrom"],
            core: ["Aghanim's Scepter", "BKB", "Satanic"], // Аганим + Сатаник = полное бессмертие
            late: ["Daedalus", "Butterfly", "Rapier"]
        },
        counters: ["Lifestealer", "Huskar", "Anti-Mage", "Timbersaw"]
    },
    {
        id: 96,
        name: "Io",
        name_ru: "Io",
        image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/wisp.png",
        builds: {
            start: ["Tango", "Faerie Fire", "Bottle"],
            early: ["Tranquil Boots", "Mekansm", "Soul Ring"],
            core: ["Holy Locket", "Glimmer Cape", "Guardian Greaves"],
            late: ["Heart of Tarrasque", "Satanic", "Wind Waker"] // Сатаник на Виспе только для лейт-кора
        },
        counters: ["Spirit Breaker", "Disruptor", "Sniper", "Ancient Apparition"]
    },
    {
        id: 97,
        name: "Jakiro",
        name_ru: "Jakiro",
        image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/jakiro.png",
        builds: {
            start: ["Tango", "Blood Grenade", "Sentry Ward"],
            early: ["Arcane Boots", "Eul's Scepter"],
            core: ["Aghanim's Scepter", "Force Staff", "Glimmer Cape"],
            late: ["Octarine Core", "Refresher Orb", "Wind Waker"]
        },
        counters: ["Rubick", "Oracle", "Lifestealer", "Juggernaut"]
    },
    {
        id: 98,
        name: "Keeper of the Light",
        name_ru: "Keeper of the Light",
        image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/keeper_of_the_light.png",
        builds: {
            start: ["Tango", "Wind Lace", "Sentry Ward"],
            early: ["Tranquil Boots", "Spirit Vessel"],
            core: ["Force Staff", "Glimmer Cape", "Solar Crest"],
            late: ["Scythe of Vyse", "Octarine Core", "Wind Waker"]
        },
        counters: ["Nyx Assassin", "Puck", "Storm Spirit", "Night Stalker"]
    },
    {
        id: 99,
        name: "Kunkka",
        name_ru: "Kunkka",
        image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/kunkka.png",
        builds: {
            start: ["Tango", "Quelling Blade", "Gauntlets"],
            early: ["Phase Boots", "Blade Mail", "Blink Dagger"],
            core: ["BKB", "Aghanim's Scepter", "Heart of Tarrasque"],
            late: ["Refresher Orb", "Assault Cuirass", "Daedalus"]
        },
        counters: ["Outworld Destroyer", "Lifestealer", "Juggernaut", "Sniper"]
    },
    {
        id: 100,
        name: "Lycan",
        name_ru: "Lycan",
        image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/lycan.png",
        builds: {
            start: ["Tango", "Quelling Blade", "Circlet"],
            early: ["Power Treads", "Helm of the Dominator"],
            core: ["Helm of the Overlord", "BKB", "Harpoon"],
            late: ["Assault Cuirass", "Nullifier", "Abyssal Blade"]
        },
        counters: ["Bristleback", "Axe", "Tidehunter", "Winter Wyvern"]
    },
    {
        id: 101,
        name: "Medusa",
        name_ru: "Medusa",
        image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/medusa.png",
        builds: {
            start: ["Tango", "Circlet", "Iron Branch"],
            early: ["Power Treads", "Dragon Lance", "Yasha"],
            core: ["Manta Style", "Eye of Skadi", "Butterfly"],
            late: ["Disperser", "Daedalus", "Swift Blink"]
        },
        counters: ["Anti-Mage", "Invoker", "Nyx Assassin", "Pangolier", "Slark"]
    },
    {
        id: 102,
        name: "Meepo",
        name_ru: "Meepo",
        image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/meepo.png",
        builds: {
            start: ["Tango", "Quelling Blade", "Slippers"],
            early: ["Power Treads", "Diffusal Blade", "Dragon Lance"],
            core: ["Aghanim's Scepter", "Disperser", "Blink Dagger"],
            late: ["Scythe of Vyse", "Swift Blink", "Eye of Skadi"]
        },
        counters: ["Winter Wyvern", "Earthshaker", "Elder Titan", "Sven"]
    },
    {
        id: 103,
        name: "Morphling",
        name_ru: "Morphling",
        image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/morphling.png",
        builds: {
            start: ["Tango", "Circlet", "Iron Branch"],
            early: ["Power Treads", "Morbid Mask", "Phylactery"],
            core: ["Khanda", "Manta Style", "Linken's Sphere"], // Khanda build сейчас топ-1
            late: ["Butterfly", "Eye of Skadi", "Satanic"]
        },
        counters: ["Anti-Mage", "Ancient Apparition", "Puck", "Nyx Assassin"]
    },
    {
        id: 104,
        name: "Naga Siren",
        name_ru: "Naga Siren",
        image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/naga_siren.png",
        builds: {
            start: ["Tango", "Quelling Blade", "Slippers"],
            early: ["Power Treads", "Orchid Malevolence", "Manta Style"],
            core: ["Heart of Tarrasque", "Butterfly", "Bloodthorn"],
            late: ["Eye of Skadi", "Disperser", "Nullifier"]
        },
        counters: ["Sand King", "Leshrac", "Dazzle", "Earthshaker"]
    },
    {
        id: 105,
        name: "Night Stalker",
        name_ru: "Night Stalker",
        image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/night_stalker.png",
        builds: {
            start: ["Tango", "Gauntlets", "Circlet"],
            early: ["Phase Boots", "Blink Dagger", "Echo Sabre"],
            core: ["BKB", "Harpoon", "Nullifier"], // Nullifier обязателен против саппортов
            late: ["Abyssal Blade", "Refresher Orb", "Assault Cuirass"]
        },
        counters: ["Terrorblade", "Naga Siren", "Chaos Knight", "Lycan"]
    },
    {
        id: 106,
        name: "Nyx Assassin",
        name_ru: "Nyx Assassin",
        image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/nyx_assassin.png",
        builds: {
            start: ["Tango", "Circlet", "Mango"],
            early: ["Arcane Boots", "Dagon"],
            core: ["Blink Dagger", "Ethereal Blade", "Aghanim's Shard"],
            late: ["Scythe of Vyse", "Octarine Core", "Wind Waker"]
        },
        counters: ["Juggernaut", "Lifestealer", "Visage", "Huskar"]
    },
    {
        id: 107,
        name: "Ogre Magi",
        name_ru: "Ogre Magi",
        image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/ogre_magi.png",
        builds: {
            start: ["Tango", "Orb of Venom", "Mango"],
            early: ["Arcane Boots", "Hand of Midas"],
            core: ["Aghanim's Scepter", "BKB", "Heart of Tarrasque"],
            late: ["Scythe of Vyse", "Octarine Core", "Dagon"]
        },
        counters: ["Oracle", "Lifestealer", "Phantom Lancer", "Chaos Knight"]
    },
    {
        id: 108,
        name: "Omniknight",
        name_ru: "Omniknight",
        image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/omniknight.png",
        builds: {
            start: ["Tango", "Quelling Blade", "Gauntlets"],
            early: ["Phase Boots", "Echo Sabre", "Harpoon"],
            core: ["BKB", "Phylactery", "Khanda"], // Керри/Оффлейн билд через Khanda
            late: ["Assault Cuirass", "Heart of Tarrasque", "Blink Dagger"]
        },
        counters: ["Invoker", "Shadow Demon", "Oracle", "Sven"]
    },
    {
        id: 109,
        name: "Outworld Destroyer",
        name_ru: "Outworld Destroyer",
        image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/obsidian_destroyer.png",
        builds: {
            start: ["Tango", "Null Talisman", "Crown"],
            early: ["Power Treads", "Meteor Hammer", "Witch Blade"],
            core: ["BKB", "Parasma", "Blink Dagger"],
            late: ["Scythe of Vyse", "Aghanim's Scepter", "Refresher Orb"]
        },
        counters: ["Pugna", "Sniper", "Rubick", "Nyx Assassin"]
    },
    {
        id: 110,
        name: "Phoenix",
        name_ru: "Phoenix",
        image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/phoenix.png",
        builds: {
            start: ["Tango", "Ring of Protection", "Gauntlets"],
            early: ["Tranquil Boots", "Veil of Discord"],
            core: ["Shiva's Guard", "Aghanim's Shard", "Refresher Orb"],
            late: ["Aghanim's Scepter", "Heart of Tarrasque", "Octarine Core"]
        },
        counters: ["Ursa", "Snapfire", "Juggernaut", "Lifestealer", "Troll Warlord"]
    },
    {
        id: 111,
        name: "Pugna",
        name_ru: "Pugna",
        image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/pugna.png",
        builds: {
            start: ["Tango", "Null Talisman", "Mango"],
            early: ["Arcane Boots", "Glimmer Cape"],
            core: ["Aghanim's Scepter", "Aether Lens", "Blink Dagger"],
            late: ["Octarine Core", "Scythe of Vyse", "Dagon"]
        },
        counters: ["Sniper", "Clockwerk", "Pudge", "Nyx Assassin"]
    },
    {
        id: 112,
        name: "Razor",
        name_ru: "Razor",
        image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/razor.png",
        builds: {
            start: ["Tango", "Circlet", "Iron Branch"],
            early: ["Phase Boots", "Falcon Blade", "BKB"],
            core: ["Sange and Yasha", "Aghanim's Scepter", "Refresher Orb"],
            late: ["Shiva's Guard", "Satanic", "Assault Cuirass"]
        },
        counters: ["Sniper", "Drow Ranger", "Weaver", "Faceless Void"]
    },
    {
        id: 113,
        name: "Sand King",
        name_ru: "Sand King",
        image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/sand_king.png",
        builds: {
            start: ["Tango", "Quelling Blade", "Gauntlets"],
            early: ["Phase Boots", "Blink Dagger", "Veil of Discord"],
            core: ["Bloodstone", "Aghanim's Scepter", "Shiva's Guard"], // Stinger (Aghs) очень силен
            late: ["Eternal Shroud", "Heart of Tarrasque", "Wind Waker"]
        },
        counters: ["Zeus", "Mars", "Juggernaut", "Lifestealer"]
    },
    {
        id: 114,
        name: "Timbersaw",
        name_ru: "Timbersaw",
        image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/shredder.png",
        builds: {
            start: ["Tango", "Quelling Blade", "Gauntlets"],
            early: ["Arcane Boots", "Soul Ring", "Hood of Defiance"],
            core: ["Kaya and Sange", "Lotus Orb", "Aghanim's Scepter"],
            late: ["Shiva's Guard", "Eternal Shroud", "Blink Dagger"]
        },
        counters: ["Ursa", "Outworld Destroyer", "Necrophos", "Doom"]
    },
    {
        id: 115,
        name: "Tiny",
        name_ru: "Tiny",
        image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/tiny.png",
        builds: {
            start: ["Tango", "Quelling Blade", "Gauntlets"],
            early: ["Power Treads", "Blink Dagger", "Echo Sabre"],
            core: ["Khanda", "BKB", "Aghanim's Shard"],
            late: ["Daedalus", "Satanic", "Swift Blink"]
        },
        counters: ["Lifestealer", "Necrophos", "Viper", "Bristleback"]
    },
    {
        id: 116,
        name: "Underlord",
        name_ru: "Underlord",
        image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/abyssal_underlord.png",
        builds: {
            start: ["Tango", "Quelling Blade", "Ring of Protection"],
            early: ["Arcane Boots", "Mekansm"],
            core: ["Crimson Guard", "Pipe of Insight", "Guardian Greaves"],
            late: ["Aghanim's Scepter", "Shiva's Guard", "Refresher Orb"]
        },
        counters: ["Ursa", "Monkey King", "Razor", "Rubick"]
    },
    {
        id: 117,
        name: "Venomancer",
        name_ru: "Venomancer",
        image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/venomancer.png",
        builds: {
            start: ["Tango", "Wind Lace", "Blood Grenade"],
            early: ["Arcane Boots", "Spirit Vessel"],
            core: ["Force Staff", "Aghanim's Scepter", "Glimmer Cape"],
            late: ["Shiva's Guard", "Octarine Core", "Wind Waker"]
        },
        counters: ["Legion Commander", "Oracle", "Abaddon", "Lifestealer"]
    },
    {
        id: 118,
        name: "Wraith King",
        name_ru: "Wraith King",
        image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/skeleton_king.png",
        builds: {
            start: ["Tango", "Quelling Blade", "Gauntlets"],
            early: ["Phase Boots", "Armlet of Mordiggian", "Blink Dagger"],
            core: ["Radiance", "BKB", "Desolator"],
            late: ["Assault Cuirass", "Abyssal Blade", "Nullifier"]
        },
        counters: ["Anti-Mage", "Invoker", "Phantom Lancer", "Lion"]
    },
    {
        id: 119,
        name: "Enigma",
        name_ru: "Enigma",
        image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/enigma.png",
        builds: {
            start: ["Tango", "Gauntlets", "Clarity"],
            early: ["Arcane Boots", "Blink Dagger"],
            core: ["BKB", "Linken's Sphere", "Refresher Orb"],
            late: ["Aghanim's Scepter", "Octarine Core", "Shiva's Guard"]
        },
        counters: ["Rubick", "Silencer", "Vengeful Spirit", "Sniper"]
    },
    {
        id: 120,
        name: "Terrorblade",
        name_ru: "Terrorblade",
        image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/terrorblade.png",
        builds: {
            start: ["Tango", "Slippers", "Circlet"],
            early: ["Power Treads", "Dragon Lance", "Yasha"],
            core: ["Manta Style", "Skadi", "Butterfly"],
            late: ["Satanic", "Swift Blink", "Daedalus"]
        },
        counters: ["Dark Seer", "Necrophos", "Zeus", "Tinker"]
    },
    {
        id: 121,
        name: "Nature's Prophet",
        name_ru: "Nature's Prophet",
        image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/furion.png",
        builds: {
            start: ["Tango", "Blight Stone", "Circlet"],
            early: ["Power Treads", "Witch Blade", "Orchid Malevolence"],
            core: ["BKB", "Gleipnir", "Parasma"],
            late: ["Assault Cuirass", "Daedalus", "Nullifier"]
        },
        counters: ["Spirit Breaker", "Storm Spirit", "Spectre", "Nyx Assassin"]
    },
    {
        id: 122,
        name: "Abaddon",
        name_ru: "Abaddon",
        image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/abaddon.png",
        builds: {
            start: ["Tango", "Quelling Blade", "Gauntlets"],
            early: ["Phase Boots", "Echo Sabre"],
            core: ["Harpoon", "Manta Style", "Aghanim's Scepter"],
            late: ["Assault Cuirass", "Nullifier", "Overwhelming Blink"]
        },
        counters: ["Ancient Apparition", "Shadow Demon", "Outworld Destroyer", "Brewmaster"]
    },
    {
        id: 123,
        name: "Arc Warden",
        name_ru: "Arc Warden",
        image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/arc_warden.png",
        builds: {
            start: ["Tango", "Circlet", "Slippers"],
            early: ["Boots of Travel", "Hand of Midas", "Maelstrom"],
            core: ["Gleipnir", "Manta Style", "Octarine Core"],
            late: ["Eye of Skadi", "Bloodthorn", "Wind Waker"]
        },
        counters: ["Lycan", "Broodmother", "Meepo", "Phantom Lancer", "Anti-Mage"]
    },
    {
        id: 124,
        name: "Bane",
        name_ru: "Bane",
        image: "https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/bane.png",
        builds: {
            start: ["Tango", "Sentry Ward", "Mango"],
            early: ["Tranquil Boots", "Aether Lens"],
            core: ["Glimmer Cape", "Blink Dagger", "BKB"],
            late: ["Aghanim's Scepter", "Octarine Core", "Wind Waker"]
        },
        counters: ["Abaddon", "Vengeful Spirit", "Silencer", "Oracle", "Rubick"]
    }

];

// Добавление заглушек для остальных героев (для полноты)
for (let i = HEROES_DATA.length + 1; i <= 122; i++) {
    const defaultName = `Hero ${i}`;
    const defaultImage = `https://placehold.co/64x64/1e293b/94a3b8?text=${i}`;

    // Временно, чтобы не ломать логику, если данные неполные
    if (i > HEROES_DATA.length) {
        HEROES_DATA.push({
            id: i,
            name: defaultName,
            name_ru: defaultName,
            image: defaultImage,
            builds: {
                start: ["Tango", "Clarity"],
                early: ["Boots", "Magic Wand"],
                core: ["Item A", "Item B"],
                late: ["Item C", "Item D"]
            },
            counters: ["Axe", "Doom", "Nyx Assassin", "Viper"]
        });
    }
}