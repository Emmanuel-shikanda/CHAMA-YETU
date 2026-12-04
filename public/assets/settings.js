const coverInput = document.getElementById('st-cover-file');



coverInput.addEventListener('change',function(){

const file = coverInput.files[0];

console.log(file.size)

if(!file){
return;

}

if(!file.type.startsWith('image/')){
showMessage('please select a valid image.','error');
coverInput.value=''
return;

}
//if file size is great than 5mb

if(file.size >= 4 * 1024 * 1024){
showMessage('image size must not exceed 3mb','error');
coverInput.value='';
return

}

const preview = document.getElementById('st-cover-preview');

const imageUrl = URL.createObjectURL(file);

preview.src=imageUrl;


})


const chamaName = document.getElementById('c-name');
const chamaForm = document.getElementById('chamaForm');

chamaForm.addEventListener('submit', function(event) {

    const name = chamaName.value.trim();

    // Check minimum length
    if (name.length < 3) {
        event.preventDefault();
        showMessage('Chama name must contain at least 3 characters.', 'error');
        chamaName.focus();
        return;
    }

    // Allow letters, numbers, spaces, apostrophes, hyphens and ampersands
    const namePattern = /^[A-Za-z0-9]+(?:[ '&-][A-Za-z0-9]+)*$/;

    if (!namePattern.test(name)) {
        event.preventDefault();
        showMessage('Please enter a valid Chama name.', 'error');
        chamaName.focus();
        return;
    }

});






















































