window.addEventListener("load",()=>{

    const loader=document.querySelector(".loader");

    if(!loader) return;

    setTimeout(()=>{

        loader.classList.add("hide");

    },1800);

});