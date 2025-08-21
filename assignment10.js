/* 
## 10. Async Weather Dashboard

Fetch and display weather data for multiple cities (using callbacks or simulated async).

- Store a list of city names.
- For each city, simulate fetching a random temperature after a short delay.
- Print all cities and their temperatures once all data is available.
- Print which city is the warmest.

---
 */

let cityTemperaturesArray = [];

function addCityName(name) {
    name = String(name || '').trim().toLowerCase();
    if (name === '' || name === undefined) {
        console.log('Please enter a valid city name.')
    }

    else {
        cityTemperaturesArray.push({ name: name })
    };
}

addCityName('Belgrade');
addCityName('Tokyo');
addCityName('Cairo');

function addCityTemperature(name) {
    name = String(name || '').trim().toLowerCase();
    let temperature = Number((Math.random()) * 35);
    let citiesArray = cityTemperaturesArray.map(nam => nam.name)
    let indexOfCity = citiesArray.indexOf(name);

    return new Promise((resolve, reject) => {
        if (indexOfCity === -1 && name != '') {
            reject('City not found, please enter a different city.')
        }

        else if (indexOfCity === -1 && name === '') {
            reject('Please enter a valid city')
        }

        else {

            setTimeout(() => {
                cityTemperaturesArray[indexOfCity].temperature = temperature

                resolve(`Temperature (${temperature}) for ${name} added successfully.`)
            }, 2500)
        }
    })
}




async function addCityTemperatures() {
    await addCityTemperature('Belgrade').catch(err => console.log(err));
    await addCityTemperature('Tokyo').catch(err => console.log(err));
    await addCityTemperature('Cairo').catch(err => console.log(err));
    await addCityTemperature('Ca').catch(err => console.log(err));
}

addCityTemperatures().then(() => {cityTemperaturesArray.forEach(val => {console.log(`Temperature in ${val.name} is ${val.temperature} C`)})});

addCityTemperatures().then(() => {
    let cityTemperaturesArraySortedByWarmest = cityTemperaturesArray.sort((a,b) => b.temperature -a.temperature)
    console.log(`The warmest city currently is: ${cityTemperaturesArraySortedByWarmest[0].name} with ${cityTemperaturesArraySortedByWarmest[0].temperature} C`)
});



