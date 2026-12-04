//image-uploder
let multer = require('multer');

//image-path
let path = require('path');

//photo-namer

let crypto = require('crypto');


//storage of the image 

let storage = multer.diskStorage({
    //file-destination
destination:function(req,file,cb){
cb(null,'public/uploads/chamaCovers');
},

//filename

filename:function(req,file,cb){
let uniqueName = crypto.randomBytes(16).toString('hex');
let extension = path.extname(file.originalname);

cb(null,uniqueName + extension);

}

})

let allowedFiles = ['image/jpeg','image/png','image/webp'];

let upload = multer({

storage:storage,

fileFilter:function(req,file,cb){
if(allowedFiles.includes(file.mimetype)){
cb(null,true);

}else{
cb(new Error('only JPG, PNG and WEBP images are allowed'))

}

},

//file-fileSize

limits:{
    fileSize:4 * 1024 * 1024
}

})





module.exports=upload;






































































