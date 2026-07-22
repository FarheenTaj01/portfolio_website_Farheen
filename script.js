//script.js- First connection to portfolio website

//1.Check that Js is working
console.log("Hello World!!!!!!!!!!!!");

//2.Display the current year in the footer
let footerYear=document.querySelector('.footer-year');
console.log(footerYear);
if(footerYear){
    footerYear.textContent=new Date().getFullYear();
}

//3. Greeting based on time of day
function getGreeting(){
    const hour =new Date().getHours();
    console.log(hour);
    if (hour < 12) return "Good Morning";
    if (hour < 17) return "Good Afternoon";
    return "Good Evening"
}

    const HeroTitle= document.querySelector('.hero-section h1');
    console.log(HeroTitle);
    if (HeroTitle){
    HeroTitle.textContent = `${getGreeting()}, Welcome!!!!!`;
}