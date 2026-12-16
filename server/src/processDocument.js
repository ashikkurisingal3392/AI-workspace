import { createEmbedding } from "./embedding.js";
import documentChunk from "./models/DocumentChunk.js";
import { chunkSentences, splitSentences } from "./sentenceChunk.js";


export async function processDocument(
    text,
    documentId,
    size=500,
    overlapCount=1
){


    //// Step 1: Split document text

    // const chunks =  chunkText(text,size,overlap)

    const sentences =splitSentences(text)

    const chunks = chunkSentences(sentences,size,overlapCount)

    const documentsToSave=[]

     // Step 2: Generate embeddings for each chunk

     for(let i=0;i<chunks.length;i++){

        const embedding = await createEmbedding(chunks[i])

        documentsToSave.push({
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

  const savedChunks = await documentChunk.insertMany(documentsToSave)
    
  return {
    documentId,
    totalChunks :savedChunks.length
  }

}

