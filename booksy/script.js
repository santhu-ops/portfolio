/// selecting popup-boc overkly

var popoverlay=document.querySelector(".popup-overlay")
var popupbox=document.querySelector(".popup-box")

var addpopupbutton=document.getElementById("add-popup-button")
   

addpopupbutton.addEventListener("click",function(){
    popoverlay.style.display="block"
    popupbox.style.display="block"
})


// select cancel


var cancelbutton=document.getElementById("cancel-popup")

cancelbutton.addEventListener("click",function(event){

    event.preventDefault()
    
     popoverlay.style.display="none"
    popupbox.style.display="none"
})


//select add book,book title,book-author-input,book-description-input
 

var container=document.querySelector(".container")
var addbook=document.getElementById("add-book")
var booktitleinput=document.getElementById("book-title-input")
var bookauthorinput=document.getElementById("book-author-input")
var bookdescription=document.getElementById("book-description-input")



addbook.addEventListener("click",function(event)
{   event.preventDefault()
    var div=document.createElement("div")
    div.setAttribute("class","book-container")
    div.innerHTML=`
    <h2>${booktitleinput.value}</h2>
            <h4>${bookauthorinput.value}</h4>
            <p>${bookdescription.value}</p>
            <button onclick="deletebook(event)">Delete</button>`
    container.append(div)
    popoverlay.style.display="none"
    popupbox.style.display="none"
})

function deletebook(event){

    event.target.parentElement.remove()
}
