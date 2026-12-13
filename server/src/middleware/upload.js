import multer from "multer";

const storage =multer.diskStorage({
    destination:"./uploads/",
    filename:(req,file,cb)=>{

        cb(null,`${Date.now()}-${file.originalname}`)
    }
})

const uplaod =multer({
    storage,
    limits:{
        fileSize:10*1024*1024 //10mb

    },
    fileFilter:(req,file,cb)=>{

        if(file.mimetype === "application/pdf"){
            cb(null,true)
        }
        else{
            cb(new Error("Only pdf files are allowed"))
        }
    }
})


export default uplaod