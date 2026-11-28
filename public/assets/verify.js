//reseted-password


let newPasswordForm = document.getElementById('reset-form')

let userpassword = document.getElementById('new-password');
let confirmuserpassword = document.getElementById('confirm-password')


newPasswordForm.addEventListener('submit',function(event){

    event.preventDefault()

let passwordLabel=document.getElementById('password-label');

let userpasswordvalue = userpassword.value;

if(userpasswordvalue.length < 8){
passwordLabel.textContent='password should have at least 8 characters';

passwordLabel.style.color='red';

setTimeout(function(){
passwordLabel.textContent='password';

passwordLabel.style.color='';
},4000)

return;

}

if(!/[A-Z]/.test(userpasswordvalue)){
passwordLabel.textContent='password should have at least a capital letter';

passwordLabel.style.color='red';

setTimeout(function(){
passwordLabel.textContent='password';

passwordLabel.style.color='';
},4000)

return;

}

if(!/[0-9]/.test(userpasswordvalue)){
passwordLabel.textContent='password should have at least a number ';

passwordLabel.style.color='red';

setTimeout(function(){
passwordLabel.textContent='password';

passwordLabel.style.color='';
},4000)

return;

}

if(!/[!@#$%^&*(),.?":{}|<>_\-+=]/.test(userpasswordvalue)){
passwordLabel.textContent='password should have at least a special character @/:{} ';

passwordLabel.style.color='red';

setTimeout(function(){
passwordLabel.textContent='password';

passwordLabel.style.color='';
},4000)

return;

}


let confirmuserpasswordValue=confirmuserpassword.value;

let confrimpasslabel=document.getElementById('confirm-password-label');

if( confirmuserpasswordValue !== userpasswordvalue  ){

confrimpasslabel.textContent='passwords do not match '
confrimpasslabel.style.color='red';

passwordLabel.textContent='passwords do not match '
passwordLabel.style.color='red';

setTimeout(function(){
confrimpasslabel.textContent='Confirm password'
confrimpasslabel.style.color='';

passwordLabel.textContent='password '
passwordLabel.style.color='';


},5000)

return;
}else{


confrimpasslabel.textContent='passwords  match '
confrimpasslabel.style.color='green';

passwordLabel.textContent='passwords match '
passwordLabel.style.color='green';

}

newPasswordForm.submit();

  })


let btnToogle = document.getElementById('eye-toggle');
let eyePaasword=document.getElementById('password-eye');

btnToogle.addEventListener('click',function(){

    
if(userpassword.type==='password'){
userpassword.type='text';
eyePaasword.src='/assets/images/icons8-eye-100.png';

}
else{
userpassword.type='password';
eyePaasword.src='/assets/images/icons8-closed-eye-100.png';

}
})




let confirmToogle = document.getElementById('confirm-eye');
let confirmimg =document.getElementById('confirm-img');


confirmToogle.addEventListener('click',function(){

    
if(confirmuserpassword.type==='password'){
confirmuserpassword.type='text';
confirmimg.src='/assets/images/icons8-eye-100.png';

}
else{
confirmuserpassword.type='password';
confirmimg.src='/assets/images/icons8-closed-eye-100.png';

}
})












//disapper-error-message

setTimeout(function(){

let errorMessage = document.querySelector('.error-message');

if(errorMessage){
errorMessage.remove();
}


},4000)



