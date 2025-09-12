const { addItem } = require('../cart.js');
const { removeItem } = require('../cart.js');
const { getTotalItems } = require('../cart.js');

// ■ Positive Tests: Valid inputs producing expected results.

// ■ Negative Tests: Invalid inputs handled gracefully.

// ■ Edge Cases: Unusual or extreme values.


describe("addItem", () => {
    test("should add a new item if not in cart", () => {
        let cart = [];
        addItem(cart, "apple", 3);
        expect(cart).toEqual([{ item: "apple", quantity: 3 }]);
    });

    test("should increase quantity if item already exists", () => {
        let cart = [{ item: "apple", quantity: 2 }];
        addItem(cart, "apple", 3);
        expect(cart).toEqual([{ item: "apple", quantity: 5 }]);
    });

    test("should allow adding multiple different items", () => {
        let cart = [];
        addItem(cart, "apple", 2);
        addItem(cart, "banana", 4);
        expect(cart).toEqual([
            { item: "apple", quantity: 2 },
            { item: "banana", quantity: 4 }
        ]);
    });
});

///////////////////////////////////////////////////////////////

describe("removeItem", () => {
    test("should remove an item from the cart if it exists", () => {
        let cart = [
            { item: "apple", quantity: 3 },
            { item: "banana", quantity: 2 }
        ];
        cart = removeItem(cart, "apple");
        expect(cart).toEqual([{ item: "banana", quantity: 2 }]);
    });

    test("should not change the cart if the item does not exist", () => {
        let cart = [{ item: "banana", quantity: 2 }];
        const newCart = removeItem(cart, "apple");
        expect(newCart).toEqual([{ item: "banana", quantity: 2 }]);
    });

    test("should remove only the specified item and keep others intact", () => {
        let cart = [
            { item: "apple", quantity: 3 },
            { item: "banana", quantity: 2 },
            { item: "orange", quantity: 5 }
        ];
        cart = removeItem(cart, "banana");
        expect(cart).toEqual([
            { item: "apple", quantity: 3 },
            { item: "orange", quantity: 5 }
        ]);
    });

    test("should return an empty array if removing the only item", () => {
        let cart = [{ item: "apple", quantity: 3 }];
        cart = removeItem(cart, "apple");
        expect(cart).toEqual([]);
    });
});

//////////////////////////////////////////////////

// function getTotalItems(cart) {
//     //make sure cart is an array first.
//     if (!Array.isArray(cart)){
//         throw new Error ("Cart must be an array!");
//     }
//     //Use .reduce to get a cumulative number.
//     return cart.reduce((sum,product) => sum + product.quantity, 0);
// }

describe("getTotalItems", () => {
    test("should calculate the total number of items correctly", () => {
        let cart = [
            { item: "apple", quantity: 3 },
            { item: "banana", quantity: 2 },
            { item: "orange", quantity: 5 }
        ];
        expect(getTotalItems(cart)).toBe(10);
    });

    test("should handle an empty cart", () => {
        let cart = [];
        expect(getTotalItems(cart)).toEqual(0);
    });

    test("should calculate with large quantities", () => {
        let cart = [
            { item: "apple", quantity: 400000 },
            { item: "bananas", quantity: 700000 }
            ];
        expect(getTotalItems(cart)).toBe(1100000);
    });

});