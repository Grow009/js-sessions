let formContainer = document.getElementById("signupForm");
let firstNameContainer = document.getElementById("firstName");
let lastNameContainer = document.getElementById("lastName");
let emailContainer = document.getElementById("email");
let phoneContainer = document.getElementById("phone");
let ob = {}
firstNameContainer.addEventListener("change", (event) => {
    ob.firstName = event.target.value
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

formContainer.addEventListener("submit", (event) => {
    event.preventDefault();
    console.log("done", ob);
    localStorage.setItem("profile", JSON.stringify(ob))
    alert("form submitted successfully")
    window.location.href="http://127.0.0.1:5500/Profile.html"
})

console.log(window.location.href)