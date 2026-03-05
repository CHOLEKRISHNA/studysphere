const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static("public"));

const { GoogleGenAI } = require("@google/genai");

const client = new GoogleGenAI({
apiKey: process.env.GEMINI_API_KEY
});

async function askAI(question){

const response = await client.models.generateContent({
model: "gemini-2.5-flash",
contents: question
});

return response.text;

}

app.post("/ask-ai", async (req,res)=>{

const question = req.body.question;

try{

const answer = await askAI(question);
res.json({ answer });

}catch(error){

console.log(error);

res.json({
answer:"AI error occurred"
});

}

});

app.listen(3000,()=>{
console.log("StudySphere AI running at http://localhost:3000");
});