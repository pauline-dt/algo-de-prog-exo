function sommeAuSeuil(scores, seuil) {
    let total = 0;
    for (let j = 0; j < scores.length; j++) {
        const score = scores[j];
        if (score >= seuil) total += score;
    }
    return total;
}

function filtrerEtTotaliser(users, seuil) {
    const resultat = [];
    for (let i = 0; i < users.length; i++) {        
        const user = users[i];
        const total = sommeAuSeuil(user.s, seuil);
        if (total > 0) {
            resultat.push({ n: user.n, t: total });
        }
    }
    return resultat;
}

function trierParTotalDesc(liste) {
    liste.sort(function (a, b) {
        return b.t - a.t;
    });
    return liste;
}

function topUtilisateurParSeuil(users, seuil) {
    const totaux = filtrerEtTotaliser(users, seuil);
    const tries = trierParTotalDesc(totaux);
    const top = tries[0] ? tries[0].n : null;
    console.log("Top:", top);
    return top;
}