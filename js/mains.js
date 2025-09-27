document.addEventListener("DOMContentLoaded", () => {
    const lang = localStorage.getItem('lang') || 'fr';

    const waitUntilReady = setInterval(() => {
        if (window.translations && typeof populateGrid === 'function') {
            clearInterval(waitUntilReady);

            setLanguage(lang);
            populateGrid(lang);

            document.querySelector('.francais')?.addEventListener('click', () => {
                localStorage.setItem('lang', 'fr');
                setLanguage('fr');
                populateGrid('fr');
            });

            document.querySelector('.english')?.addEventListener('click', () => {
                localStorage.setItem('lang', 'en');
                setLanguage('en');
                populateGrid('en');
            });

            document.querySelector('.deutsch')?.addEventListener('click', () => {
                localStorage.setItem('lang', 'de');
                setLanguage('de');
                populateGrid('de');
            });
        }
    }, 50);
});

const experiences = [
    { key: "exp-jacuzzi", image: "/images/Untitled_design_2_1-p-500.webp", tags: ["E-Commerce", "B2C"], link: "https://demo.ogmentis.fr/JacuzziDeluxe/", comingSoon: false },
    { key: "exp-lit", image: "/images/lit.webp", tags: ["E-Commerce", "Mobilier"], link: "https://configurateur-lit.ogmentis.fr/", comingSoon: false },
    { key: "exp-cafetiere", image: "/images/Premium-Pro-5000.png", tags: ["E-Commerce", "Cuisine"], link: "https://demo.ogmentis.fr/Cafetiere3D/", comingSoon: false },
    { key: "exp-tourisme", image: "/images/notre-dame-de-paris-france.webp", tags: ["Tourisme", "Oenotourisme"], link: "https://demo.ogmentis.fr/SitePatrimoineAR/", comingSoon: false },
    { key: "exp-phonebooth", image: "/images/phone_boxx_RA.png", tags: ["B2B", "Mobilier Pro"], link: "https://demo.ogmentis.fr/PhoneBox360/", comingSoon: true },
    { key: "exp-canape", image: "/images/canape.webp", tags: ["E-Commerce", "Décoration"], link: "https://demo.ogmentis.fr/CanapeRelax/", comingSoon: true },
    { key: "exp-abribus", image: "/images/PSD-3-p-1080.webp", tags: ["Collectivités", "Urbanisme"], link: "https://demo.ogmentis.fr/AbriBusCity/", comingSoon: true }
];

function normalizeTag(tag) {
    return tag.normalize("NFD")
              .replace(/[\u0300-\u036f]/g, "")
              .replace(/[\s']/g, "-")
              .replace(/[^\w-]/g, "")
              .toLowerCase();
}

function populateGrid(lang = "fr") {
    const grid = document.querySelector(".tiles-grid");
    if (!grid || !window.translations) return;

    const html = experiences.map(experience => {
        const title = translations[`${experience.key}-title`]?.[lang] || experience.key;
        const subtitle = translations[`${experience.key}-desc`]?.[lang] || "";
        const comingSoonText = translations["coming-soon"]?.[lang] || "Coming Soon";

        const comingSoonBanner = experience.comingSoon
            ? `<div class="coming-soon-banner">${comingSoonText}</div>`
            : "";

        return `
            <div class="tile ${experience.comingSoon ? 'soon' : ''}" onclick="
                if (!${experience.comingSoon}) {
                    if (typeof bridge !== 'undefined') {
                        bridge.nativeCall(Actions.OPEN_URL, {url: '${experience.link}'});
                    } else {
                        window.location.href='${experience.link}';
                    }
                }
            ">
                ${comingSoonBanner}
                <img src="${experience.image}" alt="${title}">
                <h3>${title}</h3>
                <p>${subtitle}</p>
                <div class="tile-tags">
                    ${experience.tags.map(tag => {
                        const normTag = normalizeTag(tag);
                        console.log('Tag:', tag, '→', normTag);
                        const translated = translations[`tag-${normTag}`]?.[lang] || tag;
                        return `<span class="tag">${translated}</span>`;
                    }).join("")}
                </div>
            </div>
        `;
    }).join("");

    grid.innerHTML = html;
}

function setLanguage(lang) {
    const langDisplay = { fr: 'FR', en: 'EN', de: 'DE' };

    document.querySelectorAll('[data-translate]').forEach(el => {
        const key = el.getAttribute('data-translate');
        if (translations[key] && translations[key][lang]) {
            el.textContent = translations[key][lang];
        }
    });

    const selectedLang = document.getElementById('selected-lang');
    if (selectedLang) {
        selectedLang.textContent = langDisplay[lang];
    }

    const titleEl = document.querySelector("title[data-translate]");
    if (titleEl) {
        const key = titleEl.getAttribute("data-translate");
        if (translations[key] && translations[key][lang]) {
            document.title = translations[key][lang];
        }
    }
}

window.translations = {

    "exp-jacuzzi-title": { fr: "Jacuzzi Deluxe", en: "Jacuzzi Deluxe", de: "Whirlpool" },
    "exp-jacuzzi-desc": {
        fr: "Présentez votre jacuzzi en taille réelle dans votre jardin.",
        en: "Showcase your jacuzzi in real size in your garden.",
        de: "Präsentieren Sie Ihren Whirlpool in Originalgröße im Garten."
    },
    "exp-lit-title": { fr: "Lit Confort", en: "Comfort Bed", de: "Bett" },
    "exp-lit-desc": {
        fr: "Personnalisez votre lit : matelas, tissu, tête de lit et plus.",
        en: "Customize your bed: mattress, fabric, headboard, and more.",
        de: "Passen Sie Ihr Bett an: Matratze, Stoff, Kopfteil und mehr."
    },
    "exp-cafetiere-title": { fr: "Cafetière", en: "Coffee Maker", de: "Kaffeemaschine" },
    "exp-cafetiere-desc": {
        fr: "Faites apparaître votre cafetière en AR dans la cuisine.",
        en: "Place your coffee maker in AR in your kitchen.",
        de: "Stellen Sie Ihre Kaffeemaschine in der Küche auf."
    },
    "exp-tourisme-title": { fr: "Site Touristique", en: "Tourist Site", de: "Touristischer Ort" },
    "exp-tourisme-desc": {
        fr: "Présentez votre patrimoine culturel en réalité augmentée.",
        en: "Showcase your cultural heritage in augmented reality.",
        de: "Präsentieren Sie Ihr Kulturerbe in AR."
    },
    "exp-phonebooth-title": { fr: "Cabine Acoustique", en: "Acoustic Booth", de: "Akustische Kabine" },
    "exp-phonebooth-desc": {
        fr: "Projetez une cabine acoustique en taille réelle dans votre bureau.",
        en: "Project an acoustic booth in real size into your office.",
        de: "Projizieren Sie eine akustische Kabine in Originalgröße in Ihr Büro."
    },
    "exp-canape-title": { fr: "Canapé", en: "Sofa", de: "Sofa" },
    "exp-canape-desc": {
        fr: "Visualisez le canapé dans votre salon avec différentes finitions.",
        en: "Visualize the sofa in your living room with different finishes.",
        de: "Visualisieren Sie das Sofa in Ihrem Wohnzimmer mit verschiedenen Ausführungen."
    },
    "exp-abribus-title": { fr: "Abribus", en: "Bus Shelter", de: "Bushaltestelle" },
    "exp-abribus-desc": {
        fr: "Simulez l’intégration d’un abribus dans un environnement urbain.",
        en: "Simulate the integration of a bus shelter into an urban environment.",
        de: "Simulieren Sie die Integration einer Bushaltestelle in die urbane Umgebung."
    },

    "coming-soon": {
        fr: "Bientôt disponible",
        en: "Coming Soon",
        de: "Kommt bald"
    },

    "tag-e-commerce": { fr: "E-Commerce", en: "E-Commerce", de: "E-Commerce" },
    "tag-b2c": { fr: "B2C", en: "B2C", de: "B2C" },
    "tag-mobilier": { fr: "Mobilier", en: "Furniture", de: "Möbel" },
    "tag-mobilier-pro": { fr: "Mobilier Pro", en: "Business Furniture", de: "Büromöbel" },
    "tag-decoration": { fr: "Décoration", en: "Decoration", de: "Dekoration" },
    "tag-collectivites": { fr: "Collectivités", en: "Communities", de: "Gemeinden" },
    "tag-urbanisme": { fr: "Urbanisme", en: "Urban Planning", de: "Stadtplanung" },
    "tag-cuisine": { fr: "Cuisine", en: "Kitchen", de: "Küche" },
    "tag-tourisme": { fr: "Tourisme", en: "Tourism", de: "Tourismus" },
    "tag-oenotourisme": { fr: "Oenotourisme", en: "Wine Tourism", de: "Weintourismus" },
    "tag-b2b": { fr: "B2B", en: "B2B", de: "B2B" }
};


window.setLanguage = setLanguage;
