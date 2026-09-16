document.addEventListener("DOMContentLoaded", function () {

const bind=(id,fn)=>{
const el=document.getElementById(id);
if(el) el.addEventListener("click",fn);
};

bind("enterBtn",showActivities);

bind("activity1Btn",activity1);
bind("activity2Btn",activity2);
bind("activity3Btn",activity3);
bind("activity4Btn",activity4);
bind("activity5Btn",activity5);
bind("activity6Btn",activity6);
bind("activity7Btn",activity7);
bind("activity8Btn",activity8);
bind("activity9Btn",activity9);
bind("activity10Btn",activity10);
bind("activity11Btn",activity11);
bind("activity12Btn",activity12);
bind("activity13Btn",activity13);
bind("activity14Btn",activity14);
bind("activity15Btn",activity15);

document.getElementById("weekSelect").addEventListener("change",function(){

const intro=document.getElementById("intro");
const activities=document.getElementById("activities");
const week1=document.getElementById("week1");
const week2=document.getElementById("week2");
const week3=document.getElementById("week3");

if(this.value==="home"){
activities.style.display="none";
intro.style.display="flex";
}

if(this.value==="week1"){
intro.style.display="none";
activities.style.display="block";
week1.style.display="grid";
week2.style.display="none";
week3.style.display="none";
}

if(this.value==="week2"){
intro.style.display="none";
activities.style.display="block";
week1.style.display="none";
week2.style.display="grid";
week3.style.display="none";
}

if(this.value==="week3"){
intro.style.display="none";
activities.style.display="block";
week1.style.display="none";
week2.style.display="none";
week3.style.display="flex";
}

});

});

/* WEEK 1 */

function showActivities(){
document.getElementById("intro").style.display="none";
document.getElementById("activities").style.display="block";
}

/* ================= WEEK 1 ================= */

function activity1() {
  console.clear();
  alert("Welcome to JavaScript!");
  console.log("This is my first JS program.");
}

function activity2() {
  console.clear();
  let name = "Ariane";
  let age = 24;
  let isStudent = true;

  console.log("Name:", name);
  console.log("Age:", age);
  console.log("Is Student:", isStudent);
  console.log(`My name is ${name}, I am ${age} years old.`);
}

function activity3() {
  console.clear();
  let num1 = 48;
  let num2 = 10;

  console.log("Sum:", num1 + num2);
  console.log("Difference:", num1 - num2);
  console.log("Product:", num1 * num2);
  console.log("Quotient:", num1 / num2);
}

function activity4() {
  console.clear();
  let userName = prompt("Enter your name:");
  let favNumber = prompt("Enter your favorite number:");
  if (userName && favNumber) {
    alert(`Hello ${userName}! Your favorite number is ${favNumber}.`);
  }
}

function activity5() {
    console.clear();

    let age = parseInt(prompt("Enter your age:"));

    if (isNaN(age)) {
        alert("Please enter a valid number.");
    } else if (age >= 18) {
        alert("You are eligible.");
    } else {
        alert("You are not eligible.");
    }
}

function activity6() {
    console.clear();

    console.log("For loop 1 to 10:");
    for (let i = 1; i <= 10; i++) {
        console.log(i);
    }

    console.log("While loop 10 to 1:");
    let j = 10;
    while (j >= 1) {
        console.log(j);
        j--;
    }
}

function activity7() {
  console.clear();
  alert("Button Clicked!");
}


/* WEEK 2 */

let colorIndex=0;
const colors=["#1e3c72","#8e44ad","#16a085"];

function activity8(){
document.body.style.background=colors[colorIndex];
colorIndex=(colorIndex+1)%colors.length;
}

let dark=false;

function activity9(){
dark=!dark;
document.body.style.background=dark?"#111":"";
}

function activity10(){
const ul=document.getElementById("listArea");
const li=document.createElement("li");
li.textContent="Item "+(ul.children.length+1);
ul.appendChild(li);
}

function activity11(){
const p=document.getElementById("paraToRemove");
if(p)p.remove();
}

function activity12(){
const text=document.getElementById("activity12Input").value;
document.getElementById("activity12Output").textContent="Characters: "+text.length;
}

function activity13(){
const a=Number(document.getElementById("num1").value);
const b=Number(document.getElementById("num2").value);
document.getElementById("activity13Output").textContent="Sum: "+(a+b);
}

/* IMAGE SWAP */

let imgIndex=0;
const images=["img1.jpg","img2.jpg","img3.jpg","img4.jpg","img5.jpg","img6.jpg"];

function activity14(){
const img=document.getElementById("myImage");
imgIndex=(imgIndex+1)%images.length;
img.src=images[imgIndex];
}

function activity15(){
const input=document.getElementById("todoInput");
const ul=document.getElementById("todoList");
if(input.value.trim()==="")return;
const li=document.createElement("li");
li.textContent=input.value;
ul.appendChild(li);
input.value="";
}

/* WEEK 3 — DYNAMIC GRADE CALCULATOR */

document.getElementById("quizCount").addEventListener("change",function(){

let count=this.value;
let container=document.getElementById("quizInputs");
container.innerHTML="";

for(let i=1;i<=count;i++){

container.innerHTML+=`
<input type="number" id="quizScore${i}" placeholder="Score">
`;

}

});


/* EXAM INPUTS */

document.getElementById("examCount").addEventListener("change",function(){

let count=this.value;
let container=document.getElementById("examInputs");
container.innerHTML="";

for(let i=1;i<=count;i++){

container.innerHTML+=`
<input type="number" id="examScore${i}" placeholder="Score">
`;

}

});


/* MCO INPUTS */

document.getElementById("mcoCount").addEventListener("change",function(){

let count=this.value;
let container=document.getElementById("mcoInputs");
container.innerHTML="";

for(let i=1;i<=count;i++){

container.innerHTML+=`
<input type="number" id="mcoScore${i}" placeholder="Score">
`;

}

});


/* COMPUTE QUIZ */

document.getElementById("computeQuizBtn").addEventListener("click",function(){

let count=document.getElementById("quizCount").value;
let total=0;

for(let i=1;i<=count;i++){

let score=Number(document.getElementById(`quizScore${i}`).value);
total += score;

}

document.getElementById("quizScore").value=(total/count).toFixed(2);

});


/* COMPUTE EXAM */

document.getElementById("computeExamBtn").addEventListener("click",function(){

let count=document.getElementById("examCount").value;
let total=0;

for(let i=1;i<=count;i++){

let score=Number(document.getElementById(`examScore${i}`).value);
total += score;

}

document.getElementById("examScore").value=(total/count).toFixed(2);

});


/* COMPUTE MCO */

document.getElementById("computeMcoBtn").addEventListener("click",function(){

let count=document.getElementById("mcoCount").value;
let total=0;

for(let i=1;i<=count;i++){

let score=Number(document.getElementById(`mcoScore${i}`).value);
total += score;
}

document.getElementById("mcoScore").value=(total/count).toFixed(2);

});


/* FINAL GRADE */

document.getElementById("calculateGradeBtn").addEventListener("click",function(){

let quiz=Number(document.getElementById("quizScore").value);
let exam=Number(document.getElementById("examScore").value);
let mco=Number(document.getElementById("mcoScore").value);

/* FINAL GRADE COMPUTATION */

let final=(quiz*0.20)+(exam*0.30)+(mco*0.50);
final=final.toFixed(2);

/* GRADE EQUIVALENT */

let grade="";

if(final>=90){
grade="A";
}
else if(final>=80){
grade="B";
}
else if(final>=70){
grade="C";
}
else if(final>=60){
grade="D";
}
else{
grade="F";
}

/* DISPLAY RESULT */

document.getElementById("gradeOutput").innerHTML=`

Ave Quiz : ${quiz.toFixed(2)} <br>
Exam : ${exam.toFixed(2)} <br>
MCO : ${mco.toFixed(2)} <br><br>

Final Grade : ${final} <br>
Grade : ${grade}

`;

});
/* RESET */

document.getElementById("resetGradeBtn").addEventListener("click",function(){

document.getElementById("quizInputs").innerHTML="";
document.getElementById("examInputs").innerHTML="";
document.getElementById("mcoInputs").innerHTML="";

document.getElementById("quizScore").value="";
document.getElementById("examScore").value="";
document.getElementById("mcoScore").value="";
document.getElementById("gradeOutput").textContent="";

});