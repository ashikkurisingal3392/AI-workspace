import { extractPdfText } from "./pdfLoader.js";



async function main() {

    try{


        const result = await extractPdfText('./uploads/sample.pdf')

        console.log(result);
        console.log("Total Characters:",result.length);
        
        
    }
    catch(err){
        console.error("extract parse error",err.message);
        
    }
    
}

main()