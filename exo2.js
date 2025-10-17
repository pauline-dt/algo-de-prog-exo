const players = ["Alice", "Bob", "Charlie", "David", "Eve", "Frank"];

function shuffleFisherYates(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy
}

function makePairs(players) {
    const pool = shuffleFisherYates(players);
    const matches = [];

    for (let i = 0; i + 1 < pool.length; i += 2) {
    matches.push([pool[i], pool[i + 1]]);
    }
    if (pool.length % 2 === 1) {
        matches.push({ exempt: pool[pool.length - 1] });
    }
    return matches;
}

const result = makePairs(players);
console.log(result);