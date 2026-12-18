// flag variable
// boolean
// array length
// loopus interruptus


var worldcups = ['australia', 'india', "west indies", "england", "pakistan", "sri lanka"]

var country_name = prompt("Enter country name")

var match = false

for (var i = 0; i < worldcups.length; i++) {
    if (country_name == worldcups[i]) {
        match = true
        document.write(country_name + " has won the worldcup")
        break
    }
}


if (match == false) {
    document.write(country_name + " don't have any worldcup")
}




// var cities = ['karachi', 'multan', 'lahore', 'rawalpindi', 'hyderabad']
// for (var i = 0; i < cities.length; i++) {
//     document.write(cities[i] + "<br>")
// }