async function askAI(){

const question =
document.getElementById("question").value;

const response = await fetch("/ask-ai",{

method:"POST",
headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({
question:question
})

});

const data = await response.json();

document.getElementById("response").innerHTML =
marked.parse(data.answer);

}