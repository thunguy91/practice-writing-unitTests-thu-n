function addItem(cart, item, quantity) {
    //Check to see if the item is already in cart.
    const existingItem = cart.find(product => product.item === item);
    //If it is, update quantity.
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        //If it is not in cart, push(add) to cart. Keep item & quantity data together by {}.
        cart.push({ item, quantity });
    }
    return cart;
}


function removeItem(cart, item) {
    //Loop through the cart. 
    //If "product" matches "item", it returns true, item stays in cart.
    //If "product" DOES NOT match "item", it returns false and gets filtered/removed.
    return cart.filter(product => product.item !== item);
}

function getTotalItems(cart) {
    //make sure cart is an array first.
    if (!Array.isArray(cart)){
        throw new Error ("Cart must be an array!");
    }
    //Use .reduce to get a cumulative number.
    return cart.reduce((sum,product) => sum + product.quantity, 0);
}

module.exports = { addItem, removeItem, getTotalItems };