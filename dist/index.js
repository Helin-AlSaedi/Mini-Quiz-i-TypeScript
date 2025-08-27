"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const node_readline_1 = __importDefault(require("node:readline"));
function ask(rl, prompt) {
    return new Promise((resolve) => rl.question(prompt + " ", resolve));
}
function checkAnswer(question, userAnswer) {
    if (userAnswer.toLowerCase() === question.answer.toLowerCase()) {
        console.log("Rätt! 🎉");
        return true;
    }
    else {
        console.log("Fel 😅 Det rätta svaret var: " + question.answer);
        return false;
    }
}
async function main() {
    const rl = node_readline_1.default.createInterface({
        input: process.stdin,
        output: process.stdout,
    });
    // Flera frågor i en array
    const questions = [
        { text: "Vilken färg har himlen?", answer: "blå" },
        { text: "Vad heter Sveriges huvudstad?", answer: "stockholm" },
        { text: "Hur många ben har en spindel?", answer: "8" },
    ];
    let score = 0;
    for (const q of questions) {
        const userAnswer = await ask(rl, q.text);
        if (checkAnswer(q, userAnswer)) {
            score++;
        }
    }
    console.log(`\nDu fick ${score} av ${questions.length} rätt! 🏆`);
    rl.close();
}
main();
