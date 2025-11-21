const botao1 = document.querySelector("#login-btn")
const botao2 = document.querySelector("#registro-btn")
const signup = document.querySelector("#login")
const signin = document.querySelector("#form-registo")




function registro(){
    signup.style.left = "-510px"
    signin.style.right = "5px"
    botao1.className +=" btn-color "
    botao2.className = "btn" 
}
function login(){
   
    signup.style.left = "4px"
    signin.style.right = "-520px"
    botao1.className = "btn"
    botao2.className += " btn-color "
}

function fmenu(){
    const i = document.querySelector("#navmenu")
    if (i.className === "nav-menu") {
        i.className += "responsive"
        
    } else{
        i.className = "nav-menu "
    }  
}

