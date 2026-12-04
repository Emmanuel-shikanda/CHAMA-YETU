
(function(){
window.showMessage = function(message,type){
let messageBox = document.getElementById('global-message');

if(!messageBox){
return;
}

messageBox.textContent=message;

messageBox.className = ' chama-alert ' + type;

messageBox.style.display='block';

setTimeout(function(){
messageBox.style.display='none';
},4000)



}





})()