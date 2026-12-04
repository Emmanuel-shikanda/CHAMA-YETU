let mutler = require('multer');

//built-path-in-nodejs

let path = require('path');

//crypto-for-uniqe-file-naming

let crypto = require('crypto');

//file-storage-instructions

let storage = mutler.diskStorage({
   
    //destination-of-file-stored

    destination:function(req,file,cb){
    cb(null,'public/uploads/profile-picture')
    },

    //filename of the picture-will-have

    filename:function(req,file,cb){
   let uniqeName = crypto.randomBytes(16).toString('hex');
   let extension = path.extname(file.originalname);
   cb(null,uniqeName + extension);

    }

});


let allowedFiles = ['image/jpeg','image/png','image/webp'];

let upload = mutler({

     storage:storage,

     //filter-only-images-in-the-file-uploads

     fileFilter:function(req,file,cb){

     if(allowedFiles.includes(file.mimetype)){
       cb(null,true);
     }else{
        cb(new Error('only JPG, PNG and WEBP images are allowed'))
     }
     },

     //file-size-considered

     limits:{
        fileSize:2*1024*1024
     }
     

})



module.exports=upload
















































