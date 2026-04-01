var questions = [
    {
        question: "What does HTML stand for?",
        options: ["Hyper Text Markup Language", "High Tech Modern Language", "Hyper Tool Markup Language", "Home Tool Markup Language"],
        correctAnswer: "Hyper Text Markup Language"
    },
    {
        question: "Which CSS property changes text color?",
        options: ["font-color", "color", "text-color", "bgcolor"],
        correctAnswer: "color"
    },
    {
        question: "Which symbol is used for AND in JavaScript?",
        options: ["&&", "||", "&", "%"],
        correctAnswer: "&&"
    },
    {
        question: "Which tag is used for images in HTML?",
        options: ["<img>", "<image>", "<src>", "<pic>"],
        correctAnswer: "<img>"
    },
    {
        question: "Which keyword declares a variable in JS?",
        options: ["var", "int", "string", "letit"],
        correctAnswer: "var"
    },
    {
        question: "How do you write a comment in JavaScript?",
        options: ["// comment", "<!-- comment -->", "# comment", "** comment **"],
        correctAnswer: "// comment"
    },
    {
        question: "Which method is used to print in console?",
        options: ["console.log()", "print()", "echo()", "write()"],
        correctAnswer: "console.log()"
    },
    {
        question: "Which event occurs when a button is clicked?",
        options: ["onchange", "onclick", "onmouseover", "onload"],
        correctAnswer: "onclick"
    },
    {
        question: "Which CSS property sets background color?",
        options: ["color", "bgcolor", "background-color", "background"],
        correctAnswer: "background-color"
    },
    {
        question: "Which tag is used to create a link in HTML?",
        options: ["<a>", "<link>", "<href>", "<url>"],
        correctAnswer: "<a>"
    },
    {
        question: "Which HTML tag is used for images?",
        options: ["<img>", "<image>", "<src>", "<pic>"],
        correctAnswer: "<img>"
    },
    {
        question: "Which tag is used for the largest heading?",
        options: ["<h6>", "<h1>", "<head>", "<heading>"],
        correctAnswer: "<h1>"
    },
];

var index = 0;
var score = 0;
var selected = false;

// store user answers
var userAnswers = new Array(questions.length).fill(null);

function showQuiz() {
    var container = document.getElementById("container");
    var resultContainer = document.getElementById("result-container");
    var scoreText = document.getElementById("score");

    function loadQuestion() {
        container.innerHTML = "";
        selected = false;

        document.getElementById("nextBtn").disabled = true;

        // disable prev button on first question
        document.getElementById("prevBtn").disabled = index === 0;

        let q = questions[index];

        let questionEl = document.createElement("h3");
        questionEl.innerText = q.question;
        container.appendChild(questionEl);

        q.options.forEach(option => {
            let btn = document.createElement("button");
            btn.innerText = option;
            btn.style.display = "block";
            btn.style.margin = "8px 0";
            btn.style.width = "100%";

        
            if (userAnswers[index] === option) {
                btn.style.background = "lightgreen";
            }

            btn.onclick = function () {
                selected = true;

                userAnswers[index] = option;

                document.getElementById("nextBtn").disabled = false;

                // reset all buttons
                let allBtns = container.querySelectorAll("button");
                allBtns.forEach(b => b.style.background = "");

                btn.style.background = "lightgreen";
            };

            container.appendChild(btn);
        });
    }

    window.nextQuestion = function () {
        if (!selected && userAnswers[index] === null) return;

        index++;

        if (index < questions.length) {
            loadQuestion();
        } else {
            showResult();
        }
    };

    window.prevQuestion = function () {
        if (index > 0) {
            index--;
            loadQuestion();
        }
    };

    function showResult() {
        container.style.display = "none";
        resultContainer.style.display = "block";

        score = 0;

        userAnswers.forEach((ans, i) => {
            if (ans === questions[i].correctAnswer) {
                score++;
            }
        });

        scoreText.innerText = "Your Score: " + score + "/" + questions.length;
    }

    window.restartQuiz = function () {
        index = 0;
        score = 0;
        userAnswers = new Array(questions.length).fill(null);

        container.style.display = "block";
        resultContainer.style.display = "none";

        loadQuestion();
    };

    window.logout = function () {
        localStorage.clear();
        alert("Logged out!");
        window.location.href = "index.html";
    };

    loadQuestion();
}

showQuiz();