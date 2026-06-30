// ==========================================================
// FINAL ASSESSMENT & SCORING LOGIC
// ==========================================================

let quizData = [];
let currentQuestionIndex = 0;
let userScore = 0;
const PASSING_SCORE = 80;

document.addEventListener('DOMContentLoaded', async () => {
    try {
        console.log("📝 Loading quiz data...");
        const response = await fetch('../data/quiz.json');
        if (!response.ok) throw new Error("Failed to load quiz.json");
        quizData = await response.json();
        console.log(`✅ Quiz loaded: ${quizData.length} questions`);
        renderQuestion();
    } catch (error) {
        console.error("❌ Error loading quiz:", error);
        const container = document.getElementById('quizContainer');
        if (container) {
            container.innerHTML = `
                <div class="alert alert-danger text-center py-5">
                    <i class="bi bi-exclamation-triangle-fill display-4 d-block mb-3"></i>
                    <h4>Failed to load assessment</h4>
                    <p>Error: ${error.message}</p>
                    <p>Please refresh the page or try again later.</p>
                </div>
            `;
        }
    }

    // Attach event listener to the Next button using a named function for clarity
    const nextBtn = document.getElementById('nextQuestionBtn');
    if (nextBtn) {
        console.log("🔘 Next button found, attaching listener...");
        // Remove any previous listeners to avoid duplicates
        nextBtn.replaceWith(nextBtn.cloneNode(true));
        const newBtn = document.getElementById('nextQuestionBtn');
        newBtn.addEventListener('click', function() {
            console.log("➡️ Next button CLICKED!");
            console.log("Current index before increment:", currentQuestionIndex);
            currentQuestionIndex++;
            console.log("New index after increment:", currentQuestionIndex);
            if (currentQuestionIndex < quizData.length) {
                renderQuestion();
            } else {
                showFinalResults();
            }
        });
    } else {
        console.warn("⚠️ Next button not found in DOM");
    }
});

function renderQuestion() {
    console.log(`🔄 Rendering question ${currentQuestionIndex + 1} of ${quizData.length}`);
    
    const questionData = quizData[currentQuestionIndex];
    if (!questionData) {
        console.error("❌ No question data found for index:", currentQuestionIndex);
        return;
    }

    const questionContainer = document.getElementById('quizContainer');
    const nextBtn = document.getElementById('nextQuestionBtn');
    
    // Hide next button until an answer is selected
    if (nextBtn) {
        nextBtn.style.display = 'none';
        console.log("🔘 Next button hidden");
    }

    let html = `
        <div class="mb-4">
            <span class="badge bg-secondary mb-2">Question ${currentQuestionIndex + 1} of ${quizData.length}</span>
            <h3 class="mb-4">${questionData.question}</h3>
            <div class="d-flex flex-column gap-3">
    `;

    questionData.options.forEach((option, index) => {
        html += `<button class="btn btn-outline-dark text-start quiz-option p-3 rounded-xl" data-index="${index}">${option}</button>`;
    });

    html += `</div><div id="quizFeedback" class="mt-4 p-3 rounded-xl" style="display:none;"></div></div>`;
    
    if (questionContainer) {
        questionContainer.innerHTML = html;
        console.log("✅ Question rendered successfully");
    }
    updateQuizProgress();
    
    // Update stats
    document.getElementById("questionCounter").textContent = `Question ${currentQuestionIndex + 1}`;
    document.getElementById("liveScore").textContent = userScore;

    // Attach click listeners to options
    document.querySelectorAll('.quiz-option').forEach(button => {
        button.addEventListener('click', handleAnswerSelection);
    });
}

function handleAnswerSelection(event) {
    console.log("🖱️ Answer selected");
    
    // Prevent multiple selections
    document.querySelectorAll('.quiz-option').forEach(btn => btn.disabled = true);
    
    const selectedBtn = event.target;
    const selectedIndex = parseInt(selectedBtn.getAttribute('data-index'));
    const questionData = quizData[currentQuestionIndex];
    const isCorrect = selectedIndex === questionData.correctAnswer;
    const feedbackBox = document.getElementById('quizFeedback');
    const nextBtn = document.getElementById('nextQuestionBtn');

    if (isCorrect) {
        selectedBtn.classList.replace('btn-outline-dark', 'btn-success');
        userScore++;
        feedbackBox.classList.add('bg-success', 'text-white', 'bg-opacity-75');
        feedbackBox.innerHTML = `<strong><i class="bi bi-check-circle-fill"></i> Correct!</strong> <br> ${questionData.explanation}`;
        console.log("✅ Correct! Score:", userScore);
    } else {
        selectedBtn.classList.replace('btn-outline-dark', 'btn-danger');
        // Highlight correct answer
        document.querySelector(`.quiz-option[data-index="${questionData.correctAnswer}"]`).classList.replace('btn-outline-dark', 'btn-success');
        
        feedbackBox.classList.add('bg-danger', 'text-white', 'bg-opacity-75');
        feedbackBox.innerHTML = `<strong><i class="bi bi-x-circle-fill"></i> Incorrect.</strong> <br> ${questionData.explanation}`;
        console.log("❌ Incorrect. Score:", userScore);
    }

    feedbackBox.style.display = 'block';
    if (nextBtn) {
        nextBtn.style.display = 'inline-block';
        nextBtn.textContent = currentQuestionIndex === quizData.length - 1 ? 'Finish Assessment' : 'Next Question';
        console.log("📌 Next button shown. Button text:", nextBtn.textContent);
    } else {
        console.warn("⚠️ Next button not found when trying to show it");
    }
    
    // Update live score display
    document.getElementById("liveScore").textContent = userScore;
}

function updateQuizProgress() {
    const progressBar = document.getElementById('quizProgressBar');
    if (progressBar) {
        const progressPercentage = ((currentQuestionIndex) / quizData.length) * 100;
        progressBar.style.width = `${progressPercentage}%`;
    }
}

function showFinalResults() {
    console.log("🏁 Showing final results");
    const questionContainer = document.getElementById('quizContainer');
    const nextBtn = document.getElementById('nextQuestionBtn');
    const finalPercentage = (userScore / quizData.length) * 100;
    
    if (typeof setQuizScore === 'function') {
        setQuizScore(Math.round(finalPercentage));
    }
    if (nextBtn) nextBtn.style.display = 'none';

    const passed = finalPercentage >= PASSING_SCORE;

    let resultHtml = `
        <div class="text-center p-5 shadow-card rounded-xl bg-white">
            <div class="mb-3">
                <span class="section-tag">ASSESSMENT COMPLETE</span>
            </div>
            <h2 class="mb-4 display-5 fw-bold">
                ${passed ? "🎉 Congratulations!" : "📚 Keep Learning!"}
            </h2>
            <div class="display-1 mb-3 ${passed ? 'text-success' : 'text-warning'}">
                ${Math.round(finalPercentage)}%
            </div>
            <p class="lead mb-4">You scored ${userScore} out of ${quizData.length}.</p>
            <div class="mb-4">
                <div class="progress progress-tall">
                    <div class="progress-bar ${passed ? 'bg-success' : 'bg-warning'}" style="width:${Math.round(finalPercentage)}%"></div>
                </div>
            </div>
    `;

    if (passed) {
        resultHtml += `
            <div class="alert alert-success">
                <h4><i class="bi bi-trophy-fill"></i> Excellent Work!</h4>
                <p>You have demonstrated a solid understanding of Healthcare Data Standards.</p>
                <hr>
                <p class="mb-0">You are now eligible for your certificate of completion.</p>
            </div>
            <a href="certificate.html" class="btn btn-primary btn-lg mt-3"><i class="bi bi-award"></i> View Certificate</a>
        `;
    } else {
        resultHtml += `
            <div class="alert alert-warning">
                <h4><i class="bi bi-book-fill"></i> Keep Learning!</h4>
                <p>You need ${PASSING_SCORE}% to pass. Please review the modules and try again.</p>
            </div>
            <button onclick="location.reload()" class="btn btn-outline-primary btn-lg mt-3"><i class="bi bi-arrow-clockwise"></i> Retake Quiz</button>
        `;
    }

    resultHtml += `</div>`;
    
    if (questionContainer) questionContainer.innerHTML = resultHtml;
}