module.exports = function(req,res,next){

let chama = res.locals.chama; 

let user = res.locals.user;

if(!chama || !user){

    return res.status(403).send('Access denied');

}

if(String(chama.chairman)!==String(user._id)){
    return res.status(403).send('Acces denied')
}


next()




}