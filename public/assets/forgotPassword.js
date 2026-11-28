

let forgorPasswordForm = document.getElementById('forgot-form')

forgorPasswordForm.addEventListener('submit',function(event){

event.preventDefault()

let emailLabel = document.getElementById('email-label');
let useremailInput = document.getElementById('forgot-email').value;

let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if(!emailPattern.test(useremailInput)){
emailLabel.textContent="invalid email";
emailLabel.style.color='red';

setTimeout(function(){
emailLabel.textContent="Enter email";
emailLabel.style.color='';

},3000)

return;
}



forgorPasswordForm.submit()


})


setTimeout(function(){

let errorMessage = document.querySelector('.error-message');

if(errorMessage){
errorMessage.remove();
}


},7000)

setTimeout(function(){

let Message = document.querySelector('.success-message');

if(Message){
Message.remove();
}


},7000)














































































































