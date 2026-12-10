
import ollama from "ollama";

export async function createEmbedding(text) {
  if (!text || !text.trim()) {
    throw new Error("Text cannot be empty");
  }

  const response = await ollama.embed({
    model: "embeddinggemma",
    input: text
  });

  const vector = response.embeddings[0];

  // console.log("Embedding generated!");
  // console.log("Vector dimensions:", vector.length);
  // console.log("First five values:", vector.slice(0, 5));

  return vector;
}


export async function createChunk(text,documentId) {

    const embedding = await createEmbedding(text)

    return {
            documentId,
            text,
            embedding
    }
    
}


async function main() {
  try {
    await createEmbedding(
      "JavaScript closures remember variables from their outer scope."
    );

    const chunk = await createChunk("A JavaScript closure remembers variables from its outer scope.",
        "javascript-001"
    )

    console.log("Document ID:", chunk.documentId);
   console.log("Original text:", chunk.text);
   console.log("Embedding dimensions:", chunk.embedding.length);

  } catch (error) {
    console.error("Error:", error.message);
  }
}

//main();
