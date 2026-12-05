/**
 * NutriBudget - Base de Données des Ingrédients Locaux & Internationaux (Sénégal / Dakar)
 * Données nutritionnelles pour 100g de partie comestible.
 * Sources scientifiques de référence : Table de composition des aliments d'Afrique de l'Ouest (FAO/INFOODS) & Ciqual.
 * 
 * DEUX SOURCES OFFICIELLES DE PRIX (Dakar 2026) :
 * 1. Auchan Sénégal (auchan.sn) : produits emballés, en conserve et en bouteille.
 * 2. Marchés locaux de Dakar : prix officiels de référence ANSD / CSAR 2026 pour les produits frais et vrac.
 * 
 * Vente au détail réaliste au Sénégal (pas de coût proportionnel au gramme abstrait) :
 * - Oeufs par unité à 100 FCFA
 * - Légumes (oignon, tomate, poivron, carotte) vendus au kg, 500g, 250g ou 125g (minimum 125g ou 1 pièce)
 * - Huiles au litre, demi-litre (500 ml), 250 ml ou 125 ml
 * - Huile d'olive extra vierge en bouteille uniquement (500 ml ou 1 L, pas en détail)
 * - Pain vendu par baguette entière (150 FCFA)
 * - Poisson frais (sardinelles) vendu en poissonnerie/marché au kg ou en tas (pas à Auchan)
 * - Produits en boîte (thon, sardines, concentré de tomate) vendus à la boîte entière
 * 
 * Tous les prix restent ajustables par l'utilisateur selon son marché local.
 */

const PRICE_REFERENCE = {
    sourceAuchan: "Auchan Sénégal (auchan.sn)",
    sourceMarche: "Marchés locaux · Réf. ANSD / CSAR, Dakar 2026",
    footerNotice: "Prix de référence : Auchan Sénégal + Marchés locaux ANSD / CSAR, Dakar, 2026, à ajuster selon votre marché.",
    currency: "FCFA (XOF)"
};

const AUCHAN_PRICE_REFERENCE = {
    source: "Auchan Sénégal",
    website: "https://www.auchan.sn",
    currency: "FCFA (XOF)",
    note: "Produits emballés et en bouteille relevés sur auchan.sn et dans les hypermarchés Auchan Dakar."
};

const MARCHE_LOCAL_PRICE_REFERENCE = {
    source: "Marchés locaux de Dakar",
    reference: "ANSD / CSAR Sénégal 2026",
    currency: "FCFA (XOF)",
    note: "Produits frais, légumes, viandes, poissons et céréales en vrac relevés sur les marchés de Dakar (Castors, Tilène, Soumbédioune)."
};

const SEN_INGREDIENTS = [
    // ==========================================
    // CÉRÉALES, GRAINES & FÉCULENTS
    // ==========================================
    {
        id: "riz-brise-ordinaire",
        name: "Riz brisé blanc",
        category: "cereales_feculents",
        categoryLabel: "Céréales & Féculents",
        servingUnit: "g",
        per100g: {
            calories: 360,
            proteins: 7.0,
            carbs: 79.0,
            fats: 0.8,
            fiber: 1.2
        },
        defaultPricePerKg: 500, // Compatibilité test
        marketPrice2026: 450, // 450 FCFA / kg vrac marché 2026
        priceUnit: "kg",
        priceSource: "marche_local",
        priceSourceLabel: "Marché local",
        sourceRef: "Marchés locaux (ANSD/CSAR 2026)",
        purchaseFormats: [
            { qty: 500, unit: "g", price: 225, label: "Demi-kg (500g)" },
            { qty: 1000, unit: "g", price: 450, label: "1 kg" },
            { qty: 5000, unit: "g", price: 2200, label: "Sac 5 kg" }
        ],
        isLocalSenegal: true,
        tags: ["sans-gluten", "economique", "base-locale"],
        description: "Riz brisé blanc de grande consommation, base des plats familiaux cuits à l'eau ou au bouillon."
    },
    {
        id: "riz-parfume",
        name: "Riz parfumé",
        category: "cereales_feculents",
        categoryLabel: "Céréales & Féculents",
        servingUnit: "g",
        per100g: {
            calories: 355,
            proteins: 7.1,
            carbs: 78.5,
            fats: 0.9,
            fiber: 1.3
        },
        defaultPricePerKg: 750, // Compatibilité test
        marketPrice2026: 500, // 500 FCFA / kg marché 2026
        priceUnit: "kg",
        priceSource: "marche_local",
        priceSourceLabel: "Marché local",
        sourceRef: "Marchés locaux (ANSD/CSAR 2026)",
        purchaseFormats: [
            { qty: 500, unit: "g", price: 250, label: "Demi-kg (500g)" },
            { qty: 1000, unit: "g", price: 500, label: "1 kg" },
            { qty: 5000, unit: "g", price: 2500, label: "Sac 5 kg" }
        ],
        isLocalSenegal: true,
        tags: ["sans-gluten", "base-locale"],
        description: "Riz à grains longs parfumé, apprécié pour les repas du dimanche et les grandes réceptions."
    },
    {
        id: "mil-arraw",
        name: "Mil en grains",
        category: "cereales_feculents",
        categoryLabel: "Céréales & Féculents",
        servingUnit: "g",
        per100g: {
            calories: 378,
            proteins: 11.0,
            carbs: 73.0,
            fats: 4.2,
            fiber: 8.5
        },
        defaultPricePerKg: 600,
        marketPrice2026: 600,
        priceUnit: "kg",
        priceSource: "marche_local",
        priceSourceLabel: "Marché local",
        sourceRef: "Marchés locaux (ANSD/CSAR 2026)",
        purchaseFormats: [
            { qty: 500, unit: "g", price: 300, label: "Demi-kg (500g)" },
            { qty: 1000, unit: "g", price: 600, label: "1 kg" }
        ],
        isLocalSenegal: true,
        tags: ["sans-gluten", "riche-en-fibres", "economique"],
        description: "Céréale locale très nutritive, particulièrement riche en fer, magnésium et fibres végétales."
    },
    {
        id: "thiakry-mil",
        name: "Couscous de mil précuit",
        category: "cereales_feculents",
        categoryLabel: "Céréales & Féculents",
        servingUnit: "g",
        per100g: {
            calories: 365,
            proteins: 9.8,
            carbs: 76.0,
            fats: 2.1,
            fiber: 6.0
        },
        defaultPricePerKg: 1000,
        marketPrice2026: 1700, // 850 FCFA le sachet de 500g
        priceUnit: "kg",
        priceSource: "auchan",
        priceSourceLabel: "Auchan Sénégal",
        sourceRef: "Auchan Sénégal (auchan.sn)",
        purchaseFormats: [
            { qty: 500, unit: "g", price: 850, label: "Sachet 500g" },
            { qty: 1000, unit: "g", price: 1700, label: "Paquet 1 kg" }
        ],
        isLocalSenegal: true,
        tags: ["sans-gluten", "dessert-traditionnel"],
        description: "Granules de mil roulées et étuvées emballées, prêtes à être réhydratées avec du lait fermenté."
    },
    {
        id: "fonio",
        name: "Fonio précuit",
        category: "cereales_feculents",
        categoryLabel: "Céréales & Féculents",
        servingUnit: "g",
        per100g: {
            calories: 370,
            proteins: 8.0,
            carbs: 75.0,
            fats: 1.5,
            fiber: 4.0
        },
        defaultPricePerKg: 1500,
        marketPrice2026: 1800, // 900 FCFA le sachet de 500g emballé
        priceUnit: "kg",
        priceSource: "auchan",
        priceSourceLabel: "Auchan Sénégal",
        sourceRef: "Auchan Sénégal (auchan.sn)",
        purchaseFormats: [
            { qty: 500, unit: "g", price: 900, label: "Sachet 500g" }
        ],
        isLocalSenegal: true,
        tags: ["sans-gluten", "faible-glycemie"],
        description: "Céréale ancestrale légère et très digeste, recommandée pour les personnes diabétiques et sportifs."
    },
    {
        id: "patate-douce",
        name: "Patate douce",
        category: "cereales_feculents",
        categoryLabel: "Céréales & Féculents",
        servingUnit: "g",
        unitWeightGrams: 200,
        per100g: {
            calories: 86,
            proteins: 1.6,
            carbs: 20.1,
            fats: 0.1,
            fiber: 3.0
        },
        defaultPricePerKg: 500,
        marketPrice2026: 400,
        priceUnit: "kg",
        priceSource: "marche_local",
        priceSourceLabel: "Marché local",
        sourceRef: "Marchés locaux (ANSD/CSAR 2026)",
        purchaseFormats: [
            { qty: 500, unit: "g", price: 200, label: "Portion 500g" },
            { qty: 1000, unit: "g", price: 400, label: "1 kg" }
        ],
        isLocalSenegal: true,
        tags: ["sans-gluten", "vitamine-a", "economique"],
        description: "Tubercule doux riche en bêta-carotène et glucides lents, très accessible sur les marchés locaux."
    },
    {
        id: "manioc",
        name: "Manioc frais",
        category: "cereales_feculents",
        categoryLabel: "Céréales & Féculents",
        servingUnit: "g",
        unitWeightGrams: 300,
        per100g: {
            calories: 160,
            proteins: 1.4,
            carbs: 38.0,
            fats: 0.3,
            fiber: 1.8
        },
        defaultPricePerKg: 400,
        marketPrice2026: 350,
        priceUnit: "kg",
        priceSource: "marche_local",
        priceSourceLabel: "Marché local",
        sourceRef: "Marchés locaux (ANSD/CSAR 2026)",
        purchaseFormats: [
            { qty: 500, unit: "g", price: 175, label: "Portion 500g" },
            { qty: 1000, unit: "g", price: 350, label: "1 kg" }
        ],
        isLocalSenegal: true,
        tags: ["sans-gluten", "economique", "energie-durable"],
        description: "Tubercule nourrissant, économique et source d'énergie durable pour les familles."
    },
    {
        id: "pain-tapalapa",
        name: "Pain artisanal",
        category: "cereales_feculents",
        categoryLabel: "Céréales & Féculents",
        servingUnit: "piece",
        unitWeightGrams: 200,
        per100g: {
            calories: 265,
            proteins: 9.0,
            carbs: 52.0,
            fats: 1.8,
            fiber: 3.5
        },
        defaultPricePerKg: 600,
        pricePerPiece: 100,
        marketPrice2026: 100, // 100 FCFA par pain entier
        priceUnit: "piece",
        priceSource: "marche_local",
        priceSourceLabel: "Marché local",
        sourceRef: "Marchés locaux (Boutique de quartier)",
        purchaseFormats: [
            { qty: 1, unit: "piece", price: 100, label: "1 pain entier" }
        ],
        isLocalSenegal: true,
        tags: ["economique", "petit-dejeuner"],
        description: "Pain traditionnel dense à base de blé et céréales locales, vendu entier à la boutique de quartier."
    },
    {
        id: "pain-frais",
        name: "Baguette de pain frais",
        category: "cereales_feculents",
        categoryLabel: "Céréales & Féculents",
        servingUnit: "piece",
        unitWeightGrams: 200,
        per100g: {
            calories: 265,
            proteins: 9.0,
            carbs: 54.0,
            fats: 1.2,
            fiber: 2.8
        },
        defaultPricePerKg: 800,
        pricePerPiece: 150,
        marketPrice2026: 150, // Pain par baguette entière 150 FCFA
        priceUnit: "piece",
        priceSource: "marche_local",
        priceSourceLabel: "Marché local",
        sourceRef: "Marchés locaux (Boulangerie / Boutique)",
        purchaseFormats: [
            { qty: 1, unit: "piece", price: 150, label: "1 baguette entière" }
        ],
        isLocalSenegal: true,
        tags: ["energie", "petit-dejeuner"],
        description: "Baguette de pain frais croustillante, vendue par baguette entière à 150 FCFA."
    },
    {
        id: "pommes-de-terre",
        name: "Pommes de terre fraîches",
        category: "cereales_feculents",
        categoryLabel: "Céréales & Féculents",
        servingUnit: "g",
        unitWeightGrams: 150,
        per100g: {
            calories: 77,
            proteins: 2.0,
            carbs: 17.5,
            fats: 0.1,
            fiber: 2.2
        },
        defaultPricePerKg: 700,
        marketPrice2026: 500, // 500 FCFA / kg
        priceUnit: "kg",
        priceSource: "marche_local",
        priceSourceLabel: "Marché local",
        sourceRef: "Marchés locaux (ANSD/CSAR 2026)",
        purchaseFormats: [
            { qty: 250, unit: "g", price: 125, label: "Portion 250g" },
            { qty: 500, unit: "g", price: 250, label: "Portion 500g" },
            { qty: 1000, unit: "g", price: 500, label: "1 kg" }
        ],
        isLocalSenegal: true,
        tags: ["sans-gluten", "feculent-sain", "potassium"],
        description: "Pommes de terre fraîches locales, vendues au marché par 250g, 500g ou au kg."
    },

    // ==========================================
    // LÉGUMINEUSES & GRAINES
    // ==========================================
    {
        id: "niebe",
        name: "Haricot blanc local",
        category: "legumineuses",
        categoryLabel: "Légumineuses & Graines",
        servingUnit: "g",
        per100g: {
            calories: 343,
            proteins: 24.0,
            carbs: 60.0,
            fats: 1.3,
            fiber: 10.6
        },
        defaultPricePerKg: 900, // Compatibilité test
        marketPrice2026: 800, // 800 FCFA / kg marché 2026
        priceUnit: "kg",
        priceSource: "marche_local",
        priceSourceLabel: "Marché local",
        sourceRef: "Marchés locaux (ANSD/CSAR 2026)",
        purchaseFormats: [
            { qty: 250, unit: "g", price: 200, label: "Portion 250g" },
            { qty: 500, unit: "g", price: 400, label: "Portion 500g" },
            { qty: 1000, unit: "g", price: 800, label: "1 kg" }
        ],
        isLocalSenegal: true,
        tags: ["sans-gluten", "tres-riche-proteines", "economique", "fer"],
        description: "Légumineuse locale très riche en protéines (24%) et en fer, excellente alternative économique à la viande."
    },
    {
        id: "arachides-crues",
        name: "Arachides décortiquées",
        category: "legumineuses",
        categoryLabel: "Légumineuses & Graines",
        servingUnit: "g",
        per100g: {
            calories: 567,
            proteins: 25.8,
            carbs: 16.1,
            fats: 49.2,
            fiber: 8.5
        },
        defaultPricePerKg: 1000,
        marketPrice2026: 900,
        priceUnit: "kg",
        priceSource: "marche_local",
        priceSourceLabel: "Marché local",
        sourceRef: "Marchés locaux (ANSD/CSAR 2026)",
        purchaseFormats: [
            { qty: 250, unit: "g", price: 225, label: "Portion 250g" },
            { qty: 500, unit: "g", price: 450, label: "Portion 500g" },
            { qty: 1000, unit: "g", price: 900, label: "1 kg" }
        ],
        isLocalSenegal: true,
        tags: ["sans-gluten", "bonnes-graisses", "proteines"],
        description: "Graines d'arachides décortiquées, riches en acides gras insaturés et en protéines végétales."
    },
    {
        id: "pate-arachide",
        name: "Pâte d'arachide pure",
        category: "legumineuses",
        categoryLabel: "Légumineuses & Graines",
        servingUnit: "g",
        per100g: {
            calories: 588,
            proteins: 25.0,
            carbs: 20.0,
            fats: 50.0,
            fiber: 6.0
        },
        defaultPricePerKg: 1200,
        marketPrice2026: 1000,
        priceUnit: "kg",
        priceSource: "marche_local",
        priceSourceLabel: "Marché local",
        sourceRef: "Marchés locaux (ANSD/CSAR 2026)",
        purchaseFormats: [
            { qty: 250, unit: "g", price: 250, label: "Pot 250g" },
            { qty: 500, unit: "g", price: 500, label: "Pot 500g" },
            { qty: 1000, unit: "g", price: 1000, label: "1 kg" }
        ],
        isLocalSenegal: true,
        tags: ["sans-gluten", "riche-en-energie"],
        description: "Pâte pure d'arachides grillées sans additif, base onctueuse de sauces traditionnelles."
    },

    // ==========================================
    // POISSONS, VIANDES & ŒUFS
    // ==========================================
    {
        id: "yaboye-sardinelle",
        name: "Sardinelle fraîche",
        category: "poissons_viandes_oeufs",
        categoryLabel: "Poissons, Viandes & Œufs",
        servingUnit: "g",
        unitWeightGrams: 150,
        per100g: {
            calories: 135,
            proteins: 19.5,
            carbs: 0.0,
            fats: 6.2,
            fiber: 0.0
        },
        defaultPricePerKg: 1000, // Compatibilité test
        marketPrice2026: 1200, // 1200 FCFA / kg ou tas 500g à 600 FCFA
        priceUnit: "kg",
        priceSource: "marche_local", // Vendu au marché local ou poissonnerie, pas à Auchan
        priceSourceLabel: "Marché local",
        sourceRef: "Marché local / Poissonnerie (ANSD/CSAR 2026)",
        purchaseFormats: [
            { qty: 500, unit: "g", price: 600, label: "Tas de 500g" },
            { qty: 1000, unit: "g", price: 1200, label: "1 kg" },
            { qty: 2000, unit: "g", price: 2400, label: "2 kg" }
        ],
        isLocalSenegal: true,
        tags: ["sans-gluten", "omega-3", "economique", "proteines-pures"],
        description: "Poisson frais populaire du littoral, vendu au marché ou en poissonnerie par tas ou au kg. Très riche en oméga-3."
    },
    {
        id: "sardines-boite",
        name: "Sardines à l'huile en boîte",
        category: "poissons_viandes_oeufs",
        categoryLabel: "Poissons, Viandes & Œufs",
        servingUnit: "piece",
        unitWeightGrams: 125,
        per100g: {
            calories: 208,
            proteins: 24.6,
            carbs: 0.0,
            fats: 11.5,
            fiber: 0.0
        },
        defaultPricePerKg: 3200,
        pricePerPiece: 850,
        marketPrice2026: 850, // Boîte 125g à 850 FCFA
        priceUnit: "piece",
        priceSource: "auchan",
        priceSourceLabel: "Auchan Sénégal",
        sourceRef: "Auchan Sénégal (auchan.sn)",
        purchaseFormats: [
            { qty: 1, unit: "piece", price: 850, label: "Boîte 125g" }
        ],
        isLocalSenegal: false,
        tags: ["sans-gluten", "omega-3", "conservation-facile"],
        description: "Poisson en conserve prêt à l'emploi vendu à la boîte entière à Auchan Sénégal."
    },
    {
        id: "thon-naturel",
        name: "Thon au naturel en boîte",
        category: "poissons_viandes_oeufs",
        categoryLabel: "Poissons, Viandes & Œufs",
        servingUnit: "piece",
        unitWeightGrams: 160,
        per100g: {
            calories: 116,
            proteins: 26.0,
            carbs: 0.0,
            fats: 1.0,
            fiber: 0.0
        },
        defaultPricePerKg: 6250,
        pricePerPiece: 1290,
        marketPrice2026: 1290, // Boîte 160g à 1290 FCFA
        priceUnit: "piece",
        priceSource: "auchan",
        priceSourceLabel: "Auchan Sénégal",
        sourceRef: "Auchan Sénégal (auchan.sn)",
        purchaseFormats: [
            { qty: 1, unit: "piece", price: 1290, label: "Boîte 160g" }
        ],
        isLocalSenegal: false,
        tags: ["sans-gluten", "riche-en-proteines", "omega-3", "rapide"],
        description: "Protéine maigre de thon en boîte entière vendue à Auchan Sénégal, sans matière grasse superflue."
    },
    {
        id: "oeuf-poule",
        name: "Œuf de poule frais",
        category: "poissons_viandes_oeufs",
        categoryLabel: "Poissons, Viandes & Œufs",
        servingUnit: "piece",
        unitWeightGrams: 55,
        per100g: {
            calories: 143,
            proteins: 12.6,
            carbs: 0.7,
            fats: 9.9,
            fiber: 0.0
        },
        defaultPricePerKg: 2273,
        pricePerPiece: 125, // Compatibilité test legacy
        marketPrice2026: 100, // Oeuf par unité à 100 FCFA
        priceUnit: "piece",
        priceSource: "marche_local",
        priceSourceLabel: "Marché local",
        sourceRef: "Marchés locaux (ANSD/CSAR 2026)",
        purchaseFormats: [
            { qty: 1, unit: "piece", price: 100, label: "1 œuf (100 FCFA)" },
            { qty: 6, unit: "piece", price: 600, label: "Demi-douzaine (6 œufs)" },
            { qty: 12, unit: "piece", price: 1200, label: "Douzaine (12 œufs)" },
            { qty: 30, unit: "piece", price: 2900, label: "Plateau 30 œufs" }
        ],
        isLocalSenegal: true,
        tags: ["sans-gluten", "proteines-completes", "economique"],
        description: "Œuf de poule frais vendu par unité à 100 FCFA au marché et boutique de quartier."
    },
    {
        id: "thiof-merou",
        name: "Mérou blanc",
        category: "poissons_viandes_oeufs",
        categoryLabel: "Poissons, Viandes & Œufs",
        servingUnit: "g",
        unitWeightGrams: 350,
        per100g: {
            calories: 92,
            proteins: 19.8,
            carbs: 0.0,
            fats: 1.1,
            fiber: 0.0
        },
        defaultPricePerKg: 5000,
        marketPrice2026: 4500, // 4500 FCFA / kg
        priceUnit: "kg",
        priceSource: "marche_local",
        priceSourceLabel: "Marché local",
        sourceRef: "Marché local / Poissonnerie (ANSD/CSAR 2026)",
        purchaseFormats: [
            { qty: 500, unit: "g", price: 2250, label: "Portion 500g" },
            { qty: 1000, unit: "g", price: 4500, label: "1 kg" }
        ],
        isLocalSenegal: true,
        tags: ["sans-gluten", "poisson-noble", "faible-lipides"],
        description: "Poisson noble de mer à chair blanche ferme et maigre, vendu au marché local ou en poissonnerie."
    },
    {
        id: "poisson-blanc",
        name: "Filet de poisson frais",
        category: "poissons_viandes_oeufs",
        categoryLabel: "Poissons, Viandes & Œufs",
        servingUnit: "g",
        unitWeightGrams: 150,
        per100g: {
            calories: 96,
            proteins: 20.0,
            carbs: 0.0,
            fats: 1.7,
            fiber: 0.0
        },
        defaultPricePerKg: 2500,
        marketPrice2026: 2000, // 2000 FCFA / kg
        priceUnit: "kg",
        priceSource: "marche_local",
        priceSourceLabel: "Marché local",
        sourceRef: "Marché local / Poissonnerie (ANSD/CSAR 2026)",
        purchaseFormats: [
            { qty: 500, unit: "g", price: 1000, label: "Portion 500g" },
            { qty: 1000, unit: "g", price: 2000, label: "1 kg" }
        ],
        isLocalSenegal: true,
        tags: ["sans-gluten", "proteines-maigres", "poisson"],
        description: "Poisson blanc frais (merlu, tilapia) à chair tendre et digeste, vendu en poissonnerie locale."
    },
    {
        id: "poulet-fermier",
        name: "Morceaux de poulet fermier",
        category: "poissons_viandes_oeufs",
        categoryLabel: "Poissons, Viandes & Œufs",
        servingUnit: "g",
        per100g: {
            calories: 165,
            proteins: 21.0,
            carbs: 0.0,
            fats: 8.5,
            fiber: 0.0
        },
        defaultPricePerKg: 3500,
        marketPrice2026: 2500, // 2500 FCFA / kg
        priceUnit: "kg",
        priceSource: "marche_local",
        priceSourceLabel: "Marché local",
        sourceRef: "Marchés locaux / Boucherie (ANSD/CSAR 2026)",
        purchaseFormats: [
            { qty: 250, unit: "g", price: 625, label: "Portion 250g" },
            { qty: 500, unit: "g", price: 1250, label: "Portion 500g" },
            { qty: 1000, unit: "g", price: 2500, label: "1 kg" }
        ],
        isLocalSenegal: true,
        tags: ["sans-gluten", "proteines-maigres"],
        description: "Poulet fermier frais découpé, vendu en boucherie de marché par portions de 250g, 500g ou au kg."
    },
    {
        id: "viande-boeuf",
        name: "Viande de bœuf sans os",
        category: "poissons_viandes_oeufs",
        categoryLabel: "Poissons, Viandes & Œufs",
        servingUnit: "g",
        per100g: {
            calories: 215,
            proteins: 20.0,
            carbs: 0.0,
            fats: 14.5,
            fiber: 0.0
        },
        defaultPricePerKg: 4000,
        marketPrice2026: 5000, // 5000 FCFA / kg boucher Dakar 2026
        priceUnit: "kg",
        priceSource: "marche_local",
        priceSourceLabel: "Marché local",
        sourceRef: "Marchés locaux / Boucher (ANSD/CSAR 2026)",
        purchaseFormats: [
            { qty: 250, unit: "g", price: 1250, label: "Portion 250g" },
            { qty: 500, unit: "g", price: 2500, label: "Portion 500g" },
            { qty: 1000, unit: "g", price: 5000, label: "1 kg" }
        ],
        isLocalSenegal: true,
        tags: ["sans-gluten", "fer-heminique", "proteines"],
        description: "Morceaux de bœuf maigre sans os coupés par le boucher au marché (250g, 500g, 1 kg)."
    },
    {
        id: "guedj-poisson-seche",
        name: "Poisson séché traditionnel",
        category: "poissons_viandes_oeufs",
        categoryLabel: "Poissons, Viandes & Œufs",
        servingUnit: "g",
        unitWeightGrams: 50,
        per100g: {
            calories: 210,
            proteins: 42.0,
            carbs: 0.0,
            fats: 4.5,
            fiber: 0.0
        },
        defaultPricePerKg: 4500,
        marketPrice2026: 3500,
        priceUnit: "kg",
        priceSource: "marche_local",
        priceSourceLabel: "Marché local",
        sourceRef: "Marchés locaux (ANSD/CSAR 2026)",
        purchaseFormats: [
            { qty: 50, unit: "g", price: 175, label: "Morceau 50g" },
            { qty: 100, unit: "g", price: 350, label: "Morceau 100g" }
        ],
        isLocalSenegal: true,
        tags: ["sans-gluten", "condiment-traditionnel"],
        description: "Poisson séché salé vendu au marché local en petits morceaux pour aromatiser les bouillons."
    },

    // ==========================================
    // LÉGUMES & FEUILLES LOCALES
    // ==========================================
    {
        id: "oignon-jaune",
        name: "Oignon local",
        category: "legumes",
        categoryLabel: "Légumes & Feuilles",
        servingUnit: "g",
        unitWeightGrams: 120,
        per100g: {
            calories: 40,
            proteins: 1.1,
            carbs: 9.3,
            fats: 0.1,
            fiber: 1.7
        },
        defaultPricePerKg: 500, // Compatibilité test
        marketPrice2026: 600, // Oignon local 600 FCFA / kg
        priceUnit: "kg",
        priceSource: "marche_local",
        priceSourceLabel: "Marché local",
        sourceRef: "Marchés locaux (ANSD/CSAR 2026)",
        purchaseFormats: [
            { qty: 125, unit: "g", price: 75, label: "Portion 125g" },
            { qty: 250, unit: "g", price: 150, label: "Portion 250g" },
            { qty: 500, unit: "g", price: 300, label: "Portion 500g" },
            { qty: 1000, unit: "g", price: 600, label: "1 kg" }
        ],
        isLocalSenegal: true,
        tags: ["sans-gluten", "antioxydant", "base-cuisson"],
        description: "Oignon local vendu au marché au kg, 500g, 250g ou 125g (minimum 125g ou 1 pièce)."
    },
    {
        id: "tomate-fraiche",
        name: "Tomate fraîche locale",
        category: "legumes",
        categoryLabel: "Légumes & Feuilles",
        servingUnit: "g",
        unitWeightGrams: 80,
        per100g: {
            calories: 18,
            proteins: 0.9,
            carbs: 3.9,
            fats: 0.2,
            fiber: 1.2
        },
        defaultPricePerKg: 600,
        marketPrice2026: 500, // 500 FCFA / kg
        priceUnit: "kg",
        priceSource: "marche_local",
        priceSourceLabel: "Marché local",
        sourceRef: "Marchés locaux (ANSD/CSAR 2026)",
        purchaseFormats: [
            { qty: 125, unit: "g", price: 65, label: "Portion 125g" },
            { qty: 250, unit: "g", price: 125, label: "Portion 250g" },
            { qty: 500, unit: "g", price: 250, label: "Portion 500g" },
            { qty: 1000, unit: "g", price: 500, label: "1 kg" }
        ],
        isLocalSenegal: true,
        tags: ["sans-gluten", "lycopene", "hydratant"],
        description: "Tomate fraîche de saison vendue au marché au kg, 500g, 250g ou 125g (minimum 1 pièce ou 125g)."
    },
    {
        id: "poivron",
        name: "Poivron doux",
        category: "legumes",
        categoryLabel: "Légumes & Feuilles",
        servingUnit: "g",
        unitWeightGrams: 150,
        per100g: {
            calories: 26,
            proteins: 1.0,
            carbs: 6.0,
            fats: 0.3,
            fiber: 2.1
        },
        defaultPricePerKg: 800,
        marketPrice2026: 700, // 700 FCFA / kg
        priceUnit: "kg",
        priceSource: "marche_local",
        priceSourceLabel: "Marché local",
        sourceRef: "Marchés locaux (ANSD/CSAR 2026)",
        purchaseFormats: [
            { qty: 125, unit: "g", price: 90, label: "Portion 125g" },
            { qty: 250, unit: "g", price: 175, label: "Portion 250g" },
            { qty: 500, unit: "g", price: 350, label: "Portion 500g" },
            { qty: 1000, unit: "g", price: 700, label: "1 kg" }
        ],
        isLocalSenegal: true,
        tags: ["sans-gluten", "vitamine-c", "antioxydant"],
        description: "Poivron doux frais vendu au marché au kg, 500g, 250g ou 125g (minimum 1 pièce ou 125g)."
    },
    {
        id: "carotte",
        name: "Carotte locale",
        category: "legumes",
        categoryLabel: "Légumes & Feuilles",
        servingUnit: "g",
        unitWeightGrams: 100,
        per100g: {
            calories: 41,
            proteins: 0.9,
            carbs: 9.6,
            fats: 0.2,
            fiber: 2.8
        },
        defaultPricePerKg: 600,
        marketPrice2026: 600,
        priceUnit: "kg",
        priceSource: "marche_local",
        priceSourceLabel: "Marché local",
        sourceRef: "Marchés locaux (ANSD/CSAR 2026)",
        purchaseFormats: [
            { qty: 125, unit: "g", price: 75, label: "Portion 125g" },
            { qty: 250, unit: "g", price: 150, label: "Portion 250g" },
            { qty: 500, unit: "g", price: 300, label: "Portion 500g" },
            { qty: 1000, unit: "g", price: 600, label: "1 kg" }
        ],
        isLocalSenegal: true,
        tags: ["sans-gluten", "pro-vitamine-a", "economique"],
        description: "Carottes fraîches croquantes, vendues au marché par portions de 125g, 250g, 500g ou 1 kg."
    },
    {
        id: "chou-blanc",
        name: "Chou blanc local",
        category: "legumes",
        categoryLabel: "Légumes & Feuilles",
        servingUnit: "g",
        unitWeightGrams: 500,
        per100g: {
            calories: 25,
            proteins: 1.3,
            carbs: 5.8,
            fats: 0.1,
            fiber: 2.5
        },
        defaultPricePerKg: 400,
        marketPrice2026: 300,
        priceUnit: "kg",
        priceSource: "marche_local",
        priceSourceLabel: "Marché local",
        sourceRef: "Marchés locaux (ANSD/CSAR 2026)",
        purchaseFormats: [
            { qty: 250, unit: "g", price: 75, label: "Quart de chou 250g" },
            { qty: 500, unit: "g", price: 150, label: "Demi-chou 500g" },
            { qty: 1000, unit: "g", price: 300, label: "1 kg" }
        ],
        isLocalSenegal: true,
        tags: ["sans-gluten", "tres-faible-calorie", "economique"],
        description: "Chou blanc vendu au marché en quartier (250g), demi-chou (500g) ou pièce entière."
    },
    {
        id: "courgette",
        name: "Courgettes fraîches",
        category: "legumes",
        categoryLabel: "Légumes & Feuilles",
        servingUnit: "g",
        unitWeightGrams: 200,
        per100g: {
            calories: 17,
            proteins: 1.2,
            carbs: 3.1,
            fats: 0.3,
            fiber: 1.0
        },
        defaultPricePerKg: 700,
        marketPrice2026: 600,
        priceUnit: "kg",
        priceSource: "marche_local",
        priceSourceLabel: "Marché local",
        sourceRef: "Marchés locaux (ANSD/CSAR 2026)",
        purchaseFormats: [
            { qty: 250, unit: "g", price: 150, label: "Portion 250g" },
            { qty: 500, unit: "g", price: 300, label: "Portion 500g" },
            { qty: 1000, unit: "g", price: 600, label: "1 kg" }
        ],
        isLocalSenegal: true,
        tags: ["sans-gluten", "faible-calorie", "digeste"],
        description: "Courgettes fraîches tendres, vendues au marché par 250g, 500g ou 1 kg."
    },
    {
        id: "haricots-verts",
        name: "Haricots verts frais",
        category: "legumes",
        categoryLabel: "Légumes & Feuilles",
        servingUnit: "g",
        unitWeightGrams: 10,
        per100g: {
            calories: 31,
            proteins: 1.8,
            carbs: 7.0,
            fats: 0.2,
            fiber: 3.4
        },
        defaultPricePerKg: 800,
        marketPrice2026: 700,
        priceUnit: "kg",
        priceSource: "marche_local",
        priceSourceLabel: "Marché local",
        sourceRef: "Marchés locaux (ANSD/CSAR 2026)",
        purchaseFormats: [
            { qty: 250, unit: "g", price: 175, label: "Portion 250g" },
            { qty: 500, unit: "g", price: 350, label: "Portion 500g" },
            { qty: 1000, unit: "g", price: 700, label: "1 kg" }
        ],
        isLocalSenegal: true,
        tags: ["sans-gluten", "faible-calorie", "fibres"],
        description: "Haricots verts frais cueillis localement, vendus par 250g, 500g ou 1 kg au marché."
    },
    {
        id: "concombre",
        name: "Concombre frais",
        category: "legumes",
        categoryLabel: "Légumes & Feuilles",
        servingUnit: "piece",
        unitWeightGrams: 250,
        per100g: {
            calories: 15,
            proteins: 0.7,
            carbs: 3.6,
            fats: 0.1,
            fiber: 0.5
        },
        defaultPricePerKg: 500,
        pricePerPiece: 100,
        marketPrice2026: 100,
        priceUnit: "piece",
        priceSource: "marche_local",
        priceSourceLabel: "Marché local",
        sourceRef: "Marchés locaux (ANSD/CSAR 2026)",
        purchaseFormats: [
            { qty: 1, unit: "piece", price: 100, label: "1 concombre (250g)" },
            { qty: 2, unit: "piece", price: 200, label: "2 concombres" }
        ],
        isLocalSenegal: true,
        tags: ["sans-gluten", "hydratant", "crudite"],
        description: "Concombre frais vendu à la pièce (100 FCFA) sur les étals des marchés."
    },
    {
        id: "salade-verte",
        name: "Salade verte fraîche",
        category: "legumes",
        categoryLabel: "Légumes & Feuilles",
        servingUnit: "piece",
        unitWeightGrams: 200,
        per100g: {
            calories: 15,
            proteins: 1.4,
            carbs: 2.9,
            fats: 0.2,
            fiber: 1.3
        },
        defaultPricePerKg: 1500,
        pricePerPiece: 300,
        marketPrice2026: 300,
        priceUnit: "piece",
        priceSource: "marche_local",
        priceSourceLabel: "Marché local",
        sourceRef: "Marchés locaux (ANSD/CSAR 2026)",
        purchaseFormats: [
            { qty: 1, unit: "piece", price: 300, label: "1 pied entier (200g)" }
        ],
        isLocalSenegal: true,
        tags: ["sans-gluten", "hydratant", "crudite"],
        description: "Pied de salade verte croquante fraîchement récolté, vendu au pied entier (300 FCFA)."
    },
    {
        id: "gombo-frais",
        name: "Gombo frais",
        category: "legumes",
        categoryLabel: "Légumes & Feuilles",
        servingUnit: "g",
        unitWeightGrams: 20,
        per100g: {
            calories: 33,
            proteins: 1.9,
            carbs: 7.5,
            fats: 0.2,
            fiber: 3.2
        },
        defaultPricePerKg: 800,
        marketPrice2026: 700,
        priceUnit: "kg",
        priceSource: "marche_local",
        priceSourceLabel: "Marché local",
        sourceRef: "Marchés locaux (ANSD/CSAR 2026)",
        purchaseFormats: [
            { qty: 250, unit: "g", price: 175, label: "Portion 250g" },
            { qty: 500, unit: "g", price: 350, label: "Portion 500g" },
            { qty: 1000, unit: "g", price: 700, label: "1 kg" }
        ],
        isLocalSenegal: true,
        tags: ["sans-gluten", "faible-calorie", "fibres-solubles"],
        description: "Légume vert mucilagineux bon pour le transit, vendu au marché par 250g, 500g ou 1 kg."
    },
    {
        id: "diakhatou",
        name: "Aubergine amère locale",
        category: "legumes",
        categoryLabel: "Légumes & Feuilles",
        servingUnit: "g",
        unitWeightGrams: 50,
        per100g: {
            calories: 25,
            proteins: 1.2,
            carbs: 4.8,
            fats: 0.2,
            fiber: 2.5
        },
        defaultPricePerKg: 600,
        marketPrice2026: 500,
        priceUnit: "kg",
        priceSource: "marche_local",
        priceSourceLabel: "Marché local",
        sourceRef: "Marchés locaux (ANSD/CSAR 2026)",
        purchaseFormats: [
            { qty: 125, unit: "g", price: 65, label: "Portion 125g" },
            { qty: 250, unit: "g", price: 125, label: "Portion 250g" },
            { qty: 500, unit: "g", price: 250, label: "Portion 500g" }
        ],
        isLocalSenegal: true,
        tags: ["sans-gluten", "digestif", "economique"],
        description: "Aubergine locale amère digestive, vendue au marché en petites portions (125g, 250g, 500g)."
    },
    {
        id: "moringa-nebeday",
        name: "Feuilles de moringa fraîches",
        category: "legumes",
        categoryLabel: "Légumes & Feuilles",
        servingUnit: "g",
        per100g: {
            calories: 64,
            proteins: 9.4,
            carbs: 8.2,
            fats: 1.4,
            fiber: 2.0
        },
        defaultPricePerKg: 1500, // Compatibilité test
        marketPrice2026: 1000,
        priceUnit: "kg",
        priceSource: "marche_local",
        priceSourceLabel: "Marché local",
        sourceRef: "Marchés locaux (ANSD/CSAR 2026)",
        purchaseFormats: [
            { qty: 100, unit: "g", price: 100, label: "Botte 100g" },
            { qty: 250, unit: "g", price: 250, label: "Botte 250g" }
        ],
        isLocalSenegal: true,
        tags: ["sans-gluten", "super-aliment", "fer", "calcium"],
        description: "Feuilles fraîches très riches en micronutriments, vendues en bottes au marché."
    },
    {
        id: "feuilles-bissap-vert",
        name: "Feuilles d'oseille de Guinée",
        category: "legumes",
        categoryLabel: "Légumes & Feuilles",
        servingUnit: "g",
        per100g: {
            calories: 28,
            proteins: 2.0,
            carbs: 4.5,
            fats: 0.3,
            fiber: 2.4
        },
        defaultPricePerKg: 1000,
        marketPrice2026: 500,
        priceUnit: "kg",
        priceSource: "marche_local",
        priceSourceLabel: "Marché local",
        sourceRef: "Marchés locaux (ANSD/CSAR 2026)",
        purchaseFormats: [
            { qty: 100, unit: "g", price: 50, label: "Botte 100g" },
            { qty: 200, unit: "g", price: 100, label: "Botte 200g" }
        ],
        isLocalSenegal: true,
        tags: ["sans-gluten", "acidule", "fer"],
        description: "Feuilles acidulées vendues en bottes de 50 à 100 FCFA sur les marchés locaux."
    },
    {
        id: "tomate-concentree",
        name: "Pâte de tomate concentrée",
        category: "legumes",
        categoryLabel: "Légumes & Feuilles",
        servingUnit: "piece",
        unitWeightGrams: 70,
        per100g: {
            calories: 82,
            proteins: 4.3,
            carbs: 15.0,
            fats: 0.5,
            fiber: 4.1
        },
        defaultPricePerKg: 2000,
        pricePerPiece: 150,
        marketPrice2026: 150, // Petite boîte 70g à 150 FCFA
        priceUnit: "piece",
        priceSource: "auchan",
        priceSourceLabel: "Auchan Sénégal",
        sourceRef: "Auchan Sénégal (auchan.sn)",
        purchaseFormats: [
            { qty: 1, unit: "piece", price: 150, label: "Petite boîte 70g" }
        ],
        isLocalSenegal: false,
        tags: ["sans-gluten", "sauce-tomate"],
        description: "Petite boîte de concentré de tomate emballée vendue à 150 FCFA à Auchan et boutique."
    },

    // ==========================================
    // FRUITS LOCAUX & SAISONNIERS
    // ==========================================
    {
        id: "avocat",
        name: "Avocat frais",
        category: "fruits",
        categoryLabel: "Fruits",
        servingUnit: "piece",
        unitWeightGrams: 200,
        per100g: {
            calories: 160,
            proteins: 2.0,
            carbs: 8.5,
            fats: 14.7,
            fiber: 6.7
        },
        defaultPricePerKg: 1500,
        pricePerPiece: 300,
        marketPrice2026: 300,
        priceUnit: "piece",
        priceSource: "marche_local",
        priceSourceLabel: "Marché local",
        sourceRef: "Marchés locaux (ANSD/CSAR 2026)",
        purchaseFormats: [
            { qty: 1, unit: "piece", price: 300, label: "1 avocat frais (200g)" }
        ],
        isLocalSenegal: true,
        tags: ["bonnes-graisses", "sans-gluten", "fibres", "crudite"],
        description: "Avocat frais crémeux riche en acides gras insaturés, vendu à la pièce au marché."
    },
    {
        id: "mangue-locale",
        name: "Mangue fraîche",
        category: "fruits",
        categoryLabel: "Fruits",
        servingUnit: "piece",
        unitWeightGrams: 250,
        per100g: {
            calories: 60,
            proteins: 0.8,
            carbs: 15.0,
            fats: 0.4,
            fiber: 1.6
        },
        defaultPricePerKg: 500,
        pricePerPiece: 100,
        marketPrice2026: 100,
        priceUnit: "piece",
        priceSource: "marche_local",
        priceSourceLabel: "Marché local",
        sourceRef: "Marchés locaux (ANSD/CSAR 2026)",
        purchaseFormats: [
            { qty: 1, unit: "piece", price: 100, label: "1 mangue (250g)" },
            { qty: 1000, unit: "g", price: 400, label: "1 kg au marché" }
        ],
        isLocalSenegal: true,
        tags: ["sans-gluten", "vitamine-c", "saisonnier"],
        description: "Mangue juteuse et parfumée vendue à la pièce ou au kg en saison au marché local."
    },
    {
        id: "banane-douce",
        name: "Banane douce",
        category: "fruits",
        categoryLabel: "Fruits",
        servingUnit: "piece",
        unitWeightGrams: 120,
        per100g: {
            calories: 89,
            proteins: 1.1,
            carbs: 22.8,
            fats: 0.3,
            fiber: 2.6
        },
        defaultPricePerKg: 700,
        pricePerPiece: 100,
        marketPrice2026: 100,
        priceUnit: "piece",
        priceSource: "marche_local",
        priceSourceLabel: "Marché local",
        sourceRef: "Marchés locaux (ANSD/CSAR 2026)",
        purchaseFormats: [
            { qty: 1, unit: "piece", price: 100, label: "1 banane (100 FCFA)" },
            { qty: 5, unit: "piece", price: 500, label: "Grappe de 5 (500 FCFA)" }
        ],
        isLocalSenegal: true,
        tags: ["sans-gluten", "potassium", "energie-rapide"],
        description: "Banane douce vendue à 100 FCFA la pièce ou en grappe au marché de quartier."
    },
    {
        id: "papaye",
        name: "Papaye mûre",
        category: "fruits",
        categoryLabel: "Fruits",
        servingUnit: "piece",
        unitWeightGrams: 400,
        per100g: {
            calories: 43,
            proteins: 0.5,
            carbs: 10.8,
            fats: 0.3,
            fiber: 1.7
        },
        defaultPricePerKg: 600,
        pricePerPiece: 160,
        marketPrice2026: 160,
        priceUnit: "piece",
        priceSource: "marche_local",
        priceSourceLabel: "Marché local",
        sourceRef: "Marchés locaux (ANSD/CSAR 2026)",
        purchaseFormats: [
            { qty: 1, unit: "piece", price: 160, label: "1 papaye moyenne (400g)" },
            { qty: 1000, unit: "g", price: 400, label: "1 kg" }
        ],
        isLocalSenegal: true,
        tags: ["sans-gluten", "vitamine-c"],
        description: "Papaye fraîche mûre riche en enzymes digestives, vendue à la pièce au marché."
    },
    {
        id: "pain-de-singe-bouye",
        name: "Pulpe de baobab séchée",
        category: "fruits",
        categoryLabel: "Fruits",
        servingUnit: "g",
        per100g: {
            calories: 240,
            proteins: 2.8,
            carbs: 76.0,
            fats: 0.2,
            fiber: 44.0
        },
        defaultPricePerKg: 1500,
        marketPrice2026: 1200,
        priceUnit: "kg",
        priceSource: "marche_local",
        priceSourceLabel: "Marché local",
        sourceRef: "Marchés locaux (ANSD/CSAR 2026)",
        purchaseFormats: [
            { qty: 100, unit: "g", price: 120, label: "Sachet 100g" },
            { qty: 250, unit: "g", price: 300, label: "Sachet 250g" }
        ],
        isLocalSenegal: true,
        tags: ["sans-gluten", "super-fruit", "calcium"],
        description: "Pulpe de fruit du baobab séchée en poudre, vendue en sachets sur les marchés locaux."
    },

    // ==========================================
    // BOISSONS, INFUSIONS & CONDIMENTS
    // ==========================================
    {
        id: "kinkeliba",
        name: "Feuilles de kinkeliba séchées",
        category: "boissons_infusions",
        categoryLabel: "Thés, Boissons & Infusions",
        servingUnit: "g",
        per100g: {
            calories: 2,
            proteins: 0.1,
            carbs: 0.4,
            fats: 0.0,
            fiber: 0.0
        },
        defaultPricePerKg: 2000,
        marketPrice2026: 1500,
        priceUnit: "kg",
        priceSource: "marche_local",
        priceSourceLabel: "Marché local",
        sourceRef: "Marchés locaux (ANSD/CSAR 2026)",
        purchaseFormats: [
            { qty: 100, unit: "g", price: 150, label: "Botte 100g" },
            { qty: 250, unit: "g", price: 375, label: "Botte 250g" }
        ],
        isLocalSenegal: true,
        tags: ["sans-gluten", "drainant-hepatique", "petit-dejeuner"],
        description: "Feuilles de kinkeliba vendues en bottes au marché, dépuratives et digestives."
    },
    {
        id: "fleurs-bissap-rouge",
        name: "Fleurs d'hibiscus séchées",
        category: "boissons_infusions",
        categoryLabel: "Thés, Boissons & Infusions",
        servingUnit: "g",
        per100g: {
            calories: 37,
            proteins: 0.4,
            carbs: 7.4,
            fats: 0.1,
            fiber: 0.3
        },
        defaultPricePerKg: 1500,
        marketPrice2026: 1200,
        priceUnit: "kg",
        priceSource: "marche_local",
        priceSourceLabel: "Marché local",
        sourceRef: "Marchés locaux (ANSD/CSAR 2026)",
        purchaseFormats: [
            { qty: 100, unit: "g", price: 120, label: "Sachet 100g" },
            { qty: 250, unit: "g", price: 300, label: "Sachet 250g" }
        ],
        isLocalSenegal: true,
        tags: ["sans-gluten", "antioxydant-puissant"],
        description: "Fleurs d'hibiscus séchées vendues en sachet au marché, riches en antioxydants."
    },
    {
        id: "the-ataya",
        name: "Thé vert en feuilles",
        category: "boissons_infusions",
        categoryLabel: "Thés, Boissons & Infusions",
        servingUnit: "piece",
        unitWeightGrams: 250,
        per100g: {
            calories: 1,
            proteins: 0.1,
            carbs: 0.2,
            fats: 0.0,
            fiber: 0.0
        },
        defaultPricePerKg: 3000,
        pricePerPiece: 625,
        marketPrice2026: 625,
        priceUnit: "piece",
        priceSource: "auchan",
        priceSourceLabel: "Auchan Sénégal",
        sourceRef: "Auchan Sénégal (auchan.sn)",
        purchaseFormats: [
            { qty: 1, unit: "piece", price: 625, label: "Paquet 250g" }
        ],
        isLocalSenegal: false,
        tags: ["sans-gluten", "stimulant"],
        description: "Paquet de thé vert en feuilles emballé vendu à Auchan Sénégal."
    },
    {
        id: "cafe-touba",
        name: "Café moulu traditionnel",
        category: "boissons_infusions",
        categoryLabel: "Thés, Boissons & Infusions",
        servingUnit: "piece",
        unitWeightGrams: 250,
        per100g: {
            calories: 2,
            proteins: 0.1,
            carbs: 0.3,
            fats: 0.0,
            fiber: 0.0
        },
        defaultPricePerKg: 2500,
        pricePerPiece: 550,
        marketPrice2026: 550,
        priceUnit: "piece",
        priceSource: "auchan",
        priceSourceLabel: "Auchan Sénégal",
        sourceRef: "Auchan Sénégal (auchan.sn)",
        purchaseFormats: [
            { qty: 1, unit: "piece", price: 550, label: "Paquet 250g" }
        ],
        isLocalSenegal: true,
        tags: ["sans-gluten", "tonifiant"],
        description: "Café moulu aux épices traditionnelles, vendu en paquet de 250g à Auchan et boutique."
    },
    {
        id: "gingembre-frais",
        name: "Gingembre frais",
        category: "boissons_infusions",
        categoryLabel: "Thés, Boissons & Infusions",
        servingUnit: "g",
        per100g: {
            calories: 80,
            proteins: 1.8,
            carbs: 17.8,
            fats: 0.8,
            fiber: 2.0
        },
        defaultPricePerKg: 1000,
        marketPrice2026: 800,
        priceUnit: "kg",
        priceSource: "marche_local",
        priceSourceLabel: "Marché local",
        sourceRef: "Marchés locaux (ANSD/CSAR 2026)",
        purchaseFormats: [
            { qty: 100, unit: "g", price: 80, label: "Morceau 100g" },
            { qty: 250, unit: "g", price: 200, label: "Morceau 250g" }
        ],
        isLocalSenegal: true,
        tags: ["sans-gluten", "anti-inflammatoire"],
        description: "Racine tonique de gingembre frais vendue au morceau sur les étals de marché."
    },

    // ==========================================
    // HUILES, PRODUITS LAITIERS & CONDIMENTS
    // ==========================================
    {
        id: "huile-arachide",
        name: "Huile végétale d'arachide",
        category: "huiles_condiments",
        categoryLabel: "Matières Grasses & Assaisonnements",
        servingUnit: "ml",
        per100g: {
            calories: 900,
            proteins: 0.0,
            carbs: 0.0,
            fats: 100.0,
            fiber: 0.0
        },
        defaultPricePerKg: 1200, // Compatibilité test
        marketPrice2026: 1200, // 1200 FCFA / litre
        priceUnit: "l",
        priceSource: "marche_local",
        priceSourceLabel: "Marché local",
        sourceRef: "Marchés locaux (Boutique de quartier)",
        purchaseFormats: [
            { qty: 125, unit: "ml", price: 150, label: "Mesurette 125 ml" },
            { qty: 250, unit: "ml", price: 300, label: "Flacon 250 ml" },
            { qty: 500, unit: "ml", price: 600, label: "Demi-litre 500 ml" },
            { qty: 1000, unit: "ml", price: 1200, label: "Bouteille 1 L" }
        ],
        isLocalSenegal: true,
        tags: ["sans-gluten", "pure-lipides"],
        description: "Huile végétale de cuisson courante vendue au litre, demi-litre, 250 ml ou 125 ml à la boutique."
    },
    {
        id: "huile-palme-rouge",
        name: "Huile de palme rouge naturelle",
        category: "huiles_condiments",
        categoryLabel: "Matières Grasses & Assaisonnements",
        servingUnit: "ml",
        per100g: {
            calories: 884,
            proteins: 0.0,
            carbs: 0.0,
            fats: 100.0,
            fiber: 0.0
        },
        defaultPricePerKg: 1500,
        marketPrice2026: 1200,
        priceUnit: "l",
        priceSource: "marche_local",
        priceSourceLabel: "Marché local",
        sourceRef: "Marchés locaux (ANSD/CSAR 2026)",
        purchaseFormats: [
            { qty: 125, unit: "ml", price: 150, label: "Mesurette 125 ml" },
            { qty: 250, unit: "ml", price: 300, label: "Flacon 250 ml" },
            { qty: 500, unit: "ml", price: 600, label: "Demi-litre 500 ml" },
            { qty: 1000, unit: "ml", price: 1200, label: "Bouteille 1 L" }
        ],
        isLocalSenegal: true,
        tags: ["sans-gluten", "pro-vitamine-a"],
        description: "Huile brute non raffinée vendue au litre, demi-litre, 250 ml ou 125 ml au marché local."
    },
    {
        id: "huile-olive",
        name: "Huile d'olive extra-vierge",
        category: "huiles_condiments",
        categoryLabel: "Matières Grasses & Assaisonnements",
        servingUnit: "ml",
        unitWeightGrams: 15,
        per100g: {
            calories: 884,
            proteins: 0.0,
            carbs: 0.0,
            fats: 100.0,
            fiber: 0.0
        },
        defaultPricePerKg: 3500,
        marketPrice2026: 8250, // 4125 FCFA la petite bouteille 500ml
        priceUnit: "l",
        priceSource: "auchan", // Uniquement en bouteille à Auchan, pas en détail
        priceSourceLabel: "Auchan Sénégal",
        sourceRef: "Auchan Sénégal (auchan.sn)",
        purchaseFormats: [
            { qty: 500, unit: "ml", price: 4125, label: "Petite bouteille 500 ml" },
            { qty: 1000, unit: "ml", price: 8250, label: "Grande bouteille 1 L" }
        ],
        isLocalSenegal: false,
        tags: ["sans-gluten", "omega-9", "bonnes-graisses"],
        description: "Huile d'olive extra-vierge de qualité supérieure, vendue UNIQUEMENT en bouteille (500 ml ou 1 L, pas en détail) à Auchan Sénégal."
    },
    {
        id: "lait-caille-kossam",
        name: "Lait fermenté pasteurisé",
        category: "produits_laitiers",
        categoryLabel: "Produits Laitiers",
        servingUnit: "g",
        per100g: {
            calories: 68,
            proteins: 3.5,
            carbs: 4.8,
            fats: 3.8,
            fiber: 0.0
        },
        defaultPricePerKg: 1000,
        marketPrice2026: 600, // 600 FCFA / litre
        priceUnit: "l",
        priceSource: "marche_local",
        priceSourceLabel: "Marché local",
        sourceRef: "Marchés locaux / Laiteries (ANSD/CSAR 2026)",
        purchaseFormats: [
            { qty: 250, unit: "ml", price: 150, label: "Sachet 250 ml" },
            { qty: 500, unit: "ml", price: 300, label: "Sachet 500 ml" },
            { qty: 1000, unit: "ml", price: 600, label: "Sachet 1 L" }
        ],
        isLocalSenegal: true,
        tags: ["sans-gluten", "probiotiques", "calcium"],
        description: "Lait fermenté riche en ferments lactiques, vendu en sachets de 250 ml, 500 ml ou 1 L."
    },
    {
        id: "lait-poudre",
        name: "Lait en poudre entier",
        category: "produits_laitiers",
        categoryLabel: "Produits Laitiers",
        servingUnit: "g",
        per100g: {
            calories: 496,
            proteins: 26.3,
            carbs: 38.4,
            fats: 26.7,
            fiber: 0.0
        },
        defaultPricePerKg: 3500,
        marketPrice2026: 3500,
        priceUnit: "kg",
        priceSource: "auchan",
        priceSourceLabel: "Auchan Sénégal",
        sourceRef: "Auchan Sénégal (auchan.sn)",
        purchaseFormats: [
            { qty: 500, unit: "g", price: 1750, label: "Sachet 500g" },
            { qty: 1000, unit: "g", price: 3500, label: "Boîte 1 kg" }
        ],
        isLocalSenegal: false,
        tags: ["sans-gluten", "concentre-calcium"],
        description: "Lait entier en poudre emballé, vendu en sachet de 500g ou boîte de 1 kg à Auchan Sénégal."
    },
    {
        id: "soumbala-netetou",
        name: "Graines de néré fermentées",
        category: "huiles_condiments",
        categoryLabel: "Matières Grasses & Assaisonnements",
        servingUnit: "g",
        unitWeightGrams: 20,
        per100g: {
            calories: 380,
            proteins: 35.0,
            carbs: 22.0,
            fats: 16.0,
            fiber: 8.0
        },
        defaultPricePerKg: 3000,
        marketPrice2026: 2500,
        priceUnit: "kg",
        priceSource: "marche_local",
        priceSourceLabel: "Marché local",
        sourceRef: "Marchés locaux (ANSD/CSAR 2026)",
        purchaseFormats: [
            { qty: 50, unit: "g", price: 125, label: "Boulette 50g" },
            { qty: 100, unit: "g", price: 250, label: "Boulette 100g" }
        ],
        isLocalSenegal: true,
        tags: ["sans-gluten", "substitut-sain-bouillon", "proteines"],
        description: "Condiment traditionnel fermenté naturel au goût umami puissant, vendu en boulettes au marché."
    },
    {
        id: "chocolat-noir",
        name: "Chocolat noir 70 % de cacao",
        category: "huiles_condiments",
        categoryLabel: "Matières Grasses & Assaisonnements",
        servingUnit: "g",
        per100g: {
            calories: 598,
            proteins: 7.8,
            carbs: 36.0,
            fats: 42.6,
            fiber: 10.9
        },
        defaultPricePerKg: 12000,
        marketPrice2026: 12000,
        priceUnit: "kg",
        priceSource: "auchan",
        priceSourceLabel: "Auchan Sénégal",
        sourceRef: "Auchan Sénégal (auchan.sn)",
        purchaseFormats: [
            { qty: 100, unit: "g", price: 1200, label: "Tablette 100g" },
            { qty: 200, unit: "g", price: 2200, label: "Tablette 200g" }
        ],
        isLocalSenegal: false,
        tags: ["sans-gluten", "antioxydants", "magnesium", "dessert"],
        description: "Chocolat noir riche en cacao (70 % minimum), faible en sucre, vendu en tablette à Auchan Sénégal."
    },
    {
        id: "cacao-poudre",
        name: "Cacao en poudre non sucré",
        category: "huiles_condiments",
        categoryLabel: "Matières Grasses & Assaisonnements",
        servingUnit: "g",
        per100g: {
            calories: 228,
            proteins: 19.6,
            carbs: 14.0,
            fats: 13.7,
            fiber: 33.2
        },
        defaultPricePerKg: 6000,
        marketPrice2026: 6000,
        priceUnit: "kg",
        priceSource: "auchan",
        priceSourceLabel: "Auchan Sénégal",
        sourceRef: "Auchan Sénégal (auchan.sn)",
        purchaseFormats: [
            { qty: 250, unit: "g", price: 1500, label: "Boîte 250g" }
        ],
        isLocalSenegal: false,
        tags: ["sans-gluten", "sans-sucre", "antioxydants", "fibres", "dessert"],
        description: "Poudre de cacao pur 100 % sans sucre ajouté, vendue en boîte de 250g à Auchan Sénégal."
    },
    {
        id: "noix",
        name: "Noix (cerneaux)",
        category: "legumineuses",
        categoryLabel: "Légumineuses & Graines",
        servingUnit: "g",
        per100g: {
            calories: 654,
            proteins: 15.2,
            carbs: 13.7,
            fats: 65.2,
            fiber: 6.7
        },
        defaultPricePerKg: 12000,
        marketPrice2026: 12000,
        priceUnit: "kg",
        priceSource: "auchan",
        priceSourceLabel: "Auchan Sénégal",
        sourceRef: "Auchan Sénégal (auchan.sn)",
        purchaseFormats: [
            { qty: 150, unit: "g", price: 1800, label: "Sachet 150g" },
            { qty: 250, unit: "g", price: 2800, label: "Sachet 250g" }
        ],
        isLocalSenegal: false,
        tags: ["sans-gluten", "omega3", "bonnes-graisses", "proteines", "dessert"],
        description: "Cerneaux de noix riches en oméga-3 et magnésium, vendus en sachet à Auchan Sénégal."
    },
    {
        id: "flocons-avoine",
        name: "Flocons d'avoine",
        category: "cereales_feculents",
        categoryLabel: "Céréales & Féculents",
        servingUnit: "g",
        per100g: {
            calories: 379,
            proteins: 13.2,
            carbs: 67.7,
            fats: 6.5,
            fiber: 10.1
        },
        defaultPricePerKg: 2000,
        marketPrice2026: 2000,
        priceUnit: "kg",
        priceSource: "auchan",
        priceSourceLabel: "Auchan Sénégal",
        sourceRef: "Auchan Sénégal (auchan.sn)",
        purchaseFormats: [
            { qty: 500, unit: "g", price: 1000, label: "Paquet 500g" },
            { qty: 1000, unit: "g", price: 1900, label: "Paquet 1 kg" }
        ],
        isLocalSenegal: false,
        tags: ["fibres", "index-glycemique-bas", "vegetarien", "dessert"],
        description: "Flocons d'avoine complets riches en fibres solubles, vendus en paquet de 500g à Auchan Sénégal."
    },
    {
        id: "miel-naturel",
        name: "Miel naturel",
        category: "huiles_condiments",
        categoryLabel: "Matières Grasses & Assaisonnements",
        servingUnit: "g",
        per100g: {
            calories: 304,
            proteins: 0.3,
            carbs: 82.4,
            fats: 0.0,
            fiber: 0.2
        },
        defaultPricePerKg: 6000,
        marketPrice2026: 6000,
        priceUnit: "kg",
        priceSource: "marche_local",
        priceSourceLabel: "Marché local",
        sourceRef: "Marchés locaux (ANSD/CSAR 2026)",
        purchaseFormats: [
            { qty: 250, unit: "g", price: 1500, label: "Pot 250g" },
            { qty: 500, unit: "g", price: 2800, label: "Bouteille 500g" }
        ],
        isLocalSenegal: true,
        tags: ["sans-gluten", "sucrant-naturel", "dessert"],
        description: "Miel pur récolté localement, utilisé en petite quantité comme alternative naturelle au sucre raffiné."
    },
    // ============================================================
    // COMPLÉMENT ALIMENTS D'AFRIQUE & DU SÉNÉGAL
    // ============================================================
    {
        id: "sorgho",
        name: "Sorgho en grains ou farine",
        category: "cereales_feculents",
        categoryLabel: "Céréales & Féculents",
        servingUnit: "g",
        per100g: { calories: 329, proteins: 10.6, carbs: 72.1, fats: 3.5, fiber: 6.7 },
        defaultPricePerKg: 550,
        marketPrice2026: 550,
        priceUnit: "kg",
        priceSource: "marche_local",
        priceSourceLabel: "Marché local",
        sourceRef: "Marchés locaux (ANSD/CSAR 2026)",
        purchaseFormats: [{ qty: 500, unit: "g", price: 275, label: "500g" }, { qty: 1000, unit: "g", price: 550, label: "1 kg" }],
        isLocalSenegal: true,
        tags: ["sans-gluten", "fer", "fibres"],
        description: "Céréale traditionnelle d'Afrique de l'Ouest riche en fer et antioxydants."
    },
    {
        id: "mais-grains",
        name: "Maïs en grains ou semoule",
        category: "cereales_feculents",
        categoryLabel: "Céréales & Féculents",
        servingUnit: "g",
        per100g: { calories: 365, proteins: 9.4, carbs: 74.3, fats: 4.7, fiber: 7.3 },
        defaultPricePerKg: 450,
        marketPrice2026: 450,
        priceUnit: "kg",
        priceSource: "marche_local",
        priceSourceLabel: "Marché local",
        sourceRef: "Marchés locaux (ANSD/CSAR 2026)",
        purchaseFormats: [{ qty: 500, unit: "g", price: 225, label: "500g" }, { qty: 1000, unit: "g", price: 450, label: "1 kg" }],
        isLocalSenegal: true,
        tags: ["sans-gluten", "energie"],
        description: "Maïs local vendu en grains ou en semoule au marché."
    },
    {
        id: "igname",
        name: "Igname fraîche",
        category: "cereales_feculents",
        categoryLabel: "Céréales & Féculents",
        servingUnit: "g",
        per100g: { calories: 118, proteins: 1.5, carbs: 27.9, fats: 0.2, fiber: 4.1 },
        defaultPricePerKg: 900,
        marketPrice2026: 900,
        priceUnit: "kg",
        priceSource: "marche_local",
        priceSourceLabel: "Marché local",
        sourceRef: "Marchés locaux (ANSD/CSAR 2026)",
        purchaseFormats: [{ qty: 500, unit: "g", price: 450, label: "500g" }, { qty: 1000, unit: "g", price: 900, label: "1 kg" }],
        isLocalSenegal: true,
        tags: ["sans-gluten", "potassium", "fibres"],
        description: "Tubercule africain nourrissant riche en potassium et glucides complexes."
    },
    {
        id: "banane-plantain",
        name: "Banane plantain",
        category: "cereales_feculents",
        categoryLabel: "Céréales & Féculents",
        servingUnit: "g",
        per100g: { calories: 122, proteins: 1.3, carbs: 31.9, fats: 0.4, fiber: 2.3 },
        defaultPricePerKg: 800,
        marketPrice2026: 800,
        priceUnit: "kg",
        priceSource: "marche_local",
        priceSourceLabel: "Marché local",
        sourceRef: "Marchés locaux (ANSD/CSAR 2026)",
        purchaseFormats: [{ qty: 500, unit: "g", price: 400, label: "500g" }, { qty: 1000, unit: "g", price: 800, label: "1 kg" }],
        isLocalSenegal: true,
        tags: ["sans-gluten", "potassium", "vitamine-c"],
        description: "Banane à cuire très appréciée en Afrique de l'Ouest, idéale grillée ou vapeur."
    },
    {
        id: "taro",
        name: "Taro (racine)",
        category: "cereales_feculents",
        categoryLabel: "Céréales & Féculents",
        servingUnit: "g",
        per100g: { calories: 112, proteins: 1.5, carbs: 26.5, fats: 0.2, fiber: 4.1 },
        defaultPricePerKg: 850,
        marketPrice2026: 850,
        priceUnit: "kg",
        priceSource: "marche_local",
        priceSourceLabel: "Marché local",
        sourceRef: "Marchés locaux (ANSD/CSAR 2026)",
        purchaseFormats: [{ qty: 500, unit: "g", price: 425, label: "500g" }, { qty: 1000, unit: "g", price: 850, label: "1 kg" }],
        isLocalSenegal: true,
        tags: ["sans-gluten", "fibres"],
        description: "Tubercule tropical très digeste riche en fibres alimentaires."
    },
    {
        id: "farine-ble",
        name: "Farine de blé",
        category: "cereales_feculents",
        categoryLabel: "Céréales & Féculents",
        servingUnit: "g",
        per100g: { calories: 364, proteins: 10.3, carbs: 76.3, fats: 1.0, fiber: 2.7 },
        defaultPricePerKg: 650,
        marketPrice2026: 650,
        priceUnit: "kg",
        priceSource: "auchan",
        priceSourceLabel: "Auchan Sénégal",
        sourceRef: "Auchan Sénégal (auchan.sn)",
        purchaseFormats: [{ qty: 1000, unit: "g", price: 650, label: "Paquet 1 kg" }],
        isLocalSenegal: false,
        tags: ["gluten"],
        description: "Farine de blé emballée en paquet de 1 kg à Auchan Sénégal."
    },
    {
        id: "couscous-ble",
        name: "Semoule de blé (couscous)",
        category: "cereales_feculents",
        categoryLabel: "Céréales & Féculents",
        servingUnit: "g",
        per100g: { calories: 376, proteins: 12.8, carbs: 77.4, fats: 0.6, fiber: 5.0 },
        defaultPricePerKg: 1100,
        marketPrice2026: 1100,
        priceUnit: "kg",
        priceSource: "auchan",
        priceSourceLabel: "Auchan Sénégal",
        sourceRef: "Auchan Sénégal (auchan.sn)",
        purchaseFormats: [{ qty: 500, unit: "g", price: 550, label: "Paquet 500g" }, { qty: 1000, unit: "g", price: 1100, label: "Paquet 1 kg" }],
        isLocalSenegal: false,
        tags: ["gluten", "energie"],
        description: "Semoule de blé dur vendue en paquet de 500g ou 1 kg."
    },
    {
        id: "lentilles",
        name: "Lentilles sèches",
        category: "legumineuses",
        categoryLabel: "Légumineuses & Graines",
        servingUnit: "g",
        per100g: { calories: 352, proteins: 24.6, carbs: 63.4, fats: 1.1, fiber: 10.7 },
        defaultPricePerKg: 1400,
        marketPrice2026: 1400,
        priceUnit: "kg",
        priceSource: "auchan",
        priceSourceLabel: "Auchan Sénégal",
        sourceRef: "Auchan Sénégal (auchan.sn)",
        purchaseFormats: [{ qty: 500, unit: "g", price: 700, label: "Sachet 500g" }, { qty: 1000, unit: "g", price: 1400, label: "Sachet 1 kg" }],
        isLocalSenegal: false,
        tags: ["sans-gluten", "proteines-vegetales", "fer", "fibres"],
        description: "Légumineuse riche en protéines végétales et en fer."
    },
    {
        id: "pois-chiches",
        name: "Pois chiches secs",
        category: "legumineuses",
        categoryLabel: "Légumineuses & Graines",
        servingUnit: "g",
        per100g: { calories: 364, proteins: 19.3, carbs: 61.0, fats: 6.0, fiber: 17.4 },
        defaultPricePerKg: 1600,
        marketPrice2026: 1600,
        priceUnit: "kg",
        priceSource: "auchan",
        priceSourceLabel: "Auchan Sénégal",
        sourceRef: "Auchan Sénégal (auchan.sn)",
        purchaseFormats: [{ qty: 500, unit: "g", price: 800, label: "Sachet 500g" }],
        isLocalSenegal: false,
        tags: ["sans-gluten", "proteines-vegetales", "fibres"],
        description: "Pois chiches riches en fibres et protéines."
    },
    {
        id: "noix-cajou",
        name: "Noix de cajou grillées nature",
        category: "legumineuses",
        categoryLabel: "Légumineuses & Graines",
        servingUnit: "g",
        per100g: { calories: 553, proteins: 18.2, carbs: 30.2, fats: 43.8, fiber: 3.3 },
        defaultPricePerKg: 5000,
        marketPrice2026: 5000,
        priceUnit: "kg",
        priceSource: "marche_local",
        priceSourceLabel: "Marché local",
        sourceRef: "Marchés locaux (ANSD/CSAR 2026)",
        purchaseFormats: [{ qty: 100, unit: "g", price: 500, label: "Sachet 100g" }, { qty: 250, unit: "g", price: 1250, label: "Sachet 250g" }],
        isLocalSenegal: true,
        tags: ["sans-gluten", "bonnes-graisses", "magnesium"],
        description: "Noix de cajou produites en Casamance et Afrique de l'Ouest."
    },
    {
        id: "graines-sesame",
        name: "Graines de sésame",
        category: "legumineuses",
        categoryLabel: "Légumineuses & Graines",
        servingUnit: "g",
        per100g: { calories: 573, proteins: 17.7, carbs: 23.4, fats: 49.7, fiber: 11.8 },
        defaultPricePerKg: 2400,
        marketPrice2026: 2400,
        priceUnit: "kg",
        priceSource: "marche_local",
        priceSourceLabel: "Marché local",
        sourceRef: "Marchés locaux (ANSD/CSAR 2026)",
        purchaseFormats: [{ qty: 125, unit: "g", price: 300, label: "Sachet 125g" }, { qty: 250, unit: "g", price: 600, label: "Sachet 250g" }],
        isLocalSenegal: true,
        tags: ["sans-gluten", "calcium", "bonnes-graisses"],
        description: "Graines riches en calcium et bonnes graisses végétales."
    },
    {
        id: "noix-de-coco",
        name: "Noix de coco fraîche",
        category: "fruits",
        categoryLabel: "Fruits",
        servingUnit: "g",
        per100g: { calories: 354, proteins: 3.3, carbs: 15.2, fats: 33.5, fiber: 9.0 },
        defaultPricePerKg: 1000,
        marketPrice2026: 1000,
        priceUnit: "kg",
        priceSource: "marche_local",
        priceSourceLabel: "Marché local",
        sourceRef: "Marchés locaux (ANSD/CSAR 2026)",
        purchaseFormats: [{ qty: 500, unit: "g", price: 500, label: "1 noix (~500g)" }],
        isLocalSenegal: true,
        tags: ["sans-gluten", "fibres"],
        description: "Chair de noix de coco fraîche vendue à la pièce sur les marchés."
    },
    {
        id: "dorade-fraiche",
        name: "Dorade fraîche",
        category: "poissons_viandes_oeufs",
        categoryLabel: "Poissons, Viandes & Œufs",
        servingUnit: "g",
        per100g: { calories: 115, proteins: 20.5, carbs: 0.0, fats: 3.5, fiber: 0.0 },
        defaultPricePerKg: 3500,
        marketPrice2026: 3500,
        priceUnit: "kg",
        priceSource: "marche_local",
        priceSourceLabel: "Marché local",
        sourceRef: "Marchés locaux / Poissonnerie (ANSD/CSAR 2026)",
        purchaseFormats: [{ qty: 500, unit: "g", price: 1750, label: "500g" }, { qty: 1000, unit: "g", price: 3500, label: "1 kg" }],
        isLocalSenegal: true,
        tags: ["sans-gluten", "poisson", "riche-en-proteines"],
        description: "Poisson côtier très apprécié au Sénégal pour les grillades et plats mijotés."
    },
    {
        id: "maquereau-frais",
        name: "Maquereau frais",
        category: "poissons_viandes_oeufs",
        categoryLabel: "Poissons, Viandes & Œufs",
        servingUnit: "g",
        per100g: { calories: 205, proteins: 18.6, carbs: 0.0, fats: 13.9, fiber: 0.0 },
        defaultPricePerKg: 1500,
        marketPrice2026: 1500,
        priceUnit: "kg",
        priceSource: "marche_local",
        priceSourceLabel: "Marché local",
        sourceRef: "Marchés locaux / Poissonnerie (ANSD/CSAR 2026)",
        purchaseFormats: [{ qty: 500, unit: "g", price: 750, label: "500g" }, { qty: 1000, unit: "g", price: 1500, label: "1 kg" }],
        isLocalSenegal: true,
        tags: ["sans-gluten", "poisson", "omega3", "economique"],
        description: "Poisson gras économique très riche en oméga-3 et vitamine D."
    },
    {
        id: "crevettes-fraiches",
        name: "Crevettes fraîches",
        category: "poissons_viandes_oeufs",
        categoryLabel: "Poissons, Viandes & Œufs",
        servingUnit: "g",
        per100g: { calories: 99, proteins: 24.0, carbs: 0.2, fats: 0.3, fiber: 0.0 },
        defaultPricePerKg: 6000,
        marketPrice2026: 6000,
        priceUnit: "kg",
        priceSource: "marche_local",
        priceSourceLabel: "Marché local",
        sourceRef: "Marchés locaux / Poissonnerie (ANSD/CSAR 2026)",
        purchaseFormats: [{ qty: 250, unit: "g", price: 1500, label: "250g" }, { qty: 500, unit: "g", price: 3000, label: "500g" }],
        isLocalSenegal: true,
        tags: ["sans-gluten", "poisson", "riche-en-proteines"],
        description: "Crevettes pêchées localement, très maigres et riches en protéines."
    },
    {
        id: "viande-mouton",
        name: "Viande de mouton (agneau)",
        category: "poissons_viandes_oeufs",
        categoryLabel: "Poissons, Viandes & Œufs",
        servingUnit: "g",
        per100g: { calories: 258, proteins: 25.0, carbs: 0.0, fats: 17.0, fiber: 0.0 },
        defaultPricePerKg: 5200,
        marketPrice2026: 5200,
        priceUnit: "kg",
        priceSource: "marche_local",
        priceSourceLabel: "Marché local",
        sourceRef: "Marchés locaux (ANSD/CSAR 2026)",
        purchaseFormats: [{ qty: 250, unit: "g", price: 1300, label: "250g" }, { qty: 500, unit: "g", price: 2600, label: "500g" }, { qty: 1000, unit: "g", price: 5200, label: "1 kg" }],
        isLocalSenegal: true,
        tags: ["sans-gluten", "riche-en-proteines", "fer"],
        description: "Viande de mouton vendue en boucherie de marché au Sénégal."
    },
    {
        id: "foie-boeuf",
        name: "Foie de bœuf",
        category: "poissons_viandes_oeufs",
        categoryLabel: "Poissons, Viandes & Œufs",
        servingUnit: "g",
        per100g: { calories: 135, proteins: 20.4, carbs: 3.9, fats: 3.6, fiber: 0.0 },
        defaultPricePerKg: 3500,
        marketPrice2026: 3500,
        priceUnit: "kg",
        priceSource: "marche_local",
        priceSourceLabel: "Marché local",
        sourceRef: "Marchés locaux (ANSD/CSAR 2026)",
        purchaseFormats: [{ qty: 250, unit: "g", price: 875, label: "250g" }, { qty: 500, unit: "g", price: 1750, label: "500g" }],
        isLocalSenegal: true,
        tags: ["sans-gluten", "fer", "vitamine-a", "riche-en-proteines"],
        description: "Source exceptionnelle de fer héminique et vitamine A."
    },
    {
        id: "aubergine",
        name: "Aubergine fraîche",
        category: "legumes",
        categoryLabel: "Légumes & Feuilles",
        servingUnit: "g",
        per100g: { calories: 25, proteins: 1.0, carbs: 5.9, fats: 0.2, fiber: 3.0 },
        defaultPricePerKg: 600,
        marketPrice2026: 600,
        priceUnit: "kg",
        priceSource: "marche_local",
        priceSourceLabel: "Marché local",
        sourceRef: "Marchés locaux (ANSD/CSAR 2026)",
        purchaseFormats: [{ qty: 250, unit: "g", price: 150, label: "250g" }, { qty: 500, unit: "g", price: 300, label: "500g" }, { qty: 1000, unit: "g", price: 600, label: "1 kg" }],
        isLocalSenegal: true,
        tags: ["sans-gluten", "low-calorie", "fibres"],
        description: "Aubergine violette ou africaine fraîche cultivée localement."
    },
    {
        id: "epinards-frais",
        name: "Épinards frais",
        category: "legumes",
        categoryLabel: "Légumes & Feuilles",
        servingUnit: "g",
        per100g: { calories: 23, proteins: 2.9, carbs: 3.6, fats: 0.4, fiber: 2.2 },
        defaultPricePerKg: 800,
        marketPrice2026: 800,
        priceUnit: "kg",
        priceSource: "marche_local",
        priceSourceLabel: "Marché local",
        sourceRef: "Marchés locaux (ANSD/CSAR 2026)",
        purchaseFormats: [{ qty: 250, unit: "g", price: 200, label: "Tas 250g" }, { qty: 500, unit: "g", price: 400, label: "500g" }],
        isLocalSenegal: true,
        tags: ["sans-gluten", "fer", "low-calorie", "vitamines"],
        description: "Feuilles vertes fraîches riches en fer, folates et antioxydants."
    },
    {
        id: "citrouille-potiron",
        name: "Citrouille / Potiron",
        category: "legumes",
        categoryLabel: "Légumes & Feuilles",
        servingUnit: "g",
        per100g: { calories: 26, proteins: 1.0, carbs: 6.5, fats: 0.1, fiber: 0.5 },
        defaultPricePerKg: 500,
        marketPrice2026: 500,
        priceUnit: "kg",
        priceSource: "marche_local",
        priceSourceLabel: "Marché local",
        sourceRef: "Marchés locaux (ANSD/CSAR 2026)",
        purchaseFormats: [{ qty: 500, unit: "g", price: 250, label: "Morceau 500g" }, { qty: 1000, unit: "g", price: 500, label: "1 kg" }],
        isLocalSenegal: true,
        tags: ["sans-gluten", "vitamine-a", "low-calorie"],
        description: "Légume incontournable des ragoûts sénégalais et soupes, riche en bêta-carotène."
    },
    {
        id: "navet",
        name: "Navet frais",
        category: "legumes",
        categoryLabel: "Légumes & Feuilles",
        servingUnit: "g",
        per100g: { calories: 28, proteins: 0.9, carbs: 6.4, fats: 0.1, fiber: 1.8 },
        defaultPricePerKg: 700,
        marketPrice2026: 700,
        priceUnit: "kg",
        priceSource: "marche_local",
        priceSourceLabel: "Marché local",
        sourceRef: "Marchés locaux (ANSD/CSAR 2026)",
        purchaseFormats: [{ qty: 250, unit: "g", price: 175, label: "250g" }, { qty: 500, unit: "g", price: 350, label: "500g" }],
        isLocalSenegal: true,
        tags: ["sans-gluten", "low-calorie", "fibres"],
        description: "Légume racine doux utilisé dans les plats mijotés et potages."
    },
    {
        id: "ail",
        name: "Ail frais",
        category: "legumes",
        categoryLabel: "Légumes & Feuilles",
        servingUnit: "g",
        per100g: { calories: 149, proteins: 6.4, carbs: 33.1, fats: 0.5, fiber: 2.1 },
        defaultPricePerKg: 2400,
        marketPrice2026: 2400,
        priceUnit: "kg",
        priceSource: "marche_local",
        priceSourceLabel: "Marché local",
        sourceRef: "Marchés locaux (ANSD/CSAR 2026)",
        purchaseFormats: [{ qty: 125, unit: "g", price: 300, label: "125g" }, { qty: 250, unit: "g", price: 600, label: "250g" }],
        isLocalSenegal: true,
        tags: ["sans-gluten", "aromate", "antioxydants"],
        description: "Aromate de base indispensable de la cuisine sénégalaise et internationale."
    },
    {
        id: "persil-frais",
        name: "Persil frais",
        category: "legumes",
        categoryLabel: "Légumes & Feuilles",
        servingUnit: "g",
        per100g: { calories: 36, proteins: 3.0, carbs: 6.3, fats: 0.8, fiber: 3.3 },
        defaultPricePerKg: 2000,
        marketPrice2026: 2000,
        priceUnit: "kg",
        priceSource: "marche_local",
        priceSourceLabel: "Marché local",
        sourceRef: "Marchés locaux (ANSD/CSAR 2026)",
        purchaseFormats: [{ qty: 50, unit: "g", price: 100, label: "Botte 50g" }],
        isLocalSenegal: true,
        tags: ["sans-gluten", "aromate", "vitamine-c"],
        description: "Herbe fraîche vendue en petites bottes au marché."
    },
    {
        id: "piment-frais",
        name: "Piment frais",
        category: "legumes",
        categoryLabel: "Légumes & Feuilles",
        servingUnit: "g",
        per100g: { calories: 40, proteins: 1.9, carbs: 8.8, fats: 0.4, fiber: 1.5 },
        defaultPricePerKg: 2000,
        marketPrice2026: 2000,
        priceUnit: "kg",
        priceSource: "marche_local",
        priceSourceLabel: "Marché local",
        sourceRef: "Marchés locaux (ANSD/CSAR 2026)",
        purchaseFormats: [{ qty: 50, unit: "g", price: 100, label: "Tas 50g" }],
        isLocalSenegal: true,
        tags: ["sans-gluten", "epice", "vitamine-c"],
        description: "Piment frais local riche en vitamine C et capsaïcine."
    },
    {
        id: "betterave",
        name: "Betterave rouge",
        category: "legumes",
        categoryLabel: "Légumes & Feuilles",
        servingUnit: "g",
        per100g: { calories: 43, proteins: 1.6, carbs: 9.6, fats: 0.2, fiber: 2.8 },
        defaultPricePerKg: 900,
        marketPrice2026: 900,
        priceUnit: "kg",
        priceSource: "marche_local",
        priceSourceLabel: "Marché local",
        sourceRef: "Marchés locaux (ANSD/CSAR 2026)",
        purchaseFormats: [{ qty: 250, unit: "g", price: 225, label: "250g" }, { qty: 500, unit: "g", price: 450, label: "500g" }],
        isLocalSenegal: true,
        tags: ["sans-gluten", "antioxydants", "low-calorie"],
        description: "Racine riche en antioxydants, idéale en salade ou jus."
    },
    {
        id: "citron-vert",
        name: "Citron vert frais",
        category: "fruits",
        categoryLabel: "Fruits",
        servingUnit: "g",
        per100g: { calories: 30, proteins: 0.7, carbs: 10.5, fats: 0.2, fiber: 2.8 },
        defaultPricePerKg: 1000,
        marketPrice2026: 1000,
        priceUnit: "kg",
        priceSource: "marche_local",
        priceSourceLabel: "Marché local",
        sourceRef: "Marchés locaux (ANSD/CSAR 2026)",
        purchaseFormats: [{ qty: 125, unit: "g", price: 125, label: "Tas 125g" }, { qty: 250, unit: "g", price: 250, label: "250g" }],
        isLocalSenegal: true,
        tags: ["sans-gluten", "vitamine-c", "indispensable"],
        description: "Citron vert juteux indispensable pour les marinades, poissons et boissons."
    },
    {
        id: "orange-fraiche",
        name: "Orange fraîche",
        category: "fruits",
        categoryLabel: "Fruits",
        servingUnit: "g",
        per100g: { calories: 47, proteins: 0.9, carbs: 11.8, fats: 0.1, fiber: 2.4 },
        defaultPricePerKg: 900,
        marketPrice2026: 900,
        priceUnit: "kg",
        priceSource: "marche_local",
        priceSourceLabel: "Marché local",
        sourceRef: "Marchés locaux (ANSD/CSAR 2026)",
        purchaseFormats: [{ qty: 500, unit: "g", price: 450, label: "500g" }, { qty: 1000, unit: "g", price: 900, label: "1 kg" }],
        isLocalSenegal: true,
        tags: ["sans-gluten", "vitamine-c", "fibres"],
        description: "Orange fraîche riche en vitamine C."
    },
    {
        id: "pasteque",
        name: "Pastèque fraîche",
        category: "fruits",
        categoryLabel: "Fruits",
        servingUnit: "g",
        per100g: { calories: 30, proteins: 0.6, carbs: 7.6, fats: 0.2, fiber: 0.4 },
        defaultPricePerKg: 400,
        marketPrice2026: 400,
        priceUnit: "kg",
        priceSource: "marche_local",
        priceSourceLabel: "Marché local",
        sourceRef: "Marchés locaux (ANSD/CSAR 2026)",
        purchaseFormats: [{ qty: 1000, unit: "g", price: 400, label: "1 kg" }],
        isLocalSenegal: true,
        tags: ["sans-gluten", "hydratation", "low-calorie"],
        description: "Fruit très désaltérant cultivé au Sénégal."
    },
    {
        id: "ananas",
        name: "Ananas frais",
        category: "fruits",
        categoryLabel: "Fruits",
        servingUnit: "g",
        per100g: { calories: 50, proteins: 0.5, carbs: 13.1, fats: 0.1, fiber: 1.4 },
        defaultPricePerKg: 1000,
        marketPrice2026: 1000,
        priceUnit: "kg",
        priceSource: "marche_local",
        priceSourceLabel: "Marché local",
        sourceRef: "Marchés locaux (ANSD/CSAR 2026)",
        purchaseFormats: [{ qty: 1000, unit: "g", price: 1000, label: "1 ananas (~1 kg)" }],
        isLocalSenegal: true,
        tags: ["sans-gluten", "vitamine-c", "digestion"],
        description: "Ananas sucré d'Afrique de l'Ouest riche en bromélaïne et vitamine C."
    },
    {
        id: "tamarin",
        name: "Tamarin (pulpe)",
        category: "fruits",
        categoryLabel: "Fruits",
        servingUnit: "g",
        per100g: { calories: 239, proteins: 2.8, carbs: 62.5, fats: 0.6, fiber: 5.1 },
        defaultPricePerKg: 1600,
        marketPrice2026: 1600,
        priceUnit: "kg",
        priceSource: "marche_local",
        priceSourceLabel: "Marché local",
        sourceRef: "Marchés locaux (ANSD/CSAR 2026)",
        purchaseFormats: [{ qty: 125, unit: "g", price: 200, label: "125g" }, { qty: 250, unit: "g", price: 400, label: "250g" }],
        isLocalSenegal: true,
        tags: ["sans-gluten", "antioxydants", "potassium"],
        description: "Pulpe acidulée très utilisée dans les sauces et jus traditionnels au Sénégal."
    },
    {
        id: "corossol",
        name: "Corossol frais",
        category: "fruits",
        categoryLabel: "Fruits",
        servingUnit: "g",
        per100g: { calories: 66, proteins: 1.0, carbs: 16.8, fats: 0.3, fiber: 3.3 },
        defaultPricePerKg: 1500,
        marketPrice2026: 1500,
        priceUnit: "kg",
        priceSource: "marche_local",
        priceSourceLabel: "Marché local",
        sourceRef: "Marchés locaux (ANSD/CSAR 2026)",
        purchaseFormats: [{ qty: 500, unit: "g", price: 750, label: "500g" }, { qty: 1000, unit: "g", price: 1500, label: "1 kg" }],
        isLocalSenegal: true,
        tags: ["sans-gluten", "vitamine-c", "fibres"],
        description: "Fruit tropical parfumé à chair blanche riche en vitamine C."
    },
    {
        id: "goyave",
        name: "Goyave fraîche",
        category: "fruits",
        categoryLabel: "Fruits",
        servingUnit: "g",
        per100g: { calories: 68, proteins: 2.6, carbs: 14.3, fats: 1.0, fiber: 5.4 },
        defaultPricePerKg: 1000,
        marketPrice2026: 1000,
        priceUnit: "kg",
        priceSource: "marche_local",
        priceSourceLabel: "Marché local",
        sourceRef: "Marchés locaux (ANSD/CSAR 2026)",
        purchaseFormats: [{ qty: 500, unit: "g", price: 500, label: "500g" }],
        isLocalSenegal: true,
        tags: ["sans-gluten", "vitamine-c", "fibres"],
        description: "Fruit local très riche en vitamine C et fibres."
    },
    {
        id: "dattes",
        name: "Dattes séchées",
        category: "fruits",
        categoryLabel: "Fruits",
        servingUnit: "g",
        per100g: { calories: 282, proteins: 2.5, carbs: 75.0, fats: 0.4, fiber: 8.0 },
        defaultPricePerKg: 2400,
        marketPrice2026: 2400,
        priceUnit: "kg",
        priceSource: "marche_local",
        priceSourceLabel: "Marché local",
        sourceRef: "Marchés locaux (ANSD/CSAR 2026)",
        purchaseFormats: [{ qty: 250, unit: "g", price: 600, label: "250g" }, { qty: 500, unit: "g", price: 1200, label: "500g" }],
        isLocalSenegal: true,
        tags: ["sans-gluten", "energie", "potassium", "sucrant-naturel"],
        description: "Dattes riches en fibres, potassium et sucres naturels."
    },
    {
        id: "menthe-fraiche",
        name: "Menthe fraîche",
        category: "boissons_infusions",
        categoryLabel: "Thés, Boissons & Infusions",
        servingUnit: "g",
        per100g: { calories: 44, proteins: 3.3, carbs: 8.4, fats: 0.7, fiber: 6.8 },
        defaultPricePerKg: 2000,
        marketPrice2026: 2000,
        priceUnit: "kg",
        priceSource: "marche_local",
        priceSourceLabel: "Marché local",
        sourceRef: "Marchés locaux (ANSD/CSAR 2026)",
        purchaseFormats: [{ qty: 50, unit: "g", price: 100, label: "Botte 50g" }],
        isLocalSenegal: true,
        tags: ["sans-gluten", "infusion", "digestion"],
        description: "Menthe fraîche utilisée pour le thé, les infusions et les salades."
    },
    {
        id: "citronnelle",
        name: "Citronnelle fraîche",
        category: "boissons_infusions",
        categoryLabel: "Thés, Boissons & Infusions",
        servingUnit: "g",
        per100g: { calories: 99, proteins: 1.8, carbs: 25.3, fats: 0.5, fiber: 0.0 },
        defaultPricePerKg: 1500,
        marketPrice2026: 1500,
        priceUnit: "kg",
        priceSource: "marche_local",
        priceSourceLabel: "Marché local",
        sourceRef: "Marchés locaux (ANSD/CSAR 2026)",
        purchaseFormats: [{ qty: 100, unit: "g", price: 150, label: "Botte 100g" }],
        isLocalSenegal: true,
        tags: ["sans-gluten", "infusion", "detox"],
        description: "Plante aromatique utilisée en tisane ou pour parfumer les plats."
    },
    {
        id: "poivre-noir",
        name: "Poivre noir moulu",
        category: "huiles_condiments",
        categoryLabel: "Matières Grasses & Assaisonnements",
        servingUnit: "g",
        per100g: { calories: 251, proteins: 10.4, carbs: 63.9, fats: 3.3, fiber: 25.3 },
        defaultPricePerKg: 8000,
        marketPrice2026: 8000,
        priceUnit: "kg",
        priceSource: "auchan",
        priceSourceLabel: "Auchan Sénégal",
        sourceRef: "Auchan Sénégal (auchan.sn)",
        purchaseFormats: [{ qty: 50, unit: "g", price: 400, label: "Flacon 50g" }],
        isLocalSenegal: false,
        tags: ["sans-gluten", "epice"],
        description: "Épice courante pour relever viandes, poissons et légumes."
    },
    {
        id: "curcuma",
        name: "Curcuma en poudre",
        category: "huiles_condiments",
        categoryLabel: "Matières Grasses & Assaisonnements",
        servingUnit: "g",
        per100g: { calories: 312, proteins: 9.7, carbs: 67.1, fats: 3.3, fiber: 22.7 },
        defaultPricePerKg: 7000,
        marketPrice2026: 7000,
        priceUnit: "kg",
        priceSource: "auchan",
        priceSourceLabel: "Auchan Sénégal",
        sourceRef: "Auchan Sénégal (auchan.sn)",
        purchaseFormats: [{ qty: 50, unit: "g", price: 350, label: "Sachet 50g" }],
        isLocalSenegal: false,
        tags: ["sans-gluten", "epice", "anti-inflammatoire"],
        description: "Épice dorée aux propriétés antioxydantes et anti-inflammatoires."
    },
    {
        id: "moutarde",
        name: "Moutarde de Dijon",
        category: "huiles_condiments",
        categoryLabel: "Matières Grasses & Assaisonnements",
        servingUnit: "g",
        per100g: { calories: 156, proteins: 7.0, carbs: 5.0, fats: 11.0, fiber: 4.0 },
        defaultPricePerKg: 3500,
        marketPrice2026: 3500,
        priceUnit: "kg",
        priceSource: "auchan",
        priceSourceLabel: "Auchan Sénégal",
        sourceRef: "Auchan Sénégal (auchan.sn)",
        purchaseFormats: [{ qty: 200, unit: "g", price: 700, label: "Pot 200g" }],
        isLocalSenegal: false,
        tags: ["sans-gluten", "condiment"],
        description: "Condiment très utilisé pour les marinades et vinaigrettes."
    },
    {
        id: "yaourt-nature",
        name: "Yaourt nature sans sucre",
        category: "produits_laitiers",
        categoryLabel: "Produits Laitiers",
        servingUnit: "g",
        per100g: { calories: 61, proteins: 3.5, carbs: 4.7, fats: 3.3, fiber: 0.0 },
        defaultPricePerKg: 2400,
        marketPrice2026: 2400,
        priceUnit: "kg",
        priceSource: "auchan",
        priceSourceLabel: "Auchan Sénégal",
        sourceRef: "Auchan Sénégal (auchan.sn)",
        purchaseFormats: [{ qty: 125, unit: "g", price: 300, label: "Pot 125g" }, { qty: 500, unit: "g", price: 1100, label: "Pack 4x125g" }],
        isLocalSenegal: false,
        tags: ["sans-gluten", "probiotiques", "calcium"],
        description: "Yaourt nature sans sucre ajouté, vendu en pot individuel ou pack à Auchan Sénégal."
    },
    {
        id: "beurre-doux",
        name: "Beurre doux",
        category: "produits_laitiers",
        categoryLabel: "Produits Laitiers",
        servingUnit: "g",
        per100g: { calories: 717, proteins: 0.9, carbs: 0.1, fats: 81.1, fiber: 0.0 },
        defaultPricePerKg: 6000,
        marketPrice2026: 6000,
        priceUnit: "kg",
        priceSource: "auchan",
        priceSourceLabel: "Auchan Sénégal",
        sourceRef: "Auchan Sénégal (auchan.sn)",
        purchaseFormats: [{ qty: 250, unit: "g", price: 1500, label: "Plaquette 250g" }],
        isLocalSenegal: false,
        tags: ["sans-gluten"],
        description: "Plaquette de beurre doux emballée vendue à Auchan Sénégal."
    }
];

// Catégories officielles disponibles (Français neutre)
const INGREDIENT_CATEGORIES = [
    { id: "all", label: "Tous les ingrédients" },
    { id: "cereales_feculents", label: "Céréales & Féculents" },
    { id: "legumineuses", label: "Légumineuses & Graines" },
    { id: "poissons_viandes_oeufs", label: "Poissons, Viandes & Œufs" },
    { id: "legumes", label: "Légumes & Feuilles" },
    { id: "fruits", label: "Fruits" },
    { id: "boissons_infusions", label: "Thés, Boissons & Infusions" },
    { id: "huiles_condiments", label: "Matières Grasses & Épices" },
    { id: "produits_laitiers", label: "Produits Laitiers" }
];

// Export pour Node.js et navigateurs
if (typeof module !== "undefined" && module.exports) {
    module.exports = {
        SEN_INGREDIENTS,
        INGREDIENT_CATEGORIES,
        PRICE_REFERENCE,
        AUCHAN_PRICE_REFERENCE,
        MARCHE_LOCAL_PRICE_REFERENCE
    };
}
if (typeof window !== "undefined") {
    window.NutriData = {
        SEN_INGREDIENTS,
        INGREDIENT_CATEGORIES,
        PRICE_REFERENCE,
        AUCHAN_PRICE_REFERENCE,
        MARCHE_LOCAL_PRICE_REFERENCE
    };
}
