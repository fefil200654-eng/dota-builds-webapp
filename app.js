console.log('App init...');

class DotaBuildsApp {
    constructor() {
        this.heroes = [];
        this.init();
    }

    async init() {
        this.tg = window.Telegram?.WebApp;
        if (this.tg) {
            this.tg.expand();
            this.tg.setHeaderColor('#0f1115');
            this.tg.setBackgroundColor('#0f1115');
        }

        // Проверка загрузки данных
        if (typeof HEROES_DATA === 'undefined') {
            console.error('HEROES_DATA not found!');
            alert('Ошибка: Файл с героями не подключен или содержит ошибку.');
            return;
        }

        await this.loadHeroes();
        this.setupSearch();
        this.setupNavigation();
        this.renderHeroes();

        console.log('App ready');
    }

    // --- 1. БАЗА СЛЕНГА (SEARCH ALIASES) ---
    getHeroAliases(heroName) {
        const aliasMap = {
            "Abaddon": "абаддон абадон абба",
            "Alchemist": "алхимик алхим",
            "Ancient Apparition": "aa аа аппарат",
            "Anti-Mage": "am ам магина крип антимаг",
            "Arc Warden": "арк варден зет zet",
            "Axe": "акс акс",
            "Bane": "бейн",
            "Batrider": "бетрайдер бэт мышь",
            "Beastmaster": "бистмастер бист кабан",
            "Bloodseeker": "бс bs сикер блудсикер",
            "Bounty Hunter": "bh бх баунти гондар",
            "Brewmaster": "брюмастер пивовар панда",
            "Bristleback": "бб bb брист бристл еж ёж",
            "Broodmother": "бруда паучиха брудка",
            "Centaur Warrunner": "кент кентавр",
            "Chaos Knight": "ck цк чаос нессаж конь",
            "Chen": "чен чен",
            "Clinkz": "клинкз боник скелет",
            "Clockwerk": "клок клокверк консерва",
            "Crystal Maiden": "cm цм цмка кристалка рилай",
            "Dark Seer": "дс ds дарк сир ион",
            "Dark Willow": "фея виллоу дв dw",
            "Dawnbreaker": "вальора дб db бабка",
            "Dazzle": "дазл даззл крест",
            "Death Prophet": "дп dp банша кроба",
            "Disruptor": "дизраптор тралл раптор",
            "Doom": "дум люцифер",
            "Dragon Knight": "dk дк дракон давион",
            "Drow Ranger": "dr др дроу тракса",
            "Earth Spirit": "емеля земеля ес es",
            "Earthshaker": "шейкер ес es фисура",
            "Elder Titan": "ет et титан",
            "Ember Spirit": "эмбер спирит ксин",
            "Enchantress": "энча коза",
            "Enigma": "энигма",
            "Faceless Void": "войд воид купол фв fv",
            "Grimstroke": "грим кисточка",
            "Gyrocopter": "гиро вертолет гирокоптер",
            "Hoodwink": "белка худвинк",
            "Huskar": "хускар хуск",
            "Invoker": "инвокер вокер каэль пианист",
            "Io": "висп шарик",
            "Jakiro": "джакиро тхд thd дракон",
            "Juggernaut": "джагер джаггернаут юрнеро крутилка",
            "Keeper of the Light": "kotl котл дед гендальф",
            "Kunkka": "кунка адмирал корабль",
            "Legion Commander": "lc лк легионка дуэль",
            "Leshrac": "лешрак лось дископони",
            "Lich": "лич чайник",
            "Lifestealer": "ls лс гуля найкс лайфстилер",
            "Lina": "лина",
            "Lion": "лион палец",
            "Lone Druid": "лд ld друид медведь",
            "Luna": "луна",
            "Lycan": "ликан волк",
            "Magnus": "магнус автобус рп",
            "Marci": "марси аниме",
            "Mars": "марс бог",
            "Medusa": "медуза дуза",
            "Meepo": "мипо геомансер",
            "Mirana": "potm потма мирана стрела",
            "Monkey King": "мк mk макака обезьяна вуконг",
            "Morphling": "морф вода",
            "Naga Siren": "нага сирена",
            "Nature's Prophet": "np нп фурион фура профет",
            "Necrophos": "некр некрофос дед",
            "Night Stalker": "ns нс баланар сталкер ночь",
            "Nyx Assassin": "никс жук",
            "Ogre Magi": "огр огр магом",
            "Omniknight": "омник омникнайт паладин",
            "Oracle": "оракл",
            "Outworld Destroyer": "od од дестр",
            "Pangolier": "панго пангольер",
            "Phantom Assassin": "pa па фантомка мортред морта",
            "Phantom Lancer": "pl пл лансер иллюзионист фантом",
            "Phoenix": "феникс птица",
            "Primal Beast": "праймал динозавр пб pb",
            "Puck": "пак",
            "Pudge": "пудж падж мясо денди",
            "Pugna": "пугна",
            "Queen of Pain": "qop квопа акаша",
            "Razor": "разор",
            "Riki": "рики крыса",
            "Rubick": "рубик",
            "Sand King": "sk ск скорп сэнд кинг",
            "Shadow Demon": "шд sd демон",
            "Shadow Fiend": "sf сф невермор койл",
            "Shadow Shaman": "сс ss шаман раста",
            "Silencer": "сайленсер сало",
            "Skywrath Mage": "скай скаймаг петух",
            "Slardar": "селедка слардар",
            "Slark": "сларк жаба",
            "Snapfire": "бабка снепфайр",
            "Sniper": "снайпер дед",
            "Spectre": "спектра спектр",
            "Spirit Breaker": "sb сб бара баратрум корова",
            "Storm Spirit": "шторм шторм спирит панда",
            "Sven": "свен",
            "Techies": "течис минер",
            "Templar Assassin": "ta та темпларка ланая",
            "Terrorblade": "тб tb террор иллидан",
            "Tidehunter": "th тайд арбуз левиафан",
            "Timbersaw": "тимбер пила",
            "Tinker": "тинкер",
            "Tiny": "тини камень",
            "Treant Protector": "трент дерево дерево",
            "Troll Warlord": "тролль",
            "Tusk": "туск морж",
            "Underlord": "питлорд андерлорд такси",
            "Undying": "зомби андаинг бомж",
            "Ursa": "урса медведь",
            "Vengeful Spirit": "венга вс vs",
            "Venomancer": "веник веномансер банан",
            "Viper": "вайпер",
            "Visage": "визаж гаргульи птицы",
            "Void Spirit": "войд спирит вс vs инесса",
            "Warlock": "варлок голем",
            "Weaver": "вивер жук",
            "Windranger": "wr вр виндра лиралей",
            "Winter Wyvern": "вв ww виверна",
            "Witch Doctor": "wd вд доктор вич доктор",
            "Wraith King": "wk вк папич леорик кинг",
            "Zeus": "зевс марио зус"
        };
        return aliasMap[heroName] || "";
    }

    // --- 2. ЗАГРУЗКА ГЕРОЕВ ---
    async loadHeroes() {
        if (typeof HEROES_DATA !== 'undefined') {
            this.heroes = HEROES_DATA.map(hero => {
                const aliases = this.getHeroAliases(hero.name);
                // Формируем строку поиска: Имя + Ру Имя + Клички
                hero.searchKey = `${hero.name} ${hero.name_ru || ''} ${aliases}`.toLowerCase();
                return hero;
            });
        }
    }

    // --- 3. ОТРИСОВКА (RENDER) ---
    renderHeroes(filter = '') {
        const heroesGrid = document.getElementById('heroesGrid');
        if (!heroesGrid) return;

        heroesGrid.innerHTML = '';
        const lowerCaseFilter = filter.toLowerCase().trim();

        const filteredHeroes = this.heroes.filter(hero =>
            hero.searchKey.includes(lowerCaseFilter)
        );

        if (filteredHeroes.length === 0 && lowerCaseFilter === '') {
           // Если героев нет, но фильтр пустой - значит ошибка данных
           console.warn('No heroes to render, check HEROES_DATA');
        }

        filteredHeroes.forEach(hero => {
            const card = document.createElement('div');
            card.className = 'hero-card';

            card.innerHTML = `
                <div class="hero-image-wrap">
                    <img src="${hero.image}" loading="lazy" class="hero-image skeleton" onload="this.classList.remove('skeleton')">
                </div>
                <div class="hero-info">
                    <div class="hero-name">${hero.name_ru || hero.name}</div>
                </div>
            `;

            card.addEventListener('click', () => {
                if(this.tg && this.tg.HapticFeedback) {
                    this.tg.HapticFeedback.impactOccurred('medium');
                }
                this.showBuild(hero.id);
            });
            heroesGrid.appendChild(card);
        });
    }

    // --- 4. КАРТИНКИ ПРЕДМЕТОВ (ПОЛНЫЙ СПИСОК) ---
getCorrectItemImage(itemName) {
    const cleanItemName = itemName.trim();

    // 1. Полный список соответствий (Имя в гайде -> Имя файла у Valve)
    const mapping = {
        // === ИСПРАВЛЕНИЯ ПО ВАШЕМУ СКРИНШОТУ ===
        "Mantle of Intelligence": "mantle", // Был сломан, теперь починится
        "Mantle": "mantle",
        "Parasma": "parasma",               // Был сломан, теперь починится

        // === НОВЫЕ ПРЕДМЕТЫ (dota_react) ===
        "Khanda": "khanda",
        "Harpoon": "harpoon",
        "Phylactery": "phylactery",
        "Disperser": "disperser",
        "Revenant's Brooch": "revenants_brooch",
        "Boots of Bearing": "boots_of_bearing",
        "Pavise": "pavise",
        "Diadem": "diadem",
        "Cornucopia": "cornucopia",
        "Blood Grenade": "blood_grenade",
        "Samurai Tabi": "samurai_tabi",
        "Hermes Sandals": "hermes_sandals",
        "Witches Switch": "witches_switch",
        "Doubloon": "doubloon",
        "Safety Bubble": "safety_bubble",
        "Royal Jelly": "royal_jelly",
        "Light Collector": "light_collector",
        "Whisper of the Dread": "whisper_of_the_dread",
        "Nemesis Curse": "nemesis_curse",
        "Aviana's Feather": "avianas_feather",
        "Rattlecage": "rattlecage",

        // === СТАРЫЕ АТРИБУТЫ (Часто имеют странные имена файлов) ===
        "Gauntlets of Strength": "gauntlets",
        "Gauntlets": "gauntlets",
        "Slippers of Agility": "slippers",
        "Slippers": "slippers",
        "Circlet": "circlet",
        "Iron Branch": "branches",
        "Branches": "branches",
        "Belt of Strength": "belt_of_strength",
        "Band of Elvenskin": "boots_of_elves", // ОЧЕНЬ ВАЖНО: Valve назвали это boots_of_elves
        "Robe of the Magi": "robe",            // Valve назвали это просто robe
        "Ogre Axe": "ogre_axe",
        "Blade of Alacrity": "blade_of_alacrity",
        "Staff of Wizardry": "staff_of_wizardry",

        // === ОСТАЛЬНЫЕ ПРЕДМЕТЫ ===
        "Tango": "tango", "Clarity": "clarity", "Faerie Fire": "faerie_fire", "Smoke of Deceit": "smoke_of_deceit",
        "Observer Ward": "ward_observer", "Sentry Ward": "ward_sentry", "Enchanted Mango": "enchanted_mango",
        "Mango": "enchanted_mango", "Healing Salve": "flask", "Salve": "flask", "Bottle": "bottle",
        "Aghanim's Shard": "aghanims_shard",
        "Dust of Appearance": "dust", "Dust": "dust", "Gem of True Sight": "gem", "Gem": "gem",
        "Cheese": "cheese", "Refresher Shard": "refresher_shard", "Aegis": "aegis",
        "Quelling Blade": "quelling_blade", "Ring of Protection": "ring_of_protection", "Stout Shield": "stout_shield",
        "Orb of Venom": "orb_of_venom", "Orb of Corrosion": "orb_of_corrosion", "Blight Stone": "blight_stone",
        "Blades of Attack": "blades_of_attack", "Chainmail": "chainmail", "Helm of Iron Will": "helm_of_iron_will",
        "Javelin": "javelin", "Mithril Hammer": "mithril_hammer", "Wind Lace": "wind_lace",
        "Crown": "crown", "Fluffy Hat": "fluffy_hat", "Voodoo Mask": "voodoo_mask", "Shadow Amulet": "shadow_amulet",
        "Ghost Scepter": "ghost", "Boots of Speed": "boots", "Boots": "boots", "Power Treads": "power_treads",
        "Phase Boots": "phase_boots", "Arcane Boots": "arcane_boots", "Tranquil Boots": "tranquil_boots",
        "Travel Boots": "travel_boots", "Boots of Travel": "travel_boots", "Guardian Greaves": "guardian_greaves",
        "Magic Wand": "magic_wand", "Wand": "magic_wand", "Magic Stick": "magic_stick", "Stick": "magic_stick",
        "Null Talisman": "null_talisman", "Wraith Band": "wraith_band", "Bracer": "bracer",
        "Soul Ring": "soul_ring", "Hand of Midas": "hand_of_midas", "Midas": "hand_of_midas",
        "Falcon Blade": "falcon_blade", "Urn of Shadows": "urn_of_shadows", "Spirit Vessel": "spirit_vessel",
        "Medallion of Courage": "medallion_of_courage", "Solar Crest": "solar_crest",
        "Veil of Discord": "veil_of_discord", "Discord": "veil_of_discord", "Drum of Endurance": "ancient_janggo",
        "Vladimir's Offering": "vladmir", "Vlads": "vladmir", "Mekansm": "mekansm", "Holy Locket": "holy_locket",
        "Armlet": "armlet", "Armlet of Mordiggian": "armlet", "Mask of Madness": "mask_of_madness",
        "Shadow Blade": "invis_sword", "Silver Edge": "silver_edge", "Echo Sabre": "echo_sabre",
        "Battle Fury": "bfury", "Ethereal Blade": "ethereal_blade", "Radiance": "radiance",
        "Monkey King Bar": "monkey_king_bar", "MkB": "monkey_king_bar", "Daedalus": "greater_crit",
        "Crystalys": "lesser_crit", "Butterfly": "butterfly", "Divine Rapier": "rapier", "Rapier": "rapier",
        "Desolator": "desolator", "Nullifier": "nullifier", "Meteor Hammer": "meteor_hammer",
        "Witch Blade": "witch_blade", "Mage Slayer": "mage_slayer", "Diffusal Blade": "diffusal_blade",
        "Glimmer Cape": "glimmer_cape", "Force Staff": "force_staff", "Hurricane Pike": "hurricane_pike",
        "Dragon Lance": "dragon_lance", "Aether Lens": "aether_lens", "Eul's Scepter": "cyclone",
        "Wind Waker": "wind_waker", "Rod of Atos": "rod_of_atos", "Gleipnir": "gungir",
        "Orchid Malevolence": "orchid", "Bloodthorn": "bloodthorn", "Scythe of Vyse": "sheepstick",
        "Hex": "sheepstick", "Dagon": "dagon", "Refresher Orb": "refresher", "Octarine Core": "octarine_core",
        "Aghanim's Scepter": "ultimate_scepter", "Scepter": "ultimate_scepter", "Black King Bar": "black_king_bar",
        "BKB": "black_king_bar", "Linken's Sphere": "sphere", "Lotus Orb": "lotus_orb", "Aeon Disk": "aeon_disk",
        "Blade Mail": "blade_mail", "Vanguard": "vanguard", "Crimson Guard": "crimson_guard",
        "Hood of Defiance": "hood_of_defiance", "Pipe of Insight": "pipe", "Eternal Shroud": "eternal_shroud",
        "Assault Cuirass": "assault", "Shiva's Guard": "shivas_guard", "Heart of Tarrasque": "heart",
        "Heart": "heart", "Bloodstone": "bloodstone", "Heaven's Halberd": "heavens_halberd",
        "Kaya": "kaya", "Yasha": "yasha", "Sange": "sange", "Sange and Yasha": "sange_and_yasha",
        "Yasha and Kaya": "yasha_and_kaya", "Kaya and Sange": "kaya_and_sange",
        "Blink Dagger": "blink", "Overwhelming Blink": "overwhelming_blink", "Swift Blink": "swift_blink",
        "Arcane Blink": "arcane_blink", "Skull Basher": "basher", "Abyssal Blade": "abyssal_blade",
        "Manta Style": "manta", "Eye of Skadi": "skadi", "Satanic": "satanic",
        "Helm of the Dominator": "helm_of_the_dominator", "Helm of the Overlord": "helm_of_the_overlord"
    };

    // 2. Получаем "чистое" имя файла
    let fileName = mapping[cleanItemName] || cleanItemName.toLowerCase().replace(/ /g, '_').replace(/-/g, '_').replace(/'/g, '');

    // 3. Список предметов, которые лежат ТОЛЬКО в новой папке (dota_react)
    // ОБЯЗАТЕЛЬНО проверьте, что Parasma и Khanda здесь есть
    const newItems = [
        "khanda", "parasma", "harpoon", "phylactery", "disperser",
        "revenants_brooch", "boots_of_bearing", "pavise", "diadem",
        "cornucopia", "blood_grenade", "doubloon", "safety_bubble",
        "royal_jelly", "light_collector", "whisper_of_the_dread",
        "samurai_tabi", "hermes_sandals", "witches_switch",
        "nemesis_curse", "avianas_feather", "rattlecage"
    ];

    // 4. Логика выбора папки
    if (newItems.includes(fileName)) {
        // НОВАЯ папка (dota_react/items/имя.png)
        return `https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/${fileName}.png`;
    } else {
        // СТАРАЯ папка (items/имя_lg.png)
        return `https://cdn.cloudflare.steamstatic.com/apps/dota2/images/items/${fileName}_lg.png`;
    }
}

    // --- 5. КАРТИНКИ ГЕРОЕВ (ДЛЯ COUNTER PICKS) ---
    getCorrectHeroImage(heroName) {
        const mapping = {
            "Queen of Pain": "queenofpain", "Anti-Mage": "antimage", "Doom": "doom_bringer",
            "Windranger": "windrunner", "Zeus": "zuus", "Necrophos": "necrolyte",
            "Wraith King": "skeleton_king", "Nature's Prophet": "furion", "Clockwerk": "rattletrap",
            "Underlord": "abyssal_underlord", "Lifestealer": "life_stealer", "Centaur Warrunner": "centaur",
            "Magnus": "magnataur", "Treant Protector": "treant", "Io": "wisp",
            "Vengeful Spirit": "vengefulspirit", "Outworld Destroyer": "obsidian_destroyer",
            "Timbersaw": "shredder", "Shadow Fiend": "nevermore", "Spirit Breaker": "spirit_breaker"
        };
        let fileName = mapping[heroName] || heroName.toLowerCase().replace(/ /g, '_').replace(/-/g, '');
        return `https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/${fileName}.png`;
    }

    // --- 6. СОЗДАНИЕ СЕКЦИЙ БИЛДА ---
    createBuildSection(title, items, className = '') {
        let itemsHtml = items.map(item => {
            const isItemString = typeof item === 'string';
            const name = isItemString ? item : item.name;
            const image = isItemString ? this.getCorrectItemImage(name) : item.image;

            return `
                <div class="item-box">
                    <div class="item-img-wrap">
                        <img src="${image}" alt="${name}" loading="lazy" onerror="this.style.opacity='0.3'">
                    </div>
                    <div class="item-label">${name}</div>
                </div>
            `;
        }).join('');

        return `
            <div class="section-block ${className}">
                <div class="section-title">${title}</div>
                <div class="items-grid">${itemsHtml}</div>
            </div>
        `;
    }

    // --- 7. ПОКАЗ ЭКРАНА ГЕРОЯ ---
    showBuild(heroId) {
        const hero = this.heroes.find(h => h.id === heroId);
        if (!hero) return;

        window.history.pushState({heroId: heroId}, hero.name_ru, `#hero=${heroId}`);

        const heroImg = document.getElementById('buildHeroImg');
        heroImg.src = hero.image;
        heroImg.classList.remove('skeleton');
        void heroImg.offsetWidth;
        heroImg.classList.add('skeleton');

        document.getElementById('buildHeroName').textContent = hero.name_ru;

        const blurBg = document.getElementById('heroBgBlur');
        if(blurBg) blurBg.style.backgroundImage = `url(${hero.image})`;

        const buildSections = document.getElementById('buildSections');
        let html = '';

        // Контр-пики
        if (hero.counters) {
            const counterItems = hero.counters.map(c => {
                return {
                    name: c,
                    image: this.getCorrectHeroImage(c)
                };
            });
            html += this.createBuildSection('Кого опасаться', counterItems, 'counters-section');
        }

        // Предметы
        if (hero.builds) {
            const titles = {start: "Начальная стадия", early: "Ранняя игра", core: "Ключевые предметы", late: "Поздняя игра"};
            for (const key in titles) {
                if (hero.builds[key]) html += this.createBuildSection(titles[key], hero.builds[key]);
            }
        }
        buildSections.innerHTML = html;

        const buildContainer = document.getElementById('buildContainer');
        const header = document.querySelector('.app-header');

        buildContainer.classList.remove('hidden');
        requestAnimationFrame(() => {
            buildContainer.classList.add('slide-in');
            header.style.transform = 'translateY(-100%)';
        });

        buildContainer.scrollTop = 0;

        if (this.tg) {
            this.tg.BackButton.show();
            this.tg.onEvent('backButtonClicked', this.boundShowHeroes);
        }
    }

    // --- 8. ВОЗВРАТ К СПИСКУ ---
    showHeroes() {
        window.history.pushState(null, 'Герои', '#');

        const buildContainer = document.getElementById('buildContainer');
        const header = document.querySelector('.app-header');

        buildContainer.classList.remove('slide-in');
        header.style.transform = 'translateY(0)';

        setTimeout(() => {
            if (!buildContainer.classList.contains('slide-in')) {
                buildContainer.classList.add('hidden');
            }
        }, 300);

        if (this.tg) {
            this.tg.BackButton.hide();
            this.tg.offEvent('backButtonClicked', this.boundShowHeroes);
            if(this.tg.HapticFeedback) this.tg.HapticFeedback.impactOccurred('light');
        }
    }

    setupSearch() {
        const input = document.getElementById('searchInput');
        input.addEventListener('input', (e) => this.renderHeroes(e.target.value));
    }

    setupNavigation() {
        this.boundShowHeroes = this.showHeroes.bind(this);
        window.addEventListener('popstate', () => {
             const path = window.location.hash;
             if (!path || path === '#') {
                 this.showHeroes();
             } else if (path.startsWith('#hero=')) {
                 const id = parseInt(path.split('=')[1]);
                 this.showBuild(id);
             }
        });
    }
}

// Запуск приложения после загрузки DOM
document.addEventListener('DOMContentLoaded', () => {
    window.app = new DotaBuildsApp();
});