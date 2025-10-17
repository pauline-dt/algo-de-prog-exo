const input = "a3b2c4a1"

let decompressed = "";

for (let i = 0; i < input.length; i += 2) {
    const letter = input [i];
    const count = parseInt(input[i+1]);
    decompressed += letter.repeat(count);
}

console.log("Chaîne décompressée :", decompressed);

const freq = {};
for (const char of decompressed) {
    freq[char] = (freq[char] || 0) + 1;
}

let mostFrequent = null;
let maxCount = 0;
for (const [char, count] of Object.entries(freq)) {
    if (count > maxCount) {
        mostFrequent = char;
        maxCount = count;
    }
}

const uniqueLetters = Object.keys(freq).length;

const result = {
    decompressed,
    mostFrequent,
    uniqueLetters
};

console.log(result);