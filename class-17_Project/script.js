
let dropDown = true
let selectBox = document.getElementById("select-category");

let cardcontainerDiv = document.getElementById("card-container")
async function CallApi(url) {
    try {
        const res = await fetch(url);
        const data = await res.json()
        console.log(data)
        cardcontainerDiv.innerHTML = ""
        data.map((item) => {
            return cardcontainerDiv.innerHTML += `<div class="card">
                <img src=${item.image} alt="Product Image" class="card-img">

                <div class="card-content">
                     <h2 class="title">${item.title.substring(0, 11) + "..."}</h2>

                    <p class="description">
  
                      ${item.description.substring(0, 70) + "..."}
                     </p>

                    <div class="price">₹${item.price}</div>

                     <div class="rating">
                        ⭐⭐⭐⭐☆
                        <span>${item.rating.rate}</span>
                    </div>
                </div>
            </div>`
        })

        extractAllCategory(data)


    }

    catch (err) {
        console.log("Gor error while making an api calling", err)
    }
}
CallApi("https://fakestoreapi.com/products/")


function extractAllCategory(data) {
    try {


        if (dropDown) {
            // console.log("data come from ", data);
            let duplicateCategoryArray = data.map(item => item.category);
            console.log(duplicateCategoryArray)

            // console.log("category", duplicateCategoryArray);


            //H.W
            // let arr = [];
            // for (let i = 0; i < duplicateCategoryArray.length; i++) {

            // }



            let categoryDup = new Set(duplicateCategoryArray);
            console.log(categoryDup)


            let category = [...categoryDup];
            console.log(category)


            category.map((item, index) => {

                let option = document.createElement("option");
                option.textContent = item;
                option.setAttribute("id", `op-${index}`)
                selectBox.append(option)

            })
        }
        dropDown = false;
    }


    catch (err) {
        console.log("got error", err)
    }
}

selectBox.addEventListener("change", (event) => {
    let selectedCategory = event.target.value;

    let apiUrl = "https://fakestoreapi.com/products/category"

    if (selectedCategory === "jewelery") {
        CallApi(`${apiUrl}/jewelery`)
    }

    if (selectedCategory === "men's clothing") {
        CallApi(`${apiUrl}/men's clothing`)
    }
    if (selectedCategory === "electronics") {
        CallApi(`${apiUrl}/electronics`)
    }
    if (selectedCategory === "women's clothing") {
        CallApi(`${apiUrl}/women's clothing`)
    }

})


