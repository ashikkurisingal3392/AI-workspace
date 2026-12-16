


export function splitSentences(text) {


    if (typeof text !== "string" || !text.trim()) {

        throw new Error("Text must be non empty string")
    }


    //step 1: Normalise whitespace

    const normaliseText = text.replace(/\s+/g, " ").trim()

    //step 2: Identify the sentence boundaries


    const sentences = normaliseText.split(/(?<=[.?!])\s+/)

    return sentences.filter(sentence => sentence.length > 0)
}

// const text = `
// JavaScript uses promises.
// A Promise represents the eventual completion or failure of an asynchronous operation.
// Async/await makes asynchronous code easier to understand.
// `;
// //console.log(splitSentences(text));


// const sentences = [
//     "JavaScript is useful.",
//     "This is an extremely long sentence that exceeds our maximum chunk size.",
//     "React is a JavaScript library."
// ];

export function chunkSentences(sentences, maxSize, overlapCount = 1) {


    const chunks = []

    let currentSentences = []

    /**
     * validations
     */
    if (!Array.isArray(sentences)) {
        throw new Error("Sentences must be an array")
    }

    if (!sentences.every(sentence => typeof sentence === "string")) {

        throw new Error("Every sentence must be string")
    }

    if (!Number.isInteger(maxSize) || maxSize <= 0) {
        throw new Error("MaxSize must be a positive integer")
    }


    if (!Number.isInteger(overlapCount) || overlapCount < 0) {
        throw new Error("overlapCount must be a non-negative integer")
    }


    for (const sentence of sentences) {


        const cleanSentence = sentence.trim()

        if (!cleanSentence) continue

        //Handle a sentence larger than maxSize

        if (cleanSentence.length > maxSize) {

            if (currentSentences.length > 0) {

                chunks.push(currentSentences.join(" "))
                currentSentences = []
            }

            chunks.push(cleanSentence)
            continue;
        }

        //calculate combined length

        const combinedLength = [...currentSentences, cleanSentence].join(" ").length

        // //first sentence
        // if (currentSentences.length === 0) {

        //     currentSentences.push(cleanSentence)
        //     continue
        // }

        //   console.log(`combined length:  ${currentSentences}`,combinedLength+" "+cleanSentence);
          
         //  Add sentence if it fits

        if (combinedLength <= maxSize) {

            currentSentences.push(cleanSentence)

        }
        else {

            //save previous chunk
            if (currentSentences.length > 0) {
                chunks.push(currentSentences.join(" "))

            }


            // //retail overlapping sentence
            // const retainedSentence = overlapCount > 0 ? currentSentences.slice(-overlapCount) : []


            // Find sentences to retain for overlap

            const retainedSentence = []

            for (let i = currentSentences.length - 1; i >= 0 && retainedSentence.length < overlapCount; i--) {

                const candidate = [currentSentences[i], ...retainedSentence, cleanSentence]

                if (candidate.join(" ").length <= maxSize) {

                    retainedSentence.unshift(currentSentences[i])
                }
                else {
                    break;
                }
            }



            //create a new current sentence chunk
            currentSentences = [...retainedSentence, cleanSentence]
        }
    }

    //save the final chunk
    if (currentSentences.length > 0) {
        chunks.push(currentSentences.join(" "))
    }

    return chunks
}


//console.log(chunkSentences(sentences, 30, 1));
