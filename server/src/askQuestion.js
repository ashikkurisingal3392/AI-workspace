
import "dotenv/config";
import mongoose from "mongoose";

import { connectionDB } from "./db.js";
import { searchChunks } from "./searchChunks.js";
import { generateAnswer } from "./generateAnswer.js";

async function askQuestion(question) {
  // Step 1: Retrieve relevant document chunks
  const retrievedChunks = await searchChunks(question);

  console.log("\nRetrived Documnets :");

  retrievedChunks.forEach((chunk,index)=>{

    console.log(`Result ${index+1}`);
      console.log(`Text: ${chunk.text}`);
       console.log(`Score: ${chunk.score}`);


  })


  if (retrievedChunks.length === 0) {
    return "I couldn't find relevant information in your documents.";
  }

  console.log("Retrieved chunks:", retrievedChunks.length);


  // Temporary threshold for our experiment
  const MIN_SCORE = .78


  // Keep only sufficiently relevant chunks

  const releventChunks = retrievedChunks.filter((item) => item.score >= MIN_SCORE)


  // Stop if no chunks pass the threshold

  if (releventChunks.length === 0) {
    return "I couldn't find sufficiently relevant information in your uploaded documents."
  }



  // Send relevant chunks to the generative LLM
  // Step 2: Generate an answer using Gemma
  const answer = await generateAnswer(
    question,
    releventChunks
  );

  return answer;
}

async function main() {
  try {
    await connectionDB();

    const question = "What does the PDF explain about JavaScript Promises?";

    console.log("Question:", question);

    const answer = await askQuestion(question);

    console.log("\nAI Answer:\n", answer);

  } catch (error) {
    console.error("Error:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

main();
