import "dotenv/config";
import mongoose from "mongoose";

import { connectionDB } from "./db.js";
import { extractPdfText } from "./pdfLoader.js";
import { processDocument } from "./processDocument.js";


async function main(){


    try{

        await connectionDB()

        const extractedText =await extractPdfText("./uploads/sample.pdf")
        console.log("Characters length: ",extractedText.length);

        if(!extractedText || !extractedText.trim()){

             throw new Error("No readable text found in PDF");

        }
        const result = await processDocument(extractedText,"javascript-pdf-001",100,20)
          


          console.log("Document processed successfully!");
        console.log("Document ID:", result.documentId);
          
        console.log("Total Chunk :",result.totalChunks);
        
        

    }
    catch(err){

        console.error("Processing pdf into RAG error",err.message);
        process.exitCode=1
        

    }
    finally{
        await mongoose.disconnect()
    }


}

main()