/* ## 2. Simple Contact Book

You need a basic way to store people’s contact information.

- Make an array to store contacts. Each contact should have a name and a phone number.
- Add two contacts to the array.
- Write logic to find and print the contact for a given name.

--- */

//also easy

let contactBook = []; // this adds an array to store the contacts
function addContact(name,phone){
    contactBook.push({name : name, phone : phone}) // i implemented a function this time to push an object with the keys name and phone and values of the name and phone, i implemented a function instead this time
}; 

addContact('Jovan', '060123123'); //  this executes our function to add a new contact with the given parameters
addContact('Jelena', '060321321');

function searchContact(name){
    let namesArray = contactBook.map((names) => names.name)
    let indexOfName = namesArray.indexOf(name);
    if (contactBook[indexOfName]) {
        console.log(`Contact: ${contactBook[indexOfName].name}, ${contactBook[indexOfName].phone}`)   //this function will map the names of the contacts in a new array, take a name, check if it exists in our book, if it exists it will write the contact, if it doesnt
    }                                                                                                 //exists it will print an according error, if no name or an invalid name is given it will pring an according error
        else if (!name){
            console.log('Please enter a valid name.')
        }
            else {
                console.log('Name not found in contact book, please try a different name.')
            }
      
};

searchContact('Jelena');
searchContact('Marko');
searchContact();

//console reads
// Contact: Jelena, 060321321
// Name not found in contact book, please try a different name.
// Please enter a valid name.
// Perfect, i could also implement code to check if name is a valid string but lets move to next assignment