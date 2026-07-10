// =================================
// NAZAR STUDIO SCRIPT
// =================================


// ================================
// THEME SWITCH
// ================================


const themeBtn = document.getElementById("themeBtn");


const savedTheme = localStorage.getItem("theme");


if(savedTheme === "light"){

    document.body.classList.add("light");

    themeBtn.textContent = "☀️";

}




themeBtn.addEventListener("click",()=>{


    document.body.classList.toggle("light");


    if(document.body.classList.contains("light")){


        localStorage.setItem("theme","light");

        themeBtn.textContent="☀️";


    }else{


        localStorage.setItem("theme","dark");

        themeBtn.textContent="🌙";


    }


});








// ================================
// BURGER MENU
// ================================


const burger = document.getElementById("burger");

const nav = document.getElementById("nav");



burger.addEventListener("click",()=>{


    nav.classList.toggle("active");



    if(nav.classList.contains("active")){


        burger.textContent="✕";


    }else{


        burger.textContent="☰";


    }


});






// Закриття меню після кліку


document.querySelectorAll(".nav a")
.forEach(link=>{


    link.addEventListener("click",()=>{


        nav.classList.remove("active");


        burger.textContent="☰";


    });


});








// ================================
// LANGUAGE SWITCH
// ================================


const langBtn = document.getElementById("langBtn");


let language = "UA";



const heroTitle = document.querySelector(".hero h1");

const heroText = document.querySelector(".hero-content p:last-of-type");



langBtn.addEventListener("click",()=>{


if(language==="UA"){


    language="EN";


    langBtn.textContent="EN";


    heroTitle.innerHTML =
    `
    I create modern
    <span>
    websites
    </span>
    for business
    `;


    heroText.textContent =
    `
    I create fast, beautiful and responsive websites
    that help businesses grow.
    `;



}



else if(language==="EN"){


    language="CZ";


    langBtn.textContent="CZ";


    heroTitle.innerHTML =
    `
    Vytvářím moderní
    <span>
    webové stránky
    </span>
    pro firmy
    `;


    heroText.textContent =
    `
    Vytvářím rychlé a moderní webové stránky
    pro podnikání.
    `;



}




else{


    language="UA";


    langBtn.textContent="UA";


    heroTitle.innerHTML =
    `
    Створюю сучасні
    <span>
    вебсайти
    </span>
    для бізнесу
    `;



    heroText.textContent =
    `
    Допомагаю компаніям та підприємцям
    створювати сучасні сайти, які залучають клієнтів
    та розвивають їхній бізнес.
    `;


}



});









// ================================
// SCROLL ANIMATION
// ================================


const sections = document.querySelectorAll("section");



const observer = new IntersectionObserver((entries)=>{


entries.forEach(entry=>{


if(entry.isIntersecting){


entry.target.style.opacity="1";


entry.target.style.transform="translateY(0)";


}


});


},{

threshold:0.15

});






sections.forEach(section=>{


section.style.opacity="0";


section.style.transform="translateY(40px)";


section.style.transition="1s";


observer.observe(section);


});










// ================================
// SMOOTH SCROLL
// ================================


document.querySelectorAll('a[href^="#"]')
.forEach(anchor=>{


anchor.addEventListener("click",(e)=>{


e.preventDefault();


document.querySelector(anchor.getAttribute("href"))
.scrollIntoView({

behavior:"smooth"

});


});


});









console.log("🚀 Nazar Studio Ready");