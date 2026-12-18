

document.addEventListener('DOMContentLoaded',function(){

const userinput = document.getElementById('fm-search');

const memberCards = document.querySelectorAll('.fm-card');

const noResults = document.getElementById('fm-no-results');


userinput.addEventListener('input',function(){

let userValue = userinput.value.toLowerCase().trim();

let count = 0;

memberCards.forEach(function(card){

const SearchData = card.dataset.search || '';

const matches = SearchData.includes(userValue);

card.style.display = matches ? '' : 'none';

if(matches){
    count++
}


})

if(noResults){
    noResults.hidden  = count !==0
}



})


})




















































