import { generateAnswer } from "./generateAnswer.js";

async function main() {

    try{

        const question ="What is a JavaScript closure?"
        const retrievedChunks = [
    {
      documentId: "javascript-001",
      text: "A JavaScript closure remembers variables from its outer scope."
    }
  ];

        const answer = await generateAnswer(question,retrievedChunks)
         
        console.log("\nAI answer:\n",answer);
        
    }
    catch(err){
        console.error("Error",err.message);
        
    
    }
    
}

main()