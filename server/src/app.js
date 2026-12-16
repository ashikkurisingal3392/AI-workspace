import 'dotenv/config'
import { connectionDB } from "./db.js";
import uplaod from "./middleware/upload.js";
import express from "express";
import { randomUUID } from 'node:crypto'
import { extractPdfText } from './pdfLoader.js'
import { processDocument } from './processDocument.js';


const app = express()



app.use(express.json())

app.post('/api/documents/upload',
    uplaod.single("file")
    , async (req, res) => {

        try {



            if (!req.file) {
                return res.status(400).json({
                    message: "Please upload a PDF file"
                })
            }
            console.log("Uploaded file:", req.file);

            //step:1 Extract pdf text

            const extractedText = await extractPdfText(req.file.path)

            if (!extractedText || !extractedText.trim()) {

                return res.status(422).json({
                    message: "No readable text found in PDF"
                })
            }

            //step 2: generate a unique document ID

            const documentId = randomUUID()

            //step 3: chunk, generate embeddings
            //and save everything in mongoDB

            const result = await processDocument(extractedText, documentId, 100, 20)


            //step:4 send response


            return res.status(201).json({
                message: "PDF processed successfully",
                documentId: result.documentId,
                originalName: req.file.originalname,
                Characters: extractedText.length,
                totalChunks: result.totalChunks

            })



            //    return  res.status(201).json({

            //     message:"PDF uploaded successfully",
            //     file:{
            //         originalName:req.file.originalname,
            //         filename:req.file.filename,
            //         size:req.file.size
            //     }
            //    })


        }
        catch (err) {
            console.error("PDF processing error:", error.message);

            return res.status(500).json({
                message: "PDF processing failed"
            });



        }




    })

//handle error

// app.use((err,req,res,next)=>{
//     console.error("Upload error:", err.message);

//     return res.status(400).json({
//         messsage:err.message || "file upload failed"
//     })

// })


const PORT = process.env.PORT || 3000


const startServer = async () => {


    try {
        await connectionDB()

        app.listen(PORT, () => {

            console.log(`Server Running on port ${PORT}`);

        })
    }
    catch (err) {

        console.error("Failed to start server:", err.message);
        process.exit(1)



    }

}

startServer()