    

const coverInput = document.getElementById('st-cover-file');

coverInput.addEventListener('change', function() {

    const file = coverInput.files[0];

    if (!file) {
        return;
    }

    // Check image type
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
        showMessage('Please select a JPG, PNG or WEBP image.', 'error');
        coverInput.value = '';
        return;
    }

    // Check image size (4 MB)
    if (file.size > 4 * 1024 * 1024) {
        showMessage('Image size must not exceed 4 MB.', 'error');
        coverInput.value = '';
        return;
    }

    const preview = document.getElementById('st-cover-preview');

    const imageUrl = URL.createObjectURL(file);

    preview.src = imageUrl;

});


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




let regenerateCode = document.getElementById('regenerate-code');

regenerateCode.addEventListener('click',function(){

    let chamaId = regenerateCode.dataset.chamaId;

fetch('/manager/'+ chamaId +'/settings/regeneratenewcode',{method:"POST"})
.then(function(res){
return res.json();
})
.then(function(data){
if(data.success){


showMessage(data.message,'success');

window.location.reload();

}else{
showMessage(data.message,'error');
}


})
.catch(function(err){
console.log(err)

})

})


let copyCodeBtn = document.getElementById('copy-code-btn');

copyCodeBtn.addEventListener('click',function(){

const joinCode = document.querySelector('.st-code-main b').textContent.trim();

navigator.clipboard.writeText(joinCode)

.then(function(){
showMessage('code copied successfully!','success');

})
.catch(function(err){
console.log(err)
showMessage('could not copy code','error');

})


})





















































