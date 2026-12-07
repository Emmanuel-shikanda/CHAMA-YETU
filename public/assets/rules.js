const addRuleForm = document.getElementById('addRuleForm');

if(addRuleForm){

    addRuleForm.addEventListener('submit',function(event){

     const title = document.getElementById('title').value.trim();

     const description= document.getElementById('description').value.trim();

     const punishment= document.getElementById('punishment').value.trim();


        if(!title || !description || !punishment){

            event.preventDefault();

            showMessage('please fill in all the rule fields','error');

            return;
        }

        const titlePattern = /^(?=.*[a-zA-Z])[a-zA-Z0-9\s&'-]{3,60}$/;


       if(!titlePattern.test(title)){

            event.preventDefault();

            showMessage('title must be 3-60 characters and contain atleats one letters.Use only letters numbers spaces, & apostophies or hyphens','error')

            return;
        }

        const descriptionPattern = /^(?=.*[a-zA-Z]).{10,500}$/;

        if (!descriptionPattern.test(description)) {

    event.preventDefault();

    showMessage('Description must be between 10 and 500 characters and contain at least one letter.', 'error');

    return;
}

const punishmentPattern = /^(?=.*[a-zA-Z]).{5,200}$/;

if (!punishmentPattern.test(punishment)) {

    event.preventDefault();

    showMessage('Punishment must be between 5 and 200 characters and contain at least one letter.', 'error');

    return;
}
    })









}

const updateRulesForm = document.getElementById('updateRulesForm');

if(updateRulesForm){

    updateRulesForm.addEventListener('submit',function(event){

     const updatetitle = document.getElementById('updateTitle').value.trim();

     const updatedescription= document.getElementById('updateDescription').value.trim();

     const updatepunishment= document.getElementById('updatePunishment').value.trim();


        if(!updatetitle|| !updatedescription|| !updatepunishment){

            event.preventDefault();

            showMessage('please fill in all the rule fields','error');

            return;
        }

        const titlePattern = /^(?=.*[a-zA-Z])[a-zA-Z0-9\s&'-]{3,60}$/;


       if(!titlePattern.test(updatetitle)){

            event.preventDefault();

            showMessage('title must be 3-60 characters and contain atleats one letters.Use only letters numbers spaces, & apostophies or hyphens','error')

            return;
        }

        const descriptionPattern = /^(?=.*[a-zA-Z]).{10,500}$/;

        if (!descriptionPattern.test(updatedescription)) {

    event.preventDefault();

    showMessage('Description must be between 10 and 500 characters and contain at least one letter.', 'error');

    return;
}

const punishmentPattern = /^(?=.*[a-zA-Z]).{5,200}$/;

if (!punishmentPattern.test(updatepunishment)) {

    event.preventDefault();

    showMessage('Punishment must be between 5 and 200 characters and contain at least one letter.', 'error');

    return;
}
    })









}















