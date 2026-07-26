const cards=document.querySelectorAll(".card");

window.addEventListener("scroll",()=>{

cards.forEach(card=>{

const top=card.getBoundingClientRect().top;

if(top<window.innerHeight-100){

card.style.opacity="1";
card.style.transform="translateY(0px)";

}

});

});

cards.forEach(card=>{

card.style.opacity="0";
card.style.transform="translateY(40px)";
card.style.transition="0.8s";

});
function setLanguage(lang){

const elements=document.querySelectorAll("[data-fr]");

elements.forEach(el=>{

if(el.tagName=="INPUT"){

el.placeholder=el.dataset[lang];

}else{

el.innerHTML=el.dataset[lang];

}

});

localStorage.setItem("language",lang);

}

window.onload=()=>{

const lang=localStorage.getItem("language") || "fr";

setLanguage(lang);

};
