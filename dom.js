let btn = document.querySelector("#btn")
let heading = document.querySelector("#heading")

btn.addEventListener("click", function() {
    
    if(heading.style.display === "none"){
        heading.style.display = "block"
        btn.innerHTML = "Hide"
    }else {
        heading.style.display = "none"
        btn.innerHTML = "show"

    }
})