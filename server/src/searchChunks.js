import "dotenv/config"
import mongoose from "mongoose";
import { createEmbedding } from "./embedding.js";
import documentChunk from "./models/DocumentChunk.js";
import { connectionDB } from "./db.js";



export async function searchChunks(question,documentIds){
    
    // Generate embedding for the user's question
    const  queryVector = await createEmbedding(question)


    //console.log("question embedding generated", queryVector.length);
    
   // Search MongoDB using Vector Search

   return  await documentChunk.aggregate([
    {
        $vectorSearch:{
            index:"embedding_vector_index",
            path:"embedding",
            queryVector:queryVector,
            numCandidates:20,
            limit:3,
            filter:{
                documentId:{
                    $in:documentIds
                }
            }
        }
    },
    {
        $project:{
            documentId:1,
            chunkIndex:1,
            text:1,
            score:{
                $meta:"vectorSearchScore"
            }
        }
    }
   ])
      
//    return result

}

// async function main(){

//     try{


//         await connectionDB();

//         const question = "what is javascript closure"

//         const result = await searchChunks(question)


//         console.log("\nSearch results:");
         
//         result.forEach((chunk,index)=>{
//             console.log(`\nResult ${index+1}`);
//             console.log('Document:',chunk.documentId);
//               console.log("Text:", chunk.text);
//               console.log("Similarity score:", chunk.score);
            
            
//         })

//     }
//     catch(err){
//         console.error("Error :",err.message);
//         process.exitCode=1
        
//     }
//     finally{

//        await mongoose.disconnect()
//     }

// }
// main()


