// Your questions array
const questions = [
    {
        question:"Which Largest Animal?",
        answers:[
            {text:"Shark", correct:false},
            {text:"Elephant" ,correct:false},
            {text:"Blue Whale", correct:true},
            {text:"Cat", correct:false}
        ]
    },
    {
        question:"Which is largest Country?",
        answers:[
            {text:"India", correct:false},
            {text:"Russia", correct:true},
            {text:"America", correct:false},
            {text:"Dubai", correct:false}
        ]
    },
    {
        question:"Which river passes from Surat?",
        answers:[
            {text:"Ganga", correct:false},
            {text:"Yamuna", correct:false},
            {text:"Saraswati", correct:false},
            {text:"Tapi", correct:true}
        ]
    },
    {
        question:"Which planet is known as the Red Planet?",
        answers:[
            {text:"Venus", correct:false},
            {text:"Mars", correct:true},
            {text:"Jupiter", correct:false},
            {text:"Mercury", correct:false}
        ]
    },
    {
        question:"Who is known as the Father of the Nation in India?",
        answers:[
            {text:"Jawaharlal Nehru", correct:false},
            {text:"Mahatma Gandhi", correct:true},
            {text:"Sardar Patel", correct:false},
            {text:"Subhash Chandra Bose", correct:false}
        ]
    },

    {
        question:"Which gas do plants release during photosynthesis?",
        answers:[
            {text:"Carbon Dioxide", correct:false},
            {text:"Oxygen", correct:true},
            {text:"Nitrogen", correct:false},
            {text:"Hydrogen", correct:false}
        ]
    },
    {
        question:"Which is the smallest prime number?",
        answers:[
            {text:"1", correct:false},
            {text:"2", correct:true},
            {text:"3", correct:false},
            {text:"5", correct:false}
        ]
    },

    {
        question:"What is the currency of the USA?",
        answers:[
            {text:"Pound", correct:false},
            {text:"Dollar", correct:true},
            {text:"Euro", correct:false},
            {text:"Yen", correct:false}
        ]
    },
    {
        question:"Who invented the light bulb?",
        answers:[
            {text:"Nikola Tesla", correct:false},
            {text:"Albert Einstein", correct:false},
            {text:"Thomas Edison", correct:true},
            {text:"Alexander Bell", correct:false}
        ]
    },
    {
        question:"Which is the national sport of India?",
        answers:[
            {text:"Cricket", correct:false},
            {text:"Hockey", correct:true},
            {text:"Football", correct:false},
            {text:"Kabaddi", correct:false}
        ]
    }

];

// Shuffle function (Fisher–Yates algorithm)
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

// Shuffle questions and answers
const shuffledQuestions = shuffleArray([...questions]).map(q => {
    return {
        ...q,
        answers: shuffleArray([...q.answers])
    }
});

console.log(shuffledQuestions);


const questionElement = document.getElementById("question");
const answerButton = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");

let  currentQuestionIndex = 0;
let score = 0;

function startQuiz(){
    currentQuestionIndex = 0;
    score=0;
    nextButton.innerHTML ="Next";
    showQuestion();
}

function showQuestion(){
    resetState();
    let currentQuestion = questions[currentQuestionIndex];
    let questionNo = currentQuestionIndex + 1;
    questionElement.innerHTML= questionNo +" ."+ currentQuestion.question;
 
    currentQuestion.answers.forEach(answer =>{
        let button = document.createElement("button");
        button.innerHTML = answer.text
        button.classList.add("btn")
        answerButton.appendChild(button)
        if(answer.correct){
            button.dataset.correct= answer.correct
        }
        button.addEventListener("click",selectAnswer)
    })
}

function resetState(){
    nextButton.style.display="none";
    while(answerButton.firstChild){
        answerButton.removeChild(answerButton.firstChild);
    }
}

function selectAnswer(e){
    const selectedbtn = e.target;
    const iscorrect = selectedbtn.dataset.correct === "true";
    if(iscorrect){
        selectedbtn.classList.add("correct")
        score++;
    }else{
        selectedbtn.classList.add("incorrect")
    }

    Array.from(answerButton.children).forEach(button =>{
        if(button.dataset.correct ==="true"){
            button.classList.add("correct");
        }
        button.disabled = true;
    })
    nextButton.style.display="block"

}

function ShowScore(){
    resetState();
    questionElement.innerHTML =`You scored ${score} out of ${questions.length} !`
    nextButton.innerHTML = "Play Again";
    nextButton.style.display= "block"
}

function handleNextbutton(){
    currentQuestionIndex++ ;
    if(currentQuestionIndex < questions.length){
        showQuestion()
    }else{
        ShowScore()
    }
}

nextButton.addEventListener("click" ,()=>{
    if(currentQuestionIndex<questions.length){
        handleNextbutton()
    }else{
        startQuiz()
    }
})
startQuiz()