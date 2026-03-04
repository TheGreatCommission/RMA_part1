/**
 * RAPID MATHEMATICS ASSESSMENT (RMA) - GRADES 7-10
 * Complete Logic for Items 1-28
 */

const quizQuestions = {
    // Box 1
    1: { text: "Your classmate said that each of the expressions in Box 1 is equivalent to 1. Verify this by showing your computation for the expression: 4 x 4 - 5 x 3.", type: "math-step", full: ["16-15=1"], partial: ["4x4-5x3=1", "16-15"], maxScore: 2 },
    2: { text: "What must be the next number expression to 5 x 5 - 6 x 4 in Box 1?", type: "exact-match", full: ["6x6-7x5"], maxScore: 1 },
    3: { text: "Which of the following algebraic expressions represents the set of number expressions in Box 1?<br><strong>(a)</strong> n + (n+1) <br><strong>(b)</strong> n² - (n+1)(n-1) <br><strong>(c)</strong> (n+1)² - (n+2)n <br><strong>(d)</strong> 2n - 1 <br><strong>(e)</strong> n² + 1", type: "selection", required: ["b", "c"], forbidden: ["a", "d", "e"], maxScore: 2 },
    4: { text: "Explain or show why you think you have chosen the correct algebraic expressions in item 3.", type: "explanation", keywords: ["pattern", "n", "equivalent", "simplify", "pareho", "result", "one", "1"], maxScore: 2 },
    5: { text: "What does 'n' represent in your chosen expression in item 3?", type: "short-answer", keywords: ["term", "position", "number", "pwesto", "sunod", "sequence"], maxScore: 1 },
    
    // Table 1
    6: { text: "Show that 1024 is a power of 2. [Refer to Table 1]", type: "math-step", full: ["2^10", "2x2x2x2x2x2x2x2x2x2"], partial: ["2x2", "multiplyby2"], maxScore: 2 },
    7: { text: "Write the exponential form of 1024.", type: "exact-match", full: ["2^10"], maxScore: 1 },
    8: { text: "Find a number that is a power of 2 that meets BOTH of these conditions:<br> &bull; The number is a multiple of 16.<br> &bull; The number is also more than 50 but less than 200.", type: "exact-match", full: ["64", "128"], maxScore: 2 },
    
    // Fractions & Logic
    9: { text: "Which of the following is the largest value? <br> (a) 0.5 <br> (b) 1/4 <br> (c) 0.75 <br> (d) 2/5", type: "selection", required: ["c"], forbidden: ["a", "b", "d"], maxScore: 1 },
    10: { text: "Arrange the following numbers from least to greatest: 0.2, 1/5, 0.25, 1/8.", type: "math-step", full: ["1/8,1/5,0.2,0.25", "1/8,0.2,1/5,0.25"], partial: ["0.125,0.2,0.25"], maxScore: 2 },
    11: { text: "Find a fraction that is exactly halfway between 1/4 and 1/2.", type: "exact-match", full: ["3/8", "0.375"], maxScore: 1 },

    // Figure 1
    12: { text: "Based on Figure 1, what is the relationship between the number of absences and the academic grade?", type: "explanation", keywords: ["negative", "lower", "decreases", "bumababa", "correlation", "inverse", "pababa"], maxScore: 2 },
    13: { text: "Predict the academic grade of a student with 0 absences based on the trend in Figure 1.", type: "short-answer", keywords: ["95", "96", "97", "98", "high", "mataas"], maxScore: 1 },
    14: { text: "How many students represented in the graph have exactly 4 absences?", type: "exact-match", full: ["3"], maxScore: 1 },
    
    // Figure 2
    15: { text: "Using Figure 2, if the two lines are parallel and the given angle is 70°, what is the measure of its corresponding angle? Show your reasoning.", type: "math-step", full: ["70", "70degrees", "corresponding"], partial: ["180-70", "110"], maxScore: 2 },
    16: { text: "Based on the geometric properties shown in Figure 2, what can you conclude about the relationship between the two shapes? Explain your answer.", type: "explanation", keywords: ["congruent", "similar", "pareho", "proportional", "ratio", "scale", "side"], maxScore: 2 },

    // Table 2
    17: { text: "How many students participated in the music activity?", type: "exact-match", full: ["49"], maxScore: 1 },
    18: { text: "How many students did not participate in any of the two activities?", type: "exact-match", full: ["19"], maxScore: 1 },
    19: { text: "What is the probability of selecting a student who participated in both music and sports activities?", type: "math-step", full: ["18/110", "9/55", "0.16", "16%"], partial: ["18", "110"], maxScore: 2 },
    20: { text: "Write a question that can be answered using the information in Table 2.", type: "explanation", keywords: ["how", "many", "what", "probability", "students", "participate", "music", "sports", "?"], maxScore: 2 },

    // Figure 3
    21: { text: "Using Figure 3, what are the coordinates of Point A?", type: "exact-match", full: ["(3,2)", "3,2", "x=3,y=2"], maxScore: 1 },
    22: { text: "What is the distance between Point A and Point B in Figure 3? Show your solution using the distance formula or by counting units.", type: "math-step", full: ["5", "5units", "5sqrt"], partial: ["3^2+4^2", "9+16", "sqrt25"], maxScore: 2 },

    // Figure 4
    23: { text: "What are the coordinates of Point <em>C</em> in <em>Figure 4</em>?", type: "exact-match", full: ["(4,2)", "4,2"], maxScore: 1 },
    24: { text: "A line is drawn passing through points <em>B</em> and <em>C</em> in <em>Figure 4</em>. Select two ordered pairs that represent the coordinates of points that are also in this line.<br><br>(a) (1, -1)<br>(b) (1, -2)<br>(c) (2, 3)<br>(d) (3, 2)<br>(e) (4, 7)<br>(f) (5, 6)", type: "selection", required: ["c", "f"], forbidden: ["a", "b", "d", "e"], maxScore: 2 },
    25: { text: "Draw a line through points <em>A</em> and <em>B</em> in <em>Figure 4</em>. Which of the following ordered pairs represent all the points that are on this line?<br><br>(a) (x, -2x)<br>(b) (x, -2x+1)<br>(c) (x, -x)<br>(d) (x, -x+1)<br>(e) (x, -x+2)", type: "selection", required: ["b"], forbidden: ["a", "c", "d", "e"], maxScore: 1 },
    26: { text: "In <em>Figure 4</em>, connecting the points A, B and C will form a triangle, called triangle ABC. What is the area of triangle ABC? Show your method for getting the area.", type: "math-step", full: ["10", "10sq units", "10 units<sup>2</sup>"], partial: ["1/2", "0.5 * base * height", "base x height / 2"], maxScore: 2 },
    27: { text: "A point represents position. Suppose in <em>Figure 4</em>, point A represents the position of your house, point B represents the position of your school and point C represents the position of the barangay hall. There is a straight road that you can take to the school and the barangay hall from your house. Which is the shorter walk from your house, going to the school or to the barangay hall?", type: "exact-match", full: ["school", "point b", "b"], maxScore: 1 },
    28: { text: "Show or explain how you determined your answer in item 27.", type: "explanation", keywords: ["distance", "formula", "count", "units", "shorter", "closer", "pythagorean", "c<sup>2</sup>"], maxScore: 2 }
};

// --- 1. RENDER ENGINE ---
function renderQuiz() {
    const container = document.getElementById('questions');
    for (const [id, q] of Object.entries(quizQuestions)) {
        const html = `
            <div class="question-block">
                <p class="question-text"><strong>Item ${id}:</strong> ${q.text}</p>
                <textarea id="ans-${id}" placeholder="Type your answer here..."></textarea>
                <div id="feedback-${id}" class="feedback-msg"></div>
            </div>
        `;
        container.insertAdjacentHTML('beforeend', html);
    }
}

// --- 2. GRADING LOGIC ---
function normalize(text) {
    return text.toLowerCase()
               .replace(/\s+/g, '') 
               .replace(/\*/g, 'x') 
               .trim();
}

function calculateScore(id, input) {
    const q = quizQuestions[id];
    const rawInput = input.toLowerCase();
    const cleanInput = normalize(input);

    if (q.type === "math-step") {
        if (q.full.some(a => cleanInput.includes(a))) return 2;
        if (q.partial.some(a => cleanInput.includes(a))) return 1;
    } 
    else if (q.type === "exact-match") {
        return q.full.some(a => cleanInput.includes(a)) ? 1 : 0;
    } 
    else if (q.type === "selection") {
        if (q.forbidden.some(letter => rawInput.includes(letter))) return 0;
        const matchCount = q.required.filter(letter => rawInput.includes(letter)).length;
        if (matchCount === 2) return 2; 
        if (matchCount === 1) return 1; 
    } 
    else if (q.type === "explanation" || q.type === "short-answer") {
        let hits = 0;
        q.keywords.forEach(word => { if (rawInput.includes(word)) hits++; });
        return Math.min(hits >= 2 ? 2 : hits, q.maxScore);
    }
    return 0;
}

// --- 3. INITIALIZATION & EVENT LISTENERS ---
document.addEventListener('DOMContentLoaded', () => {
    renderQuiz();

    const quizForm = document.getElementById('quiz-form');
    const timerDisplay = document.getElementById('time-left');
    
    // Timer Logic: 50 Minutes
    let time = 50 * 60; 
    const countdown = setInterval(() => {
        let mins = Math.floor(time / 60);
        let secs = time % 60;
        timerDisplay.textContent = `${mins}:${secs < 10 ? '0' : ''}${secs}`;
        if (time-- <= 0) {
            clearInterval(countdown);
            alert("Time's up! Your 50 minutes are over.");
            quizForm.dispatchEvent(new Event('submit'));
        }
    }, 1000);

    // Form Submission
    quizForm.addEventListener('submit', (e) => {
        e.preventDefault();
        let total = 0;
        
        for (const id in quizQuestions) {
            const val = document.getElementById(`ans-${id}`).value;
            const score = calculateScore(id, val);
            total += score;
            
            const feedback = document.getElementById(`feedback-${id}`);
            feedback.innerHTML = `Score: ${score}/${quizQuestions[id].maxScore}`;
            feedback.style.color = score > 0 ? "green" : "red";
        }

        const totalPossible = Object.values(quizQuestions).reduce((sum, q) => sum + (q.maxScore || 0), 0);
        alert(`Assessment Complete! Final Score: ${total} / ${totalPossible}`);
    });

    // --- IMAGE ZOOM (MODAL) LOGIC ---
    const modal = document.getElementById("image-modal");
    const modalImg = document.getElementById("zoomed-img");
    const captionText = document.getElementById("caption");
    const closeModalBtn = document.querySelector(".close-modal");

    const figureImages = document.querySelectorAll('.figure-content img');
    
    figureImages.forEach(img => {
        img.addEventListener('click', function() {
            modal.style.display = "block";
            modalImg.src = this.src;
            captionText.innerHTML = this.alt; 
        });
    });

    closeModalBtn.addEventListener('click', () => {
        modal.style.display = "none";
    });

    modal.addEventListener('click', (e) => {
        if (e.target !== modalImg) {
            modal.style.display = "none";
        }
    });
});