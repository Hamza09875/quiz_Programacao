const questions = [
{
    question: ["O que significa a sigla HTML?"],
    answers: [
        {id:1,text: "HyperText Markup Language",correct:true},
        {id:2,text: "HighText Machine Language",correct: false},
        {id:3,text: "HyperTool Multi Language",correct:false},
        {id:4,text: "Home Tool Markup Language",correct:false},
    ]
},
{
    question: ["Qual linguagem é mais usada para estilizar páginas web?"],
    answers: [
        {id:1,text: "HTML",correct:false
        },
        {id:2,text: "Python",correct: false},
        {id:3,text: "CSS",correct:true},
        {id:4,text: "Java",correct:false},
    ]
},
{
    question: ["Qual linguagem é muito usada para desenvolvimento mobile Android?"],
    answers: [
        {id:1,text: "Swift",correct:false},
        {id:2,text: "Kotlin",correct: true},
        {id:3,text: "Ruby",correct:false},
        {id:4,text: "PHP",correct:false},
    ]
},
{
    question: ["O que é um loop (laço) em programação?"],
    answers: [
        {id:1,text: "Um erro no código",correct:false},
        {id:2,text: "Uma estrutura de repetição",correct: true},
        {id:3,text: "Um tipo de variável",correct:false},
        {id:4,text: "Um banco de dados",correct:false},
    ]
},
{
    question: ["Qual tipo de dado representa verdadeiro ou falso?"],
    answers: [
        {id:1,text: "Integer",correct:false},
        {id:2,text: "String",correct: false},
        {id:3,text: "Float",correct:false},
        {id:4,text: "Boolean",correct:true},
    ]
}
];

const questionElement = document.getElementById("question");

const answerButtons = document.getElementById("answer-buttons");

const nextButton = document.getElementById("next-btn");

let currentQuestionIndex = 0;

let score = 0;

//startQuiz
function startQuiz(){
currentQuestionIndex = 0;
score = 0;

nextButton.innerHTML = "Proximo";

showQuestion();


}

function resetState(){
nextButton.style.display = "none";

while(answerButtons.firstChild){
answerButtons.removeChild(answerButtons.firstChild)
}

}

function showQuestion(){
resetState();

let currentQuestion = questions[currentQuestionIndex];

let questionNumber = currentQuestionIndex + 1;

questionElement.innerHTML = questionNumber + ". "+ currentQuestion.question;

currentQuestion.answers.forEach((answer) => {

    const button = document.createElement("button");

    button.innerHTML = answer.text;
    button.classList.add('btn');
button.dataset.id = answer.id;



button.addEventListener("click",selectAnswer);

answerButtons.appendChild(button);
});


}


function selectAnswer(e){
answers = questions[currentQuestionIndex].answers;

const correctAnswer = answers.filter((answer)=> answer.correct == true)[0];

const selectedBtn = e.target;

const isCorrect = selectedBtn.dataset.id == correctAnswer.id;

if(isCorrect){
    selectedBtn.classList.add("correct");
    score++;
}
else{
    selectedBtn.classList.add("incorrect");
}


Array.from(answerButtons.children).forEach((button) => {
    button.disabled = true;
});

nextButton.style.display = "block";

}

function showScore(){
resetState();

if(score == 5){

questionElement.innerHTML = `Parabens voce acertou ${score} de ${questions.length} <br> Voce concluiu o desafio <br> Parabens👌😎`;
  
}
else if(score >=3){
    questionElement.innerHTML = `Voce acertou ${score} de ${questions.length} <br> Voce e bom`;

}
else{
  questionElement.innerHTML = `Voce acertou ${score} de ${questions.length}!`;

}
nextButton.innerHTML = "Jogar Novamente";

nextButton.style.display = "block";

}

function handleNextButton(){
    currentQuestionIndex++;

    if(currentQuestionIndex < questions.length){
showQuestion();

    }
    else{
        showScore();
    }


}

nextButton.addEventListener("click",()=> {
    if(currentQuestionIndex < questions.length){
        handleNextButton();
    }
    else{
        startQuiz();
    }
});
