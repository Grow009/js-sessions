let formContainer = document.getElementById("signupForm");
let firstNameContainer = document.getElementById("firstName");
let lastNameContainer = document.getElementById("lastName");
let emailContainer = document.getElementById("email");
let phoneContainer = document.getElementById("phone");
let ob = {}
let deleteBtn = document.getElementById("deleteBtn")

let editBtn = document.getElementById("editBtn")

let data = localStorage.getItem("profile")
let simpleObj = JSON.parse(data)
firstNameContainer.setAttribute("value", simpleObj.firstName)
lastNameContainer.setAttribute("value", simpleObj.lastName)
emailContainer.setAttribute("value", simpleObj.email)
phoneContainer.setAttribute("value", simpleObj.phone)

deleteBtn.addEventListener("click", () => {
    localStorage.removeItem("profile");
    window.location.href = "http://127.0.0.1:5500/Signup.html"

})


firstNameContainer.addEventListener("change", (event) => {
    ob.firstName = event.target.value
    console.log(ob)
})
lastNameContainer.addEventListener("change", (event) => {
    ob.lastName = event.target.value
})
emailContainer.addEventListener("change", (event) => {
    ob.email = event.target.value
})
phoneContainer.addEventListener("change", (event) => {
    ob.phone = event.target.value
})

let currentCotent = editBtn.textContent;
editBtn.addEventListener("click", () => {

    if (currentCotent === "Edit") {
        console.log("data")
        editBtn.textContent = "save";

    }
    else {
        console.log("data else")
        editBtn.textContent = "Edit";
        localStorage.setItem("profile", JSON.stringify())
    }


})