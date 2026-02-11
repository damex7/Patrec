let Iconss = document.getElementById("Iconss");
let Iconsss = document.getElementById("iconsss");
let lefttt = document.getElementById("lefttt");

Iconsss.addEventListener("click",()=>{
    if(!lefttt.classList.contains("displays")){
        lefttt.classList.add("displays");
    }   
})

Iconss.addEventListener("click", ()=>{
    if(lefttt.classList.contains("displays")){
        lefttt.classList.remove("displays");
    }
})

let Search_icon = document.getElementById("search-icon");
let Search_bar = document.getElementById("search-bar");

Search_icon.addEventListener("click", ()=>{
    if(!Search_bar.classList.contains("displayed")){
        Search_bar.style.display = "block";
        Search_icon.style.display = "none";
    }
})


///////// messages Js//////////////
let message_Container = document.getElementById("message_container");
let chat_Content = document.getElementById("chat_content");
let chat = document.getElementById("chat");
let back = document.getElementById("back");

chat_Content.addEventListener("click", ()=>{
    if(!message_Container.classList.contains("displays")){
        message_Container.style.display = "block";
        chat.classList.add("displayy");
    }
})

back.addEventListener("click", ()=>{
    if(!message_Container.classList.contains("displays")){
        message_Container.style.display = "none";
        chat.classList.remove("displayy");
        
    }
})

//////////////////////////////

let navBar1 = document.getElementById("navbar1");
let dropDown1 = document.getElementById("dropdown1");
let cancel1 = document.getElementById("cancel1");

dropDown1.addEventListener("click", ()=>{
    
})

