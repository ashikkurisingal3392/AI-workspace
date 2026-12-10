import { chunkText } from "./chunkText.js";
import { createEmbedding } from "./embedding.js";
import documentChunk from "./models/DocumentChunk.js";



export async function processDocument(
    text,
    documentId,
    size=500,
    overlap=50
){


    //// Step 1: Split document text

    const chunks =  chunkText(text,size,overlap)

    const documentToSave=[]

     // Step 2: Generate embeddings for each chunk

     for(let i=0;i<chunks.length;i++){

        const embedding = await createEmbedding(chunks[i])

        documentToSave.push({
            documentId, 
            chunkIndex:i,
            text:chunks[i],
            embedding
        })


     }

     // Step 3: Replace previously ingested chunks
  // for this document, avoiding duplicate records.

  await documentChunk.deleteMany({documentId})

  // Step 4: Save all chunks in MongoDB

  const savedChunks = await documentChunk.insertMany(documentToSave)
    
  return {
    documentId,
    totalChunks :savedChunks.length
  }

}

