function checkAnswers(){

let fillAnswers = {
q1: "goes",
q2: "are",
q3: "were having"
};

let choiceAnswers = {
q4: "b",
q5: "since",
q6: "had started"
};

let correct = 0;
let incorrect = 0;

/* CHECK FILL */

for(let key in fillAnswers){

let input = document.getElementById(key);
let feedback = document.getElementById("f"+key.substring(1));

let userAnswer = input.value.toLowerCase().trim();

if(userAnswer === fillAnswers[key]){

feedback.innerHTML="✅ Correct";
feedback.style.color="green";
correct++;

}else{

feedback.innerHTML="❌ Incorrect (Correct: "+fillAnswers[key]+")";
feedback.style.color="red";
incorrect++;

}

}

/* CHECK MULTIPLE CHOICE */

for(let key in choiceAnswers){

let selected = document.querySelector(`input[name=${key}]:checked`);
let feedback = document.getElementById("f"+key.substring(1));

if(selected && selected.value === choiceAnswers[key]){

feedback.innerHTML="✅ Correct";
feedback.style.color="green";
correct++;

}else{

feedback.innerHTML="❌ Incorrect";
feedback.style.color="red";
incorrect++;

}

}

let total = correct + incorrect;

document.getElementById("result").innerHTML =
"Correct: "+correct+" | Incorrect: "+incorrect+" | Total: "+total;

}