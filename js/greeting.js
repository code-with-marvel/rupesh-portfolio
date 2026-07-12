/* ==========================================
   Greeting
========================================== */

document.addEventListener("DOMContentLoaded",()=>{

    const greeting=document.querySelector(".greeting");

    if(!greeting) return;

    const hour=new Date().getHours();

    let text="";

    if(hour<12){

        text="☀️ Good Morning";

    }else if(hour<17){

        text="🌤 Good Afternoon";

    }else{

        text="🌙 Good Evening";

    }

    greeting.textContent=text;

});