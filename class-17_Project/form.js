
// Forms handling
//input felid ko le aao
let emailInput = document.getElementById("email")
let phoneInput = document.getElementById("phone")
let queryInput = document.getElementById("query")
let formBtnInput = document.getElementById("formDa")
console.log("ffsd", formBtnInput)

const ob = {}
emailInput.addEventListener("change", (event) => {
    ob.emailIn = event.target.value
})
phoneInput.addEventListener("change", (event) => {
    ob.phoneIn = event.target.value
})
queryInput.addEventListener("change", (event) => {
    ob.queryIn = event.target.value
})


formBtnInput.addEventListener("submit", (event) => {
    console.log("hey")
    // event.preventDefault()
    // console.log(emailIn,phoneIn,queryIn)
})

const formconatiner = document.getElementById("form-conatiner")
console.log("data", formconatiner)

formconatiner.addEventListener("submit", (event) => {

    event.preventDefault()
    console.log(ob)
    // localStorage.setItem("formaData", JSON.stringify(ob))
})