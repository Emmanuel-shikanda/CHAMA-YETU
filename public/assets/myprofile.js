
let notificationTimer;

function showNotification(message, type) {

    let notification = document.getElementById('pf-notification');

    if (!notification) {

        notification = document.createElement('div');

        notification.id = 'pf-notification';

        document.body.appendChild(notification);

    }

    notification.className = 'pf-notification ' + type;

    notification.textContent = message;

    clearTimeout(notificationTimer);

    notificationTimer = setTimeout(function() {

        notification.remove();

    }, 5000);

}



//profiel-picture

let dp = document.getElementById('profilePreview');

let profileinput = document.getElementById('pf-photo');

profileinput.addEventListener('change',function(){

    let photo = profileinput.files[0];

    if(photo){
 
    let allowedFiles = ['image/jpeg','image/png','image/webp'];

    if(!allowedFiles.includes(photo.type)){
     showNotification('please select a JPG, PNG, or WEBP, image','error');

     profileinput.value=''

    return;

    }

    //check-image-size

    if(photo.size > 2 * 1024 * 1024){

showNotification('image size must not exceed 2 MB ','error');

profileinput.value='';

return

    }



    let imageUrl = URL.createObjectURL(photo)

    dp.src = imageUrl;
    
    }


})


let generalForm = document.getElementById('generalForm')


generalForm.addEventListener('submit',function(event){

event.preventDefault();

let fullnameLabel=document.getElementById('full-name-label');

let userfullnameinput = document.getElementById('full-name').value.trim();

let namePattern = /^[A-Za-z]+(?:[ '-][A-Za-z]+)*$/;

if(userfullnameinput.length < 3){

    showNotification('Name is too short', 'error');

    return;

}

if(!namePattern.test(userfullnameinput)){

    showNotification('Please enter a valid name', 'error');

    return;

}

//email-validation

let emailLabel = document.getElementById('email-label');
let useremailInput = document.getElementById('email').value;

let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if(!emailPattern.test(useremailInput)){

    showNotification('Please enter a valid email address', 'error');

    return;

}

let phoneLabel = document.getElementById('phone-label');

let userPhone = document.getElementById('phone').value;


let phonePattern = /^(?:\+254|254|0)(?:7|1)\d{8}$/;

if(!phonePattern.test(userPhone)){

    showNotification('Please enter a valid M-Pesa number', 'error');

    return;

}


generalForm.submit()

})

setTimeout(function(){

let errorMessage = document.querySelector('.pf-error-message');

if(errorMessage){
errorMessage.remove();
}


},4000);

setTimeout(function(){

let errorMessage = document.querySelector('.pf-success-message');

if(errorMessage){
errorMessage.remove();
}


},4000)



let passwordForm = document.getElementById('passwordForm');

passwordForm.addEventListener('submit', function(event) {

    event.preventDefault();

    let currentPassowrd = document.getElementById('pf-current').value.trim();

    let newPassword = document.getElementById('pf-new').value.trim();

    let confirmPassword = document.getElementById('pf-confirm').value.trim();

    let passwordPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

    if (currentPassowrd === '') {
        showNotification('Please enter your current password', 'error');
        return;
    }

    if (newPassword === '') {
        showNotification('Please enter your new password', 'error');
        return;
    }

    if (confirmPassword === '') {
        showNotification('Please confirm your new password', 'error');
        return;
    }

    if (newPassword !== confirmPassword) {
        showNotification('Passwords do not match', 'error');
        return;
    }

    if (newPassword.length < 8) {
        showNotification('Password must be at least 8 characters', 'error');
        return;
    }

    if (!passwordPattern.test(newPassword)) {
        showNotification('Password must contain uppercase, lowercase, number and special character', 'error');
        return;
    }

    passwordForm.submit();

});


let serverNotification = document.getElementById('pf-notification');

if(serverNotification){

    setTimeout(function(){

        serverNotification.remove();

    }, 5000);

}


let passwordIcons = document.querySelectorAll('.pf-password-icon');

let passwordinputs = document.querySelectorAll('.pf-password-input');

passwordIcons.forEach(function(icon){

icon.addEventListener('click',function(){

    let passwordInput = document.getElementById(icon.parentElement.getAttribute('data-target'));

    if(passwordInput.type ==='password'){
passwordInput.type='text';
icon.src=icon.getAttribute('data-hide-src')
    }else{

passwordInput.type='password';
icon.src=icon.getAttribute('data-show-src')
    }



})






})































