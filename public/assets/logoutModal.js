let logOutBTN = document.getElementById('side-logout');

let logoutOverlay = document.getElementById('logoutOverlay');



logOutBTN.addEventListener('click',function(){

    logoutOverlay.style.display='flex';


})

let cancelBTN = document.getElementById('cancelLogout');


cancelBTN.addEventListener('click',function(){

    logoutOverlay.style.display='none';


})


let confirmLogout = document.getElementById('confirmLogout');


confirmLogout.addEventListener('click',function(event){
event.preventDefault();

fetch('/signout',{method:"POST"})
.then(function(){

    window.location.href='/login'


})


})













































