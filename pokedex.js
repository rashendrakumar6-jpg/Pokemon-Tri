// =====================================
// POKEMON TRI - INDRAVA POKEDEX DATABASE
// =====================================

const pokemonData = [
    // 1–18
    { name: "Peaky", number: "001", types: ["Grass"], evolution: "Wirdy (Lv.16)" },
    { name: "Wirdy", number: "002", types: ["Grass"], evolution: "Peabird (Lv.34)" },
    { name: "Peabird", number: "003", types: ["Grass", "Flying"], evolution: null },
    { name: "Turod", number: "004", types: ["Fire"], evolution: "Warod (Lv.16)" },
    { name: "Warod", number: "005", types: ["Fire"], evolution: "Rodlot (Lv.34)" },
    { name: "Rodlot", number: "0006-02C", types: ["Fire", "Ground"], evolution: null,
      species: "Steam-Rock Lizard Pokémon",
      height: "1.8 m", weight: "72.0 kg",
      stats: { hp: 90, attack: 105, defense: 100, spAttack: 95, spDefense: 85, speed: 65 }
    },
    { name: "Buflee", number: "007", types: ["Water"], evolution: "Bufleem (Lv.16)" },
    { name: "Bufleem", number: "008", types: ["Water"], evolution: "Tentaleam (Lv.34)" },
    { name: "Tentaleam", number: "009", types: ["Water", "Steel"], evolution: null },
    { name: "Citni", number: "010", types: ["Bug"], evolution: "Catcitni (Lv.7)" },
    { name: "Catcitni", number: "011", types: ["Bug"], evolution: "Vivice (Lv.12)" },
    { name: "Vivice", number: "012", types: ["Bug", "Ice"], evolution: null },
    { name: "Udanee", number: "013", types: ["Flying"], evolution: "Burgolee (Lv.19)" },
    { name: "Burgolee", number: "014", types: ["Flying"], evolution: null },
    { name: "Elekey", number: "015", types: ["Electric"], evolution: "Tunekey (Lv.25)" },
    { name: "Tunekey", number: "016", types: ["Electric", "Normal"], evolution: null },
    { name: "Samela", number: "017", types: ["Dark"], evolution: "Samequeen / Sameking (Lv.28)" },
    { name: "Sameking", number: "018", types: ["Dark", "Dragon"], evolution: null },

    // 19–38
    { name: "Samequeen", number: "019", types: ["Dark", "Fairy"], evolution: null },
    { name: "Paabhoo", number: "020", types: ["Ghost"], evolution: "Staapaat (Lv.35)" },
    { name: "Staapaat", number: "021", types: ["Ghost", "Steel"], evolution: null },
    { name: "Eleckomaro", number: "022", types: ["Electric"], evolution: "Thunderomaro (Lv.26)" },
    { name: "Thunderomaro", number: "023", types: ["Electric"], evolution: null },
    { name: "Dulefa", number: "024", types: ["Dark", "Water"], evolution: null },
    { name: "Teetwar", number: "025", types: ["Flying", "Bug"], evolution: null },
    { name: "Chuze", number: "026", types: ["Fire"], evolution: "Omtrich (Lv.26)" },
    { name: "Omtrich", number: "027", types: ["Fire", "Flying"], evolution: null },
    { name: "Amang", number: "028", types: ["Dark", "Poison"], evolution: "Disgang (Fairy Wind)" },
    { name: "Disgang", number: "029", types: ["Dark", "Fairy"], evolution: null },
    { name: "Kaichu", number: "030", types: ["Electric"], evolution: "Traichu / Tirachu (Friendship / Thunderstone)" },
    { name: "Traichu", number: "031", types: ["Electric", "Fairy"], evolution: null },
    { name: "Tirachu", number: "032", types: ["Electric", "Dark"], evolution: null },
    { name: "Kaura", number: "033", types: ["Water"], evolution: "Amkara (Lv.22)" },
    { name: "Amkara", number: "034", types: ["Water", "Normal"], evolution: null },
    { name: "Olywa", number: "035", types: ["Poison"], evolution: "Poigra / Poiela (Lv.33 / Thunderstone)" },
    { name: "Poigra", number: "036", types: ["Poison", "Grass"], evolution: null },
    { name: "Poiela", number: "037", types: ["Poison", "Electric"], evolution: null },
    { name: "Elecloud", number: "038", types: ["Flying", "Electric"], evolution: null },

    // Alternate Cloud Forms
    { name: "Wetcloud", number: "038-A", types: ["Flying", "Water"], evolution: null },
    { name: "Icecloud", number: "038-B", types: ["Flying", "Ice"], evolution: null },

    // 39–60
    { name: "Simi", number: "039", types: ["Steel"], evolution: "Simola (Lv.27)" },
    { name: "Simola", number: "040", types: ["Steel"], evolution: "Steetric (Electro Ball)" },
    { name: "Steetric", number: "041", types: ["Steel", "Electric"], evolution: null },
    { name: "Patril", number: "042", types: ["Rock"], evolution: "Thandril (Lv.48)" },
    { name: "Thandril", number: "043", types: ["Rock", "Ice"], evolution: "Aanthadril (Sunny Day)" },
    { name: "Aanthadril", number: "044", types: ["Ice", "Fire"], evolution: null },
    { name: "Mountril", number: "045", types: ["Rock"], evolution: null },
    { name: "Karpa", number: "046", types: ["Poison"], evolution: "Dawateel (Lv.11)" },
    { name: "Dawateel", number: "047", types: ["Poison", "Steel"], evolution: null },
    { name: "Moona", number: "048", types: ["Fairy"], evolution: "Cloumoona (Any Cloud in Team)" },
    { name: "Cloumoona", number: "049", types: ["Fairy", "Flying"], evolution: "Staramoona (Starababy in Team)" },
    { name: "Staramoona", number: "050", types: ["Fairy", "Steel"], evolution: null },
    { name: "Starbaby", number: "051", types: ["Steel"], evolution: "Stareye (Lv.17)" },
    { name: "Stareye", number: "052", types: ["Steel"], evolution: "Tartal (Lv.47)" },
    { name: "Tartal", number: "053", types: ["Steel", "Dark"], evolution: null },
    { name: "Bomfire", number: "054", types: ["Fire"], evolution: "Bonefire (Lv.19)" },
    { name: "Bonefire", number: "055", types: ["Fire"], evolution: "Grof ire (Leafstone)" },
    { name: "Grof ire", number: "056", types: ["Fire", "Grass"], evolution: null },
    { name: "Godra", number: "057", types: ["Dragon"], evolution: "Dagodra (Lv.30)" },
    { name: "Dagodra", number: "058", types: ["Dragon"], evolution: "Dadra (Lv.60)" },
    { name: "Dadra", number: "059", types: ["Dragon", "Ghost"], evolution: null },
    { name: "Lockfigh", number: "060", types: ["Fighting"], evolution: "Grolock (Earthquake)" },

    // 61–80
    { name: "Grolock", number: "061", types: ["Fighting", "Ground"], evolution: null },
    { name: "Heady", number: "062", types: ["Fairy", "Psychic"], evolution: "Headspoon (Lv.34)" },
    { name: "Headspoon", number: "063", types: ["Fairy", "Psychic"], evolution: null },
    { name: "Carpeta", number: "064", types: ["Normal"], evolution: "Hornpeta (Lv.20)" },
    { name: "Hornpeta", number: "065", types: ["Normal"], evolution: "Elepeta (Zip Zap)" },
    { name: "Elepeta", number: "066", types: ["Normal", "Electric"], evolution: null },
    { name: "Eyeme", number: "067", types: ["Psychic"], evolution: "Eyespy (Lv.25)" },
    { name: "Eyespy", number: "068", types: ["Psychic"], evolution: null },
    { name: "Flaafsheep", number: "069", types: ["Normal", "Ground"], evolution: null },
    { name: "Aurelia", number: "070", types: ["Poison", "Water"], evolution: null },
    { name: "Meristem", number: "071", types: ["Grass", "Steel"], evolution: null },
    { name: "Gropot", number: "072", types: ["Grass"], evolution: "Razorpot (Lv.30)" },
    { name: "Razorpot", number: "073", types: ["Grass"], evolution: "Growzorpot (Earthquake)" },
    { name: "Growzorpot", number: "074", types: ["Ground", "Grass"], evolution: null },
    { name: "Seagro", number: "075", types: ["Normal"], evolution: "Seawin (Lv.18)" },
    { name: "Seawin", number: "076", types: ["Normal", "Flying"], evolution: "Flystee (Steel Wing)" },
    { name: "Flystee", number: "077", types: ["Flying", "Steel"], evolution: null },
    { name: "Staraboo", number: "078", types: ["Dark"], evolution: "Darkaboo (Lv.20)" },
    { name: "Darkaboo", number: "079", types: ["Dark"], evolution: "Countaboo (Counter / Psybeam)" },
    { name: "Countaboo", number: "080", types: ["Dark", "Fighting"], evolution: null },

    // 81–100
    { name: "Beamaboo", number: "081", types: ["Dark", "Psychic"], evolution: null },
    { name: "Paa", number: "082", types: ["Water"], evolution: "Staa (Lv.25)" },
    { name: "Staa", number: "083", types: ["Water", "Rock"], evolution: null },
    { name: "Swizer", number: "084", types: ["Psychic"], evolution: "Bronswiz (Lv.35)" },
    { name: "Bronswiz", number: "085", types: ["Psychic"], evolution: "Matchswiz (Trade)" },
    { name: "Matchswiz", number: "086", types: ["Psychic"], evolution: null },
    { name: "Wormis", number: "087", types: ["Bug"], evolution: "Gramis (Lv.17)" },
    { name: "Gramis", number: "088", types: ["Bug"], evolution: "Puchomis (Leafstone)" },
    { name: "Puchomis", number: "089", types: ["Bug", "Grass"], evolution: null },
    { name: "Patterna", number: "090", types: ["Bug"], evolution: "Pattpattarna (Lv.38)" },
    { name: "Pattpattarna", number: "091", types: ["Bug", "Rock"], evolution: null },
    { name: "Kankbar", number: "092", types: ["Ice"], evolution: "Fosskank (Lv.32)", fossil: true },
    { name: "Fosskank", number: "093", types: ["Ice", "Rock"], evolution: null },
    { name: "Watrofos", number: "094", types: ["Rock", "Water"], evolution: null, fossil: true },
    { name: "Firstove", number: "095", types: ["Fire"], evolution: "Jwastove (Lv.45)" },
    { name: "Jwastove", number: "096", types: ["Fire", "Ghost"], evolution: null },
    { name: "Deadgon", number: "097", types: ["Dragon"], evolution: null },
    { name: "Chocobary", number: "098", types: ["Fairy", "Ice"], evolution: "Icecreamy (Lv.21)" },
    { name: "Icecreamy", number: "099", types: ["Fairy", "Ice"], evolution: "Boxcreamy (Lv.42)" },
    { name: "Boxcreamy", number: "100", types: ["Fairy", "Ice"], evolution: null },

    // 101–120
    { name: "Frocgo", number: "101", types: ["Ghost", "Flying"], evolution: null },
    { name: "Dusfrid", number: "102", types: [], evolution: null },
    { name: "Rotli", number: "103", types: ["Electric"], evolution: "Bulrot (Thunderstone)" },
    { name: "Bulrot", number: "104", types: ["Electric", "Fighting"], evolution: null },
    { name: "Amoeba", number: "105", types: ["Normal"], evolution: "Ditto (Transform)" },
    { name: "Ditto", number: "106", types: ["Normal"], evolution: null },
    { name: "Pencilo", number: "107", types: ["Flying"], evolution: "Wetcilo (Trade)" },
    { name: "Wetcilo", number: "108", types: ["Flying", "Water"], evolution: null },
    { name: "Jhoomer", number: "109", types: ["Normal"], evolution: "Healery (High Friendship)" },
    { name: "Healery", number: "110", types: ["Normal", "Fairy"], evolution: null },
    { name: "Cuffing", number: "111", types: ["Poison"], evolution: "Sneezing (Lv.32)" },
    { name: "Sneezing", number: "112", types: ["Poison"], evolution: null },
    { name: "Nirler", number: "113", types: ["Water"], evolution: null },
    { name: "Magkid", number: "114", types: ["Fire"], evolution: "Magbuzz (Lv.30)" },
    { name: "Magbuzz", number: "115", types: ["Fire"], evolution: "Magburst (Trade)" },
    { name: "Magburst", number: "116", types: ["Fire", "Electric"], evolution: null },
    { name: "Spiralbear", number: "117", types: ["Normal"], evolution: null },
    { name: "Leadish", number: "118", types: ["Grass"], evolution: "Leakern (Leafstone)" },
    { name: "Leakern", number: "119", types: ["Grass"], evolution: null },
    { name: "Hourter", number: "120", types: ["Mystic", "Ghost"], evolution: null },

    // 121–149
    { name: "Decne", number: "121", types: ["Normal"], evolution: "Deckeye (Lv.28)" },
    { name: "Deckeye", number: "122", types: ["Normal", "Ice"], evolution: null },
    { name: "Detor (Groform)", number: "123", types: ["Steel", "Dragon"], evolution: "Dentorang (Decne in team)" },
    { name: "Detor (Airform)", number: "123-A", types: ["Steel", "Flying"], evolution: "Dentorang (Decne in team)" },
    { name: "Dentorang", number: "124", types: ["Steel", "Dragon"], evolution: null },
    { name: "Arak", number: "125", types: ["Grass"], evolution: "Warakass (Lv.22)" },
    { name: "Warakass", number: "126", types: ["Grass"], evolution: null },
    { name: "Amneyia", number: "127", types: ["Normal"], evolution: "Nogroeyia (Lv.36)" },
    { name: "Nogroeyia", number: "128", types: ["Normal", "Ground"], evolution: null },
    { name: "Garoch (Houseform)", number: "129", types: ["Rock", "Fire"], evolution: null },
    { name: "Garoch (Jokerform)", number: "130", types: ["Fire", "Fighting"], evolution: null },
    { name: "Thoric", number: "131", types: ["Electric"], evolution: "Thorecry (Lv.46)" },
    { name: "Thorecry", number: "132", types: ["Electric", "Fairy"], evolution: null },
    { name: "Perib", number: "133", types: ["Dragon"], evolution: "Peribeom (Lv.34)" },
    { name: "Peribeom", number: "134", types: ["Fire", "Dragon"], evolution: "Peribaleo / Perila (Female Lv.65 / Male Lv.66)" },
    { name: "Peribaleo", number: "135", types: ["Fire", "Dragon"], evolution: null },
    { name: "Perila", number: "136", types: ["Fire", "Dragon"], evolution: null },
    { name: "Fork", number: "137", types: ["Dragon"], evolution: "Forkeom (Lv.34)" },
    { name: "Forkeom", number: "138", types: ["Grass", "Dragon"], evolution: "Forkola / Forkoleo (Female Lv.65 / Male Lv.66)" },
    { name: "Forkola", number: "139", types: ["Grass", "Dragon"], evolution: null },
    { name: "Forkoleo", number: "140", types: ["Grass", "Dragon"], evolution: null },
    { name: "Aero", number: "141", types: ["Dragon"], evolution: "Aeromeom (Lv.34)" },
    { name: "Aeromeom", number: "142", types: ["Water", "Dragon"], evolution: "Aeroleo / Aerola (Lv.66)" },
    { name: "Aeroleo", number: "143", types: ["Water", "Dragon"], evolution: null },
    { name: "Aerola", number: "144", types: ["Water", "Dragon"], evolution: null },
    { name: "Melleoteel", number: "145", types: ["Steel", "Bug"], evolution: null },
    { name: "Melleotal", number: "146", types: ["Dark", "Steel"], evolution: null },
    { name: "Rostee", number: "147", types: ["Rock", "Steel"], evolution: null },
    { name: "Ropsy", number: "148", types: ["Rock", "Psychic"], evolution: null },
    { name: "Ironicark", number: "149", types: ["Steel", "Psychic"], evolution: null }
];

// =====================================
// ALL 18 POKEMON TYPES
// =====================================

const allTypes = [
    "Normal", "Fire", "Water", "Electric",
    "Grass", "Ice", "Fighting", "Poison",
    "Ground", "Flying", "Psychic", "Bug",
    "Rock", "Ghost", "Dragon", "Dark",
    "Steel", "Fairy"
];


// =====================================
// HTML ELEMENTS
// =====================================

const grid = document.getElementById("pokemonGrid");
const searchInput = document.getElementById("searchInput");
const typeFilter = document.getElementById("typeFilter");
const resultCount = document.getElementById("resultCount");
const noResults = document.getElementById("noResults");

const modal = document.getElementById("pokemonModal");


// =====================================
// ADD TYPE FILTER OPTIONS
// =====================================

allTypes.forEach(type => {
    const option = document.createElement("option");

    option.value = type;
    option.textContent = type;

    typeFilter.appendChild(option);
});


// =====================================
// POKEMON IMAGE
// =====================================

function createPlaceholder(name) {
    const placeholder = document.createElement("div");

    placeholder.className = "placeholder";
    placeholder.textContent = name.charAt(0);

    return placeholder;
}

function createPokemonImage(name, className) {
    const wrapper = document.createElement("div");
    wrapper.className = className;

    const image = document.createElement("img");

    image.src = "./images/" + name.toLowerCase() + ".png";
    image.alt = name;

    image.onerror = function () {
        wrapper.replaceChildren(createPlaceholder(name));
    };

    wrapper.appendChild(image);

    return wrapper;
}


// =====================================
// TYPE BADGES
// =====================================

function addTypes(container, types) {
    container.innerHTML = "";

    if (!types || types.length === 0) {
        const badge = document.createElement("span");
        badge.className = "type";
        badge.textContent = "Type TBD";
        container.appendChild(badge);
        return;
    }

    types.forEach(type => {
        const badge = document.createElement("span");

        badge.className = "type type-" + type.toLowerCase();
        badge.textContent = type;

        container.appendChild(badge);
    });
}


// =====================================
// DISPLAY ALL POKEMON
// =====================================

function displayPokemon() {

    const search = searchInput.value.toLowerCase().trim();
    const selectedType = typeFilter.value;

    const filtered = pokemonData.filter(pokemon => {

        const matchesName =
            pokemon.name.toLowerCase().includes(search);

        const matchesNumber =
            pokemon.number.toLowerCase().includes(search);

        const matchesType =
            selectedType === "All" ||
            pokemon.types.includes(selectedType);

        return (matchesName || matchesNumber) && matchesType;
    });

    grid.innerHTML = "";

    resultCount.textContent =
        filtered.length + " Pokémon found";

    document.getElementById("totalCount").textContent =
        pokemonData.length;

    noResults.hidden = filtered.length !== 0;

    filtered.forEach(pokemon => {

        const card = document.createElement("article");
        card.className = "pokemon-card";
        card.tabIndex = 0;

        const number = document.createElement("div");
        number.className = "card-number";

        number.innerHTML =
            "<span>INDRAVA</span><span>#" +
            pokemon.number + "</span>";

        const artwork = createPokemonImage(
            pokemon.name,
            "pokemon-art"
        );

        const name = document.createElement("h3");
        name.textContent = pokemon.name;

        const types = document.createElement("div");
        types.className = "type-list";

        addTypes(types, pokemon.types);

        const evolution = document.createElement("p");
        evolution.className = "evolution-small";
        evolution.textContent =
            "Evolution: " + pokemon.evolution;

        card.append(
            number,
            artwork,
            name,
            types,
            evolution
        );

        card.addEventListener("click", () => {
            showProfile(pokemon);
        });

        card.addEventListener("keydown", event => {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                showProfile(pokemon);
            }
        });

        grid.appendChild(card);
    });
}


// =====================================
// POKEMON PROFILE POPUP
// =====================================

function showProfile(pokemon) {

    document.getElementById("modalNumber").textContent =
        "INDRAVA POKÉDEX • #" + pokemon.number;

    document.getElementById("modalName").textContent =
        pokemon.name;

    document.getElementById("modalEvolution").textContent =
        pokemon.evolution;

    const modalTypes = document.getElementById("modalTypes");

    addTypes(modalTypes, pokemon.types);

    const modalImage = document.getElementById("modalImage");

    modalImage.replaceChildren(
        createPokemonImage(pokemon.name, "modal-artwork")
    );

    const details = document.getElementById("modalDetails");

    const fields = [
        ["Species", pokemon.species || "TBD"],
        ["Height", pokemon.height || "TBD"],
        ["Weight", pokemon.weight || "TBD"],
        ["Ability", pokemon.ability || "TBD"],
        ["Total Base Stats", pokemon.totalStats || "TBD"],
        ["Base Stats", pokemon.stats || "TBD"]
    ];

    details.innerHTML = "";

    fields.forEach(([label, value]) => {

        const item = document.createElement("div");
        item.className = "detail";

        const heading = document.createElement("span");
        heading.textContent = label;

        const content = document.createElement("strong");
        content.textContent = value;

        item.append(heading, content);

        details.appendChild(item);
    });

    modal.classList.add("open");
    document.body.style.overflow = "hidden";
}


// =====================================
// CLOSE PROFILE
// =====================================

function closeProfile() {
    modal.classList.remove("open");
    document.body.style.overflow = "";
}

document.getElementById("closeModal")
    .addEventListener("click", closeProfile);

modal.addEventListener("click", event => {
    if (event.target === modal) {
        closeProfile();
    }
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        closeProfile();
    }
});


// =====================================
// SEARCH AND FILTER
// =====================================

searchInput.addEventListener("input", displayPokemon);

typeFilter.addEventListener("change", displayPokemon);

document.getElementById("resetButton")
    .addEventListener("click", () => {

        searchInput.value = "";
        typeFilter.value = "All";

        displayPokemon();
    });


// =====================================
// START POKEDEX
// =====================================

displayPokemon();