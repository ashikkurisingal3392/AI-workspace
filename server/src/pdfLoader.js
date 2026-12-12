import { PDFParse } from "pdf-parse";

import { readFile } from 'node:fs/promises'


export async function extractPdfText(filePath) {

    if (typeof filePath !== "string" || filePath.trim().length === 0) {
        throw new Error("A valid file path is required")
    }

    let parser;

    try {


        // 1. Read the PDF using readFile()
        //readFile -> reads pdf file  from path, return content as buffer(binary data)

        const buffer = await readFile(filePath)


        // 2. Create a PDFParse instance

        parser = new PDFParse({
            data: buffer
        })

        // 3. Extract text using getText()
        //takes pdf data and extract the readable text

        const result =await parser.getText()

        // 4. Return the extracted text

        return result.text


    }
    finally {
        if (parser) {
            await parser.destroy()

        }



    }






}