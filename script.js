document.addEventListener("DOMContentLoaded", function () {

    const safeClick = (id, fn) => {
        const el = document.getElementById(id);
        if (el) el.addEventListener("click", fn);
    };

    // HOME
    safeClick("startBtn", () => {
        document.getElementById("week1").scrollIntoView({ behavior: "smooth" });
    });

    // WEEK 1
    const output = document.getElementById("output");

    const show = (msg) => {
        output.textContent = msg;
    };

    safeClick("act1", () => show("Welcome to JavaScript!"));
    safeClick("act2", () => show("Variables Example"));
    safeClick("act3", () => show("58 + 12 = " + (58 + 12)));

    safeClick("act4", () => {
        let name = prompt("Enter your name:");
        if (name) show("Hello " + name);
    });

    safeClick("act5", () => {
        let age = parseInt(prompt("Enter your age:"));
        if (!isNaN(age)) show(age >= 18 ? "Eligible" : "Not Eligible");
    });

    safeClick("act6", () => {
        let text = "";
        for (let i = 1; i <= 5; i++) text += i + " ";
        show(text);
    });

    safeClick("act7", () => show("Button Clicked!"));

    // WEEK 2
    const colors = ["#a2dcfd", "#7de697", "#e5c786"];
    let index = 0;

    safeClick("w2act1", () => {
        document.body.style.backgroundColor = colors[index];
        index = (index + 1) % colors.length;
    });

    safeClick("w2act2", () => {
        document.body.classList.toggle("dark-mode");
    });

    safeClick("w2act3", () => {
        let li = document.createElement("li");
        li.textContent = "New Item";
        document.getElementById("itemList").appendChild(li);
    });

    safeClick("w2act4", () => {
        document.getElementById("removeMe")?.remove();
    });

    document.getElementById("textInput").addEventListener("input", function () {
        document.getElementById("charCount").textContent = this.value.length;
    });

    safeClick("w2act6", () => {
        let n1 = parseFloat(num1.value) || 0;
        let n2 = parseFloat(num2.value) || 0;
        result.textContent = n1 + n2;
    });

    safeClick("w2act7", () => {
        myImage.src = https//picsum.photos/300?random=${Math.random()};
    });

    safeClick("addTodo", () => {
        if (todoInput.value.trim()) {
            let li = document.createElement("li");
            li.textContent = todoInput.value;
            todoList.appendChild(li);
            todoInput.value = "";
        }
    });

});

// WEEK 3
let quizAvg = 0, examAvg = 0, mcoAvg = 0;

function computeQuizzes() {
    quizAvg = ((+quiz1.value || 0) + (+quiz2.value || 0)) / 2;
    document.getElementById("quizAvg").textContent = quizAvg.toFixed(2);
}

function computeExams() {
    examAvg = ((+exam1.value || 0) + (+exam2.value || 0)) / 2;
    document.getElementById("examAvg").textContent = examAvg.toFixed(2);
}

function computeMCO() {
    mcoAvg = ((+mco1.value || 0) + (+mco2.value || 0)) / 2;
    document.getElementById("mcoAvg").textContent = mcoAvg.toFixed(2);
}

function calculateFinal() {
    let final = quizAvg*0.2 + examAvg*0.3 + mcoAvg*0.5;
    document.getElementById("finalGrade").textContent = final.toFixed(2);
}

function resetGrades() {
    document.querySelectorAll("#week3 input").forEach(i => i.value = "");
}