import ollama from 'ollama'

async function getEmbedding(text){


    const response = await ollama.embed({
        model:"embeddinggemma",
        input:text
    })

    return response.embeddings[0]
}


function cosineSimilarity(vectorA,vectorB){
 

  const   lengthA =vectorA.length
  const   lengthB =vectorB.length

  if(lengthA === 0 || lengthB === 0){
    throw new Error("Vectors are empty")
  }

    if (lengthA !== lengthB) {
    throw new Error("Vector lengths must be equal");
  }


   const dotProductValue = dotProduct(vectorA,vectorB)

  const magnitudeA =  magnitude(vectorA)
   const MagnitudeB= magnitude(vectorB)

   if (magnitudeA === 0 || MagnitudeB === 0) {
    throw new Error("Vector magnitude cannot be zero");
  }

   return   dotProductValue/(magnitudeA*MagnitudeB)




}

function dotProduct(vectorA,vectorB){

    return vectorA.reduce((total,value,index)=>{

        return total+value*vectorB[index]
    },0)




}

function magnitude(vector){

    const sumOfSquare =vector.reduce((total,value)=>{

        return total+value**2
    },0)
       
    return Math.sqrt(sumOfSquare)
}


async function main() {

    const question ="What is a JavaScript closure?"

    const chunkA ="A closure remembers variables from its outer function scope."

    const chunkB ="JavaScript promises handle asynchronous operations."

    const questionVector = await getEmbedding(question)

    const vectorA =await getEmbedding(chunkA)
     const vectorB =await getEmbedding(chunkB)

     console.log("chunk A similarity", cosineSimilarity(questionVector,vectorA));

       console.log("chunk B similarity", cosineSimilarity(questionVector,vectorB));
     
    
}

main()