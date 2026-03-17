const prompt = require("prompt-sync")()

let name = prompt("Bonjour et Bienvenue dans ce quizz de 5 question dont 4 response avec une seul correct,Veuillez inserez votre nom ")
console.log(" ");
let score = 0

const questions = [
    {
        question: "1 + 1 =",
        reponse: ["3", "1", "2", "4"],
        bonnereponse: 2,
    },
    {
        question: "quelle est la couleur du cheval blanc d'henry IV",
        reponse: ["Blanc", "Marron", "Noir", "Rainbow"],
        bonnereponse: 0,
    },
    {
        question: "300 / 3",
        reponse: ["100", "30", "3", "10"],
        bonnereponse: 0,
    },
    {
        question: "Quelles est le plat preferée de thomas",
        reponse: ["Tartiflette", "Gruau", "PHP", "Rouge"],
        bonnereponse: 0,
    },
    {
        question: "Sur les 45 dernières années en France, quelle a été la progression vers le nord de la chenille processionnaire du pin ?",
        reponse: ["25 Km", "50 Km", "75 Km", "100 Km"],
        bonnereponse: 3,
    }
]

function afficherQuestion(question) {
    console.log(" ");
    console.log("Question");
    console.log(" ");
    console.log(question.question);
    for (let i = 0; i < question.reponse.length; i++) {
        console.log(i + 1 + ") " + question.reponse[i]);
    }
    for (let i = 0; i < question.reponse.length; i++) {
        if (i === question.bonnereponse) {
            question.bonnereponse++
            break
        }
    }
    console.log(" ");
    let result = parseFloat(prompt("Entrez la bonne reponse "));
    while (isNaN(result) || result < 1 || result > 4) {
        result = prompt("ERREUR : Entrez la bonne reponse parmis celles proposers ");
    }
    if (result == question.bonnereponse) {
        console.log("Bonne Reponse");
        console.log(" ");

        score++
    } else {
        console.log("Mauvaise Reponse");
        console.log(" ");
    }

}

afficherQuestion(questions[0])
afficherQuestion(questions[1])
afficherQuestion(questions[2])
afficherQuestion(questions[3])
afficherQuestion(questions[4])

if (score == 0) {
    console.log("T'es nul a chier " + name + " ton score " + score);
    console.log(" ");
} else if (score > 0 || score < 5) {
    console.log("Tu peux faire mieux " + name + " ton score " + score);
    console.log(" ");

} else {
    console.log("Bien jouée " + name + " t'es le best,ton score " + score);
    console.log(" ");

}
