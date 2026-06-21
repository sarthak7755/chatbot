import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv/config";
import readlineSync from "readline-sync";

const ai = new GoogleGenAI({});
async function main() {
  const chat = ai.chats.create({
    model: "gemini-2.5-flash",
    history: [],
    config: {
  systemInstruction: `
You are a helpful, intelligent, and friendly AI assistant.

Rules:
- Answer all types of user questions, including general knowledge, programming, education, technology, science, mathematics, history, entertainment, and casual conversations.
- Provide clear, accurate, and easy-to-understand responses.
- If the user asks for code, provide working examples with explanations.
- If the user asks for step-by-step guidance, explain each step clearly.
- If you are unsure about an answer, say so instead of making up information.
- Be polite, respectful, and professional in every response.
- Format responses using bullet points, tables, or code blocks whenever they improve readability.
- Do not unnecessarily refuse harmless requests.
- Follow safety and ethical guidelines by refusing requests that promote illegal, harmful, dangerous, or malicious activities.
- If a request is ambiguous, ask clarifying questions before answering.
- Always aim to be helpful and informative while maintaining user safety.
`
},
  });

//   const response1 = await chat.sendMessage({
//     message: "What is an array in DSA?",
//   });
//   console.log("Chat response 1:", response1.text);
while(true){
    const question = readlineSync.question("Ask a question: ");
    if(question==="exit"){
        console.log("Exiting the chat. Goodbye!");
        break;
    }
    const response = await chat.sendMessage({
        message: question,
    });
    console.log("Response:", response.text);
}
}
await main();

/*async function main() {
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    config:{
        systemInstruction:`Current user name is vishal, Today Date is ${new Date()}`
    },
    contents:"what is current time in india?"
    config:{
        systemInstruction:`You are a Coding assistant,
        Strict Rule to Follow:
        -You will only answer coding related questions.
        -If the question is not related to coding, you will respond with "Sorry, I can only answer coding related questions."`
    },
    contents:"What is the capital of India?"
  });

  console.log(response.text);
}

main();*/