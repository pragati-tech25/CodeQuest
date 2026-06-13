const questions = [
    {
        question: "What is HTML stands for?",
        answers :[
        {text: "Hyper Text Markup Language",correct: true},
        {text: "High Text Machine Language",correct: false},
        {text: "High Transfer Markup Language",correct: false},
        {text: "Hyper Tool Multi Language",correct: false} 
        ]
    },

    {
        question: "Which is the main purpose of CSS?",
        answers :[
        {text: "To manage databases",correct: false},
        {text: "To create servers",correct: false},
        {text: "To style webpages",correct: true},
        {text: "To write backend code",correct: false}
        ]
    },

    {
        question: "Which is Javascript primarily used for?",
        answers :[
        {text: "Styling Web Pages",correct: false},
        {text: "Adding interactivity to websites",correct: true},
        {text: "Managing Databses",correct: false},
        {text: "Creating page structure",correct: false}
        ]
    },
    
    {
         question: "Which Javascript event occur user click on HTML element?",
        answers :[
        {text: "onhover",correct: false},
        {text: "onchange",correct: false},
        {text: "onsubmit",correct: false},
        {text: "onclick",correct: true}
        ]
    },

    {
     question:  "Which keyword can be used to declare a variable in Javascript?",
        answers :[
        {text: "const",correct: false},
        {text: "let" ,correct: false},
        {text: "var",correct: false},
        {text: "All of the above",correct: true}
        ]
    },

    {
     question: "Which CSS feature is commonly used for responsive web design?",
        answers :[
        {text: "Media Queries",correct: true},
        {text: "SQL",correct: false},
        {text: "PHP",correct: false},
        {text: "XML",correct: false}
        ]
    },

    {
         question: "Which CSS unit is relative to font size of the root element?",
        answers :[
        {text: "px",correct: false},
        {text: "rem",correct: true},
        {text: "em",correct: false},
        {text: "vh",correct: false}
        ]
    },

    {
         question: "Which CSS property is used to create flexible layout system?",
        answers :[
        {text: "Grid",correct: false},
        {text: "Float",correct: false},
        {text: "Position",correct: false},
        {text: "Flexbox",correct: true}
        ]
    }

];
const questionElement= document.getElementById("question");
const answerButtons = document.getElementById("answer-button");
const nextButton = document.getElementById("next-btn");

let currentQuestionIndex = 0;
let score = 0;

 function startQuiz(){
    currentQuestionIndex = 0;
    score= 0;
    nextButton.innerHTML="Next";
    showQuestion();
 }
 function showQuestion()
 {
    resetState();
    let currentQuestion = questions[currentQuestionIndex];
    let questionNo = currentQuestionIndex + 1;
    questionElement.innerHTML = questionNo + "." + currentQuestion.question;

    currentQuestion.answers.forEach(answer => {
        const button = document.createElement("button");
        button.innerHTML=answer.text;
        button.classList.add("btn");
        answerButtons.appendChild(button);
        if(answer.correct){
            button.dataset.correct = answer.correct
        }
        button.addEventListener("click", selectAnswer)
        
    });
 }


function resetState(){
    nextButton.style.display="none";
    while(answerButtons.firstChild){
        answerButtons.removeChild(answerButtons.firstChild);
    }
}

function selectAnswer(e){
    const selectedBtn = e.target;
    const isCorrect = selectedBtn.dataset.correct === "true";
    if(isCorrect){
        selectedBtn.classList.add("correct");
        score++;
    }
    else{
        selectedBtn.classList.add("Incorrect")
    }
      Array.from(answerButtons.children).forEach(button => {
        if(button.dataset.correct === "true"){
            button.classList.add("correct");
        }
            button.disabled = "true";  
      });
      nextButton.style.display = "block";

    }

function showScore(){
    resetState();
    if(score >= 4){
   message = "🏆 Excellent!";
}
else if(score >= 2){
   message = "👍 Good Job!";
}
else{
   message = "📚 Keep Practicing!";
}
    questionElement.innerHTML = `You Scored ${score} out of ${questions.length} <br> Better Luck next time !`;
    nextButton.innerHTML = "Want to Restart again?";
    nextButton.style.display = "block";
}
function handlenextButton(){
    currentQuestionIndex++;
    if(currentQuestionIndex < questions.length){
        showQuestion();
    }
    else{
        showScore();
    }
}


nextButton.addEventListener("click",() =>{
    if(currentQuestionIndex < questions.length){
        handlenextButton();
    }else{
        startQuiz();
    }
    

});



 startQuiz();