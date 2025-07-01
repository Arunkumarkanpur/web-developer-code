let button = document.getElementById("btn")


button.addEventListener("click" , ()=>{
    alert("dont click here yet")

    document.querySelector(".box").innerHTML = "<b>yeh you click here enjoy your click!</b>"
})

// button.addEventListener("contextmenu" , ()=>{
//     alert("dont hack us by right click please")
// })
// document.addEventListener("keydown" , (e)=>{
//     console.log(e.key, e.keyCode)
// })