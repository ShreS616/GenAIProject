const multer=require('multer') // middle ware used to read pdf data

const upload = multer({
    storage:multer.memoryStorage(),
    limits:{
        fileSize: 3 * 1024 * 1024 //3MB
    }

})



module.exports = upload