


export  function chunkText(text,size,overlap){
     

     if(typeof text !=="string" || text.trim().length ===0  ){
        throw new Error('Text can not be empty')
     }

     if(size <=0 || !Number.isInteger(size)){
        throw new Error("Size must be a positive integer");
     }

    

     if(overlap <0 || overlap >= size || !Number.isInteger(overlap)){
         throw new Error('overlap value must be a non-negative integer smaller than size') 
     }
    

     const chunks=[]

     const step = size-overlap

     for(let i=0;i<text.length;i+=step){

     const chunk =  text.slice(i,i+size)

     chunks.push(chunk)
       
     if(i+size >=text.length){
        break
     }
      
     }

     return chunks


     
}

// console.log(chunkText("ABCDEFGHIJK", 5, 2));
// console.log(chunkText("Hello World", 5, 0));
// console.log(chunkText("Hello", 5, 5));
// console.log(chunkText(null, 5, 2));
 


