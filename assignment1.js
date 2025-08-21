/* ## 1. Shopping List Manager

You want to keep track of groceries to buy.

- Create a variable to hold a list of shopping items.
- Add three items to your list.
- Remove one item from the list.
- Print the current shopping list in a readable format.
 */

//this one is easy

let shoppingList = []; //empty array to hold the shoping items
shoppingList.push('Pepsi 2l')
shoppingList.push('Chips 200g')
shoppingList.push('Baking Paper 30pc')  //this will add 3 items to our list, assignment didnt specify adding with a function so we do it manually

shoppingList.pop() // this will remove the last item on our list

console.log(`Our shoping list contains:${shoppingList.join(', ')}`) // this will pring our shopping list joining the elements by ", " for better readability 

// console reads Our shoping list contains:Pepsi 2l, Chips 200g  PERFECT