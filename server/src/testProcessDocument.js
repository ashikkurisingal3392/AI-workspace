import "dotenv/config"
import { connectionDB } from "./db.js";
import mongoose from "mongoose";
import { processDocument } from "./processDocument.js";




async function main(){

    try{


        await connectionDB()

        const sampleText=`
      JavaScript closures allow functions to access variables
      from their outer lexical scope.

      A closure is created when a function is defined inside
      another function and retains access to outer variables
      even after the outer function has finished executing.

      Closures are useful for data privacy, maintaining state
      and working with callbacks in JavaScript.
    `;


    const result = await processDocument(
        sampleText,"javascript-notes-002",100,20
    )

      
    console.log("Document processed successfully!");
    console.log("Document ID:", result.documentId);
    console.log("Total chunks saved:", result.totalChunks);


    }
    catch(err){
        console.error("Processing Error:", err.message);
        process.exitCode=1
        
    }
    finally{
       await mongoose.disconnect()
    }
}

main()