function analyserAchatsAuDessusSeuil(achats, seuil) {
    let totalPrix = 0;
    let nombreAchats = 0;
    const compteCategories = Object.create(null);

    for (let i = 0; i < achats.length; i++) {
        const achat = achats[i];
        if (achat.p <= seuil) continue;
        totalPrix += achat.p;
        nombreAchats++;
        const categorie = achat.c;
        compteCategories[categorie] = (compteCategories[categorie] || 0) + 1;
    }

    if (nombreAchats === 0) {
        console.log("avg:", null, "top:", null);
        return { moyennePrix: null, categorieTop: null };
    }

     const moyennePrix = totalPrix / nombreAchats;

    let categorieTop = null;
    let freqMax = 0;
    for (const categorie in compteCategories) {
        if (compteCategories[categorie] > freqMax) {
        freqMax = compteCategories[categorie];
        categorieTop = categorie;
    }
}

    console.log("avg:", moyennePrix, "top:", categorieTop);
    return { moyennePrix, categorieTop };
}

analyserAchatsAuDessusSeuil([
    { p: 50,  c: "tech" },
    { p: 120, c: "clothes" },
    { p: 300, c: "tech" },
    { p: 90,  c: "home" },
    { p: 500, c: "tech" },
], 100);
