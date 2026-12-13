import 'dotenv/config'
import { connectionDB } from "./db.js";
import uplaod from "./middleware/upload.js";
import express from "express";


const app = express()



app.use(express.json())

app.post('/api/documents/upload',
    uplaod.single("file")
    ,(req,res)=>{


        if(!req.file){
            return res.status(400).json({
                message:"Please upload a PDF file"
            })
        }
    console.log("Uploaded file:",req.file);

   return  res.status(201).json({

    message:"PDF uploaded successfully",
    file:{
        originalName:req.file.originalname,
        filename:req.file.filename,
        size:req.file.size
    }
   })
   


})

//handle error

app.use((err,req,res,next)=>{
    console.error("Upload error:", err.message);

    return res.status(400).json({
        messsage:err.message || "file upload failed"
    })
    
})


const PORT=process.env.PORT || 3000


const startServer=async()=>{


    try{
       await connectionDB()

        app.listen(PORT,()=>{

            console.log(`Server Running on port ${PORT}`);
            
        })
    }
     catch(err){

        console.error("Failed to start server:", err.message);
        process.exit(1)
        


    }

}

startServer()