let shoppingCart = [];
let itemInput = document.getElementById("itemInput");
let addItemButton = document.getElementById("addItemButton");
let removeItemButton = document.getElementById("removeItemButton");
let cartList = document.getElementById("cart");
let inputSearch = document.getElementById("inputSearch")


addItemButton.addEventListener("click", function () {
    let item = itemInput.value;

    if (item === "") {
        alert("Please enter an item.");
        return;
    }
    else if (shoppingCart.includes(item)) {
        alert("Item Already present")
        return;
    }
    else {
        shoppingCart.push(item); // Add item to cart array
        renderCart();
        itemInput.value = ""; // Clear the input field

    }

});

removeItemButton.addEventListener("click", function () {
    shoppingCart.pop(); // Remove last item from cart array
    renderCart();
});

/*Write a function called filterItems that takes a search term as a parameter and returns 
all items in the shoppingList that contain that search term (case-insensitive).
*/

searchItemButton.addEventListener("click", function () {

    let item = inputSearch.value;

    console.log (item);

    if (item === "") {
        alert("Please search something");
        return;
    }

});

function renderCart() {
    cartList.innerHTML = ""; // Clear existing list
    for (let i = 0; i < shoppingCart.length; i++) {
        let listItem = document.createElement("li");
        listItem.innerText = shoppingCart[i];
        cartList.appendChild(listItem);
    }
}