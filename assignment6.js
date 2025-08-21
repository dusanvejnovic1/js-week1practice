/* ## 6. Basic Movie Ticket System

Sell tickets for a cinema.

- Maintain a list of movie names and available seats for each.
- Allow a user to pick a movie and reserve a seat (decrease the seat count).
- Show how many seats are left for the selected movie.
 */

let availableSeatsArray = [
    { name: 'The Mummy', seats: 3 },
    { name: 'Return of The Mummy', seats: 5 }
];

let availableMoviesArray = availableSeatsArray.map(nam => nam.name);


console.log(`Movies we have available: ${availableMoviesArray.join(' ,')}`);

function reserveSeat(name) {
    name = String((name || '')).toLowerCase()
    if (name === '') {
        console.log('Please enter a valid movie name')
    }

    else {
        let availableMoviesArrayTrimmed = availableMoviesArray.map(low => low.trim().toLowerCase())
        let i = availableMoviesArrayTrimmed.indexOf(name)

        if (i === -1) {
            console.log(`Movie not available.`); return

        }

        else {
            if (availableSeatsArray[i].seats > 0) {
                availableSeatsArray[i].seats = availableSeatsArray[i].seats - 1
                console.log(`Seats left for ${name}: ${availableSeatsArray[i].seats}`)
            }
            else
                console.log('No more seats available')
        }
    }
};


reserveSeat('The Mummy');
reserveSeat('The Mummy');
reserveSeat('The Mummy');
reserveSeat('The Mummy');
reserveSeat('The Mummy');
reserveSeat('The Mummy');
reserveSeat();


//this was a little bit challenging to implement all the name logic, but sattisfying