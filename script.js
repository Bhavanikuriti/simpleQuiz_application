const questions=[
    {
        question: "Which is the largest Animal in the world?",
        answers:[
            { text:"shark",correct:false},
            { text:"Blue whale",correct:true},
            { text:"Elephant",correct:false},
            { text:"Girafee",correct:false},
        ]
    },
    {
        question: "Which planet is known as the Red Planet?",
        answers:[
            { text:"Earth",correct:false},
            { text:"Jupiter",correct:false},
            { text:"Mars",correct:true},
            { text:"Saturn",correct:false},
        ]   
    },
    {
        question: "Which indian state is known as God's own country?",
        answers:[
            { text:"Kerala",correct:true},
            { text:"Tamil Nadu",correct:false},
            { text:"Karnataka",correct:false},
            { text:"Telangana",correct:false},
        ]
    },
    {
        question: "who is the founder of Facebook?",
        answers:[
            { text:"Bill Gates",correct:false},
            { text:"Larry Page",correct:false},
            { text:"Steve Jobs",correct:false},
            { text:"Mark Zuckerberg",correct:true},
        ]
    },
    {
        question: "Which river is the longest in the world?",
        answers:[
            { text:"Nile",correct:true},
            { text:"Amazon",correct:false},
            { text:"Yangtze",correct:false},
            { text:"Mississippi",correct:false},
        ]
    },
    {
        question: "Who is the CEO of SpaceX?",
        answers:[
            { text:"Elon Musk",correct:true},
            { text:"Jeff Bezos",correct:false},
            { text:"Richard Branson",correct:false},
            { text:"Sundar Pichai",correct:false},
        ]
    },
    { 
        question:" Which Indian city is known as the City of Lakes?",
        answers:[
            { text: "Udaipur", correct: true },
            { text: "Jaipur", correct: false },
            { text: "Jodhpur", correct: false },
            { text: "Ahmedabad", correct: false },
        ]
    },
    {
        question: "Who wrote the famous book 'The Hunger Games'?",
        answers:[
            { text: "Suzanne Collins", correct: true },
            { text: "Veronica Roth", correct: false },
            { text: "John Green", correct: false },
            { text: "Nicholas Sparks", correct: false },
        ]
    },
    {
        question: "Which country is the largest producer of coffee in the world?",
        answers:[
            { text: "Brazil", correct: true },
            { text: "Colombia", correct: false },
            { text: "Ethiopia", correct: false },
            { text: "Vietnam", correct: false },
        ]
    },
    {
        question: "Who is the founder of the popular video-sharing platform YouTube?",
        answers:[
            { text: "Chad Hurley", correct: false },
            { text: "Steve Chen", correct: false },
            { text: "Jawed Karim", correct: false },
            { text: "All of the above", correct: true },
        ]
    },
    {
        question: "Which Indian state is the largest producer of tea?",
        answers:[
            { text: "Assam", correct: true },
            { text: "West Bengal", correct: false },
            { text: "Tamil Nadu", correct: false },
            { text: "Kerala", correct: false },
        ]
    },
    {
        question: "Who is the author of the famous book 'The Alchemist'?",
        answers:[
            { text: "Paulo Coelho", correct: true },
            { text: "Jorge Luis Borges", correct: false },
            { text: "Gabriel Garcia Marquez", correct: false },
            { text: "Isabel Allende", correct: false },
        ]
    },
    {
        question: "Which planet in our solar system is known for being the hottest?",
        answers:[
            { text: "Mercury", correct: false },
            { text: "Venus", correct: true },
            { text: "Mars", correct: false },
            { text: "Jupiter", correct: false },
        ]
    },
    {
        question: "Who is the founder of the popular e-commerce platform Amazon?",
        answers:[
            { text: "Jeff Bezos", correct: true },
            { text: "Bill Gates", correct: false },
            { text: "Mark Zuckerberg", correct: false },
            { text: "Larry Page", correct: false },
        ]
    },
    {
        question:"Who wrote the National anthem of India?",
        answers:[
            { text:"Jawaharlal Nehru",correct:false},
            { text:"Rabindranath Tagore",correct:true},
            { text:"Mahatma Gandhi",correct:false},
            { text:"Subhash Chandra Bose",correct:false},
        ]
    }
];

const questionElement=document.getElementById("question");
const answerButtons=document.getElementById("answer-buttons");
const nextButton=document.getElementById("next-btn");

let currentQuestionIndex=0;
let score=0;

function startQuiz(){
    currentQuestionIndex=0;
    score=0;
    nextButton.innerHTML="Next";
    showQuestion();
}

function resetState(){
    nextButton.style.display="none";
    while(answerButtons.firstChild){
        answerButtons.removeChild(answerButtons.firstChild);
    }
} 

function showQuestion(){
    resetState();
    let currentQuestion=questions[currentQuestionIndex];
    let questionNo=currentQuestionIndex + 1;
    questionElement.innerHTML=questionNo+". "+ currentQuestion.question;

    currentQuestion.answers.forEach(answer =>{
        const button=document.createElement("button");
        button.innerHTML=answer.text;
        button.classList.add("btn");
        answerButtons.appendChild(button);
        if(answer.correct){
            button.dataset.correct=answer.correct;
        }
        button.addEventListener("click",selectAnswer);
    });
}



function selectAnswer(e){
    const selectedBtn = e.target;
    const isCorrect= selectedBtn.dataset.correct=== "true";
    if(isCorrect){
        selectedBtn.classList.add("correct");
        score++;
    }
    else{
        selectedBtn.classList.add("incorrect");
    }
    Array.from(answerButtons.children).forEach(button => {
        if(button.dataset.correct==="true"){
            button.classList.add("correct");
        }
        button.disabled= true;
    });
    nextButton.style.display="block";
}
function showScore(){
    resetState();
    questionElement.innerHTML=`you scored ${score} out of ${questions.length}!`;
    nextButton.innerHTML="play Again";
    nextButton.style.display="block";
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

nextButton.addEventListener("click",()=>{
    if(currentQuestionIndex<questions.length){
        handleNextButton();
    }
    else{
        startQuiz();
    }
})
startQuiz();
