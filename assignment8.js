/* ---
## 8. Event Registration Form

Simulate registering users for an event.

- Store registrants with name, email, and ticket type.
- Add three registrants.
- Update one registrant’s ticket type.
- Print all registrants who have a VIP ticket.

--- */

let registeredUsersArray = [];

function addRegistration(name, email, vipticket) {
    name = String(name || '').trim();
    email = String(email || '').trim();
    ticket = Boolean(vipticket || undefined);

    if (name != '' && email != '' && vipticket != undefined) {
        registeredUsersArray.push({ name: name, email: email, vipticket: vipticket })
        console.log(`Visitor ${name}, email ${email} added. VIP STATUS : ${vipticket}`)
    }
    else {
        console.log('Please enter a valid name, email and if the ticket vip status is true or false.')
    }
};

// only add new users in this section
addRegistration('Jovan Jovanovic', 'j.jovanovic@gmail.com', true);
addRegistration('Jovana Jovanovic', 'jOVana.jovanovic@gmail.com', true);
addRegistration('Milan Milic', 'm.milic@YAHOO.com', false);
addRegistration('Milan Milic', 'm.milic@GMAIL.com');

//call array and switch to lowercase this only after adding all users
let registeredUsersArrayLowercase = registeredUsersArray.map((nam) => ({ ...nam, name: String(nam.name).toLowerCase() }));
registeredUsersArrayLowercase.map((mail) => ({ ...mail, email: String(mail.email).toLowerCase() }));

function changeVIPStatus(name) {
    name = String(name || '')
    let nameLowerCase = String(name).toLowerCase();
    let registeredNamesArrayLowercase = registeredUsersArrayLowercase.map(nam => nam.name)
    let indexOfName = registeredNamesArrayLowercase.indexOf(nameLowerCase);

    if (indexOfName === -1) {
        console.log(`${name} not found, please try a different name.`)
    }

    else if (nameLowerCase === '' || nameLowerCase === undefined) {
        console.log('Please enter a valid user')
    }

    else {
        if (registeredUsersArray[indexOfName].vipticket === true) {
            registeredUsersArray[indexOfName].vipticket = false
            console.log(`${name}'s vip status changed to false`)
        }

        else {
            registeredUsersArray[indexOfName].vipticket = true
            console.log(`${name}'s vip status changed to true`)
        }
    }
};

changeVIPStatus('Jovan Jovanovic');
changeVIPStatus('Jovan Jovanovic');
changeVIPStatus('Jovan Jovanovc');

function printVipUsers(){
    let vipUsersArray = registeredUsersArray.filter(stat => stat.vipticket === true);
    vipUsersArray = vipUsersArray.map(nam => nam.name)
    console.log(`VIP Users are: ${vipUsersArray.join(' ,')}`);
};

printVipUsers();

