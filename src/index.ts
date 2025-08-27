import readline from "node:readline";

function ask(rl: readline.Interface, prompt: string): Promise<string> {
  return new Promise((resolve) => rl.question(prompt + " ", resolve));
}

type Question = {
  text: string;
  answer: string;
};

function checkAnswer(question: Question, userAnswer: string): boolean {
  if (userAnswer.toLowerCase() === question.answer.toLowerCase()) {
    console.log("Rätt!");
    return true;
  } else {
    console.log("Fel, Det rätta svaret var: " + question.answer);
    return false;
  }
}

async function main() {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  // Flera frågor i en array
  const questions: Question[] = [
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

