/* ## 7. Dynamic Menu Builder

A restaurant wants to build its menu dynamically.

- Store menu items as objects with name, price, and category.
- Add five menu items.
- Print a menu sorted by category.
- Find and print the cheapest item in each category.
 */

let menuArray = [];
let categoryArray = menuArray.map(cat => cat.category);
let categoryArrayLowerCase = [];
let menuArrayCategoryLowerCase = menuArray.map(cat => ({ ...cat, category: String(cat.category).toLowerCase() }));




for (i = 0; i < categoryArray.length; i++) {
    categoryArrayLowerCase[i] = String(categoryArray[i].toLowerCase());
};

function addItemToMenu(name, price, category) {
    name = String(name || '')
    price = Number(price || undefined)
    category = String(category || '')
    if (name != '' && price && category != '') {
        menuArray.push({ name: name, price: price, category: category })
        console.log(`Menu item ${name} added, with the price ${price}$ in the ${category} category`)
    }
    else (console.log('Please enter a valid name, price and category.'))
};

addItemToMenu('Vinjak', 7, 'Drinks');
addItemToMenu('Cevapi', 9, 'Main Dishes');
addItemToMenu('Valjevsko Pivo', 7, 'Drinks');
addItemToMenu('Sarma', 8, 'Main Dishes');
addItemToMenu('Baklava', 7, 'Deserts');

//update these variables after adding all items
menuArrayCategoryLowerCase = menuArray.map(cat => ({ ...cat, category: String(cat.category).toLowerCase() }));
categoryArray = menuArray.map(cat => cat.category);
categoryArrayLowerCase = [];


function printMenu(category) {
    category = String(category || '')
    let categoryLowerCase = String(category.trim().toLowerCase() || '');
    let categoryIndex = categoryArrayLowerCase.indexOf(categoryLowerCase);

    if (category != '' && categoryIndex >= 0 && category) {
        console.log(`${category} we have are:`)
        let menuArrayCategoryLowerCaseFiltered = menuArrayCategoryLowerCase.filter(cat => cat.category == categoryLowerCase)
        for (i = 0; i < menuArrayCategoryLowerCaseFiltered.length; i++) {
            console.log(`${menuArrayCategoryLowerCaseFiltered[i].name}, ${menuArrayCategoryLowerCaseFiltered[i].price}$`)
        }
    }

    else if (category == '' || category == undefined) { console.log(`Please enter a valid category`) }

    else { console.log(`Sorry we dont have any ${category} available.`) }
};

printMenu('drinks');
printMenu('main dishes');
printMenu('Deserts');
printMenu('Side Dishes');
printMenu();

//i completelly forgot aboutt the cheapest item lol ill implement it now lol, also changed price to return a number instead of string to be more versatile

function cheapestItems(category) {
    category = String(category || '')
    let categoryLowerCase = String(category.trim().toLowerCase() || '');
    let menuArrayCategoryLowerCase = menuArray.map(cat => ({ ...cat, category: String(cat.category).toLowerCase() }));
    for (i = 0; i < categoryArray.length; i++) {
        categoryArrayLowerCase[i] = String(categoryArray[i].toLowerCase());
    };
    let categoryIndex = categoryArrayLowerCase.indexOf(categoryLowerCase);
    if (category != '' && categoryIndex >= 0 && category && category != undefined) {
            let menuArrayCategoryLowerCaseFiltered = menuArrayCategoryLowerCase.filter(cat => cat.category == categoryLowerCase);
            menuArrayCategoryLowerCaseFiltered.sort((a, b) => a.price - b.price)
            console.log(`Cheapest ${category} we have is ${menuArrayCategoryLowerCaseFiltered[0].name} for ${menuArrayCategoryLowerCaseFiltered[0].price}$`)
            for (i = 1 ; i < menuArrayCategoryLowerCaseFiltered.length ; i++){
                if(menuArrayCategoryLowerCaseFiltered[0].price === menuArrayCategoryLowerCaseFiltered[i].price){
                    console.log (`and ${menuArrayCategoryLowerCaseFiltered[i].name} for ${menuArrayCategoryLowerCaseFiltered[i].price}$`)
                }
            }
        }
    else if (category == '' || category == undefined){
        console.log ('Please enter a valid category and try again.')
    }
    
    else { console.log(`Sorry we dont have any ${category} available.`) };

};

cheapestItems('Drinks');
cheapestItems('Main Dishes');
cheapestItems('drinks');
cheapestItems();
cheapestItems(32);


