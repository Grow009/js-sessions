console.log("hello------>")

let cardContainer = document.querySelector(".cardContainer")
console.log(cardContainer)

let homeLink = document.querySelector("#homeLink");
console.log(homeLink);

let cat01 = document.querySelector("#cat01");
console.log(cat01);

homeLink.addEventListener("click", getData)


async function getData() {
    let response = await fetch("https://fakestoreapi.com/products/");
    console.log(response)

    let data = await response.json();
    console.log(data)

    // makeAndShowCards(data);

    filterData(data);

}


function makeAndShowCards(data) {
    data.map((item) => {
        cardContainer.innerHTML += `
<div class="card">
    <div class="card-img">
        <img src=${item.image} alt="product">
    </div>

    <div class="card-body">
        <h3 class="card-title">${item.title.substring(0, 10)}</h3>

        <p class="card-desc">
            Ye ek sample product description hai. Yaha product ke baare me short info aayegi.
        </p>

        <div class="card-bottom">
            <span class="price">₹499</span>
            <span class="rating">⭐ 4.5</span>
        </div>
    </div>
</div>
`;
    })
}


function filterData(data) {
    let mensClothesArray = data.map((item) => {

        return item.category;


    })
    let arr = new Set(mensClothesArray);
    console.log(arr);



    console.log("jh", mensClothesArray)
}







