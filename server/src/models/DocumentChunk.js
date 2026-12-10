import mongoose from "mongoose";

const documentChunkSchema = new mongoose.Schema({

    documentId:{
        type:String,
        required:true,
        index:true
    },
    chunkIndex:{
        type:Number,
        required:true
    },
    text:{
        type:String,
        required:true
    },
    embedding:{
        type:[Number],
        required:true,
        validate:{
            validator:(values)=>values.length === 768,
            message:"Embedding must contain 768 dimensions "
        }
    }


},{timestamps:true})
    
const documentChunk = mongoose.model("DocumentChunk",documentChunkSchema)

export default documentChunk