import "dotenv/config"
import mongoose from "mongoose"

import { connectionDB } from "./db.js"
import documentChunk from "./models/DocumentChunk.js"
import {createChunk} from './embedding.js'



async function main(){

    try{

        await connectionDB()

        const chunk = await  createChunk(
             "A JavaScript closure remembers variables from its outer scope.",
                "javascript-001"

        )


        const savedChunk = await documentChunk.create({
            ...chunk, chunkIndex:0
        })

        console.log("chunk saved succesfully");
         console.log("MOngodb Id",savedChunk._id);
           console.log("Document Id",savedChunk.documentId);
        
    }
    catch(err){
        console.error("Error :",err.message);
        process.exitCode =1
        
    }
    finally{
        await mongoose.disconnect()
    }
}


main()