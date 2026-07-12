document.addEventListener("DOMContentLoaded",()=>{

    const cursor=document.querySelector(".cursor");
    const outline=document.querySelector(".cursor-outline");

    if(!cursor || !outline) return;

    document.addEventListener("mousemove",(e)=>{

        cursor.style.left=e.clientX+"px";
        cursor.style.top=e.clientY+"px";

        outline.style.left=e.clientX+"px";
        outline.style.top=e.clientY+"px";

    });

    const hoverItems=document.querySelectorAll(
        "a,button,.project-card,.skill-card,.info-card"
    );

    hoverItems.forEach(item=>{

        item.addEventListener("mouseenter",()=>{

            cursor.classList.add("active");
            outline.classList.add("active");

        });

        item.addEventListener("mouseleave",()=>{

            cursor.classList.remove("active");
            outline.classList.remove("active");

        });

    });

});