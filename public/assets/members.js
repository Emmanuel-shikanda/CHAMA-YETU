let form = document.getElementById('add-member-form')

form.addEventListener('submit',function(event){

event.preventDefault();

let fullnameLabel=document.getElementById('firstname');

let userfullnameinput = document.getElementById('am-first').value.trim();

let namePattern = /^[A-Za-z]+(?:[ '-][A-Za-z]+)*$/;

if(userfullnameinput.length < 3){

    fullnameLabel.textContent='Name too short';
    fullnameLabel.style.color='red';

  setTimeout(function(){
     fullnameLabel.textContent='Full Name';
    fullnameLabel.style.color='';
    },4000)

    return;

}

if(!namePattern.test(userfullnameinput)){

    fullnameLabel.textContent='Enter valid name pliz';
    fullnameLabel.style.color='red';

    setTimeout(function(){
    fullnameLabel.textContent='First Name';
    fullnameLabel.style.color='';
    },4000)

    return;

}

let secondName=document.getElementById('lastname');

let secondNameinput= document.getElementById('am-last').value.trim();

let namePatter = /^[A-Za-z]+(?:[ '-][A-Za-z]+)*$/;

if(secondNameinput.length < 3){

    fullnameLabel.textContent='Name too short';
    fullnameLabel.style.color='red';

  setTimeout(function(){
     fullnameLabel.textContent='last Name';
    fullnameLabel.style.color='';
    },4000)

    return;

}

if(!namePatter.test(secondNameinput)){

    secondName.textContent='Enter valid name pliz';
    secondName.style.color='red';

    setTimeout(function(){
    secondName.textContent='last Name';
    secondName.style.color='';
    },4000)

    return;

}


let phoneLabel = document.getElementById('phone');

let userPhone = document.getElementById('am-phone').value;

let hintId = document.getElementById('form-hint-id');

let phonePattern = /^(?:\+254|254|0)(?:7|1)\d{8}$/;

if(!phonePattern.test(userPhone)){
phoneLabel.textContent="invalid M-pesa number";
phoneLabel.style.color='red'
hintId.style.color='red'

setTimeout(function(){
phoneLabel.textContent="phone number";
phoneLabel.style.color='';
hintId.style.color="";

},6000)

return;
}


let emailLabel = document.getElementById('email-label');
let useremailInput = document.getElementById('email').value;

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


form.submit()

})




let userDate = document.getElementById('date');

let today = new Date();

let year = today.getFullYear();

let month = String(today.getMonth() + 1).padStart(2, '0');

let day = String(today.getDate()).padStart(2, '0');

let todayD= year + '-' + month + '-' + day;

console.log(todayD)

userDate.setAttribute('min', todayD);



setTimeout(function(){

let errorMessage = document.querySelector('.error-message');

if(errorMessage){
errorMessage.remove();
}


},7000)


//serch-filter

let memberSearch = document.getElementById('memberSearch');

memberSearch.addEventListener('input',function(){

let searchValue = memberSearch.value.toLowerCase().trim();

let memberRows = document.querySelectorAll('tbody tr');

memberRows.forEach(function(row){

let memberName = row.querySelector('.who b').textContent.toLowerCase();

let memberNumber = row.querySelector('.who small').textContent.toLowerCase();

let phoneNumber = row.querySelector('.ph').textContent.toLowerCase();

let searchableText = memberName + ' ' + memberNumber + ' ' + phoneNumber;

if(searchableText.includes(searchValue)){
row.style.display='';

}
else{
    row.style.display='none'
}


})


})













































