// "Debany Yamileth Macias Gallegos"

const readline = require('readline');
const fs = require('node:fs');
const _ = require('lodash');
const moment = require('moment');


// Interface para el input | output 
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

let decipheredWords = [];
let loaderIndex = 0;

console.log("\n========== Ultimas palabras decifradas: ==========\n");

getDecipheredWords();

decipheredWords = _.compact(decipheredWords);

if (decipheredWords.length > 0) {
    if (decipheredWords.length >= 5)
        fs.writeFileSync('saved-deciphers.json', '');

    console.table(decipheredWords)
} else {
    console.log("No words to show...");
}

rl.question("\nQue es lo que quieres descifrar?:\n", (word) => {

    if (!word) {
        console.log("No string given...");
        return;
    }

    if (typeof word !== 'string') {
        console.log("Only strings are accepted...");
        return;
    }

    if (word.length > 100) {
        console.log("Que grande...")
    }
    wordDecypher(word);
    rl.close(); // Close the interface
});

async function wordDecypher(word) {

    if (typeof word !== "string") {
        return;
    }

    let characters = "ABCDEFGHIJKLMNÑOPQRSTUVWXYZabcdefghijklmnñopqrstuvwxyz0123456789!@#$%^&*()_+-=[]{}|;:',.<>?/`~ ";
    let initialWord = "";
    let index = 0;
    
    for (let letter of word) {

        for (let character of characters) {

            logDecypherProgress(index, word);

            console.log(`%c${initialWord}${character}`, "color: red;")
            await sleep(10);

            if (letter === character) {
                initialWord += character;
            }

            if (initialWord.length < word.length) {
                console.clear();
            }

            if (letter === character) {
                break;
            }

        }

        index++;
    }

    saveDecypherWord(`\n${word}`);
}

async function logDecypherProgress(index, word) {

    let progress = ((index + 1) / word.length) * 100;

    let barLength = 30;
    let filledLength = Math.round((barLength * progress) / 100);
    let loader = ["/", "-", "\\", "|"];

    let bar = "█".repeat(filledLength) + "-".repeat(barLength - filledLength) + " | " + loader[loaderIndex];
    loaderIndex++;

    if (loaderIndex == loader.length) {
        loaderIndex = 0;
    }

    console.log(
        `Progreso: [${bar}] ${progress.toFixed(2)}% (Letra: ${word[index]})`
    );

    return parseFloat(progress);

}

async function saveDecypherWord(word) {

    let decipheredWords = await getDecipheredWords();

    console.log("decipheredWords", decipheredWords, decipheredWords.length)
    
    let wordsToSave = [
        ...decipheredWords,
        { word, date: moment().format("YYYY-MM-DD"), breaking_time: 0 }
    ];

    fs.writeFileSync('saved-deciphers.json', JSON.stringify(wordsToSave), err => {
        if (!err) {
            console.log("\nSe guardo el registro del texto decifrado!...\n")
        }
    });

}

async function getDecipheredWords() {

    try {
        let data = fs.readFileSync('saved-deciphers.json', 'utf8');
        return JSON.parse(data);
    } catch (err) {
        console.error(err);
    }

}


function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}