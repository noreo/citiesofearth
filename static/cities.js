import jcities from "/raw/cities_ll.json" assert {type: 'json'};
import jcountries from "/raw/countries.json" assert {type: 'json'};
import jcountries_fr from "/raw/countries-FR.json" assert {type: 'json'};
import capitals from "/raw/country-by-capital-city.json" assert {type: 'json'};
import citiesEN from "/raw/citiesEN.json" assert {type: 'json'};
// var capitals = require('/raw/country-by-capital-city.json');

var node = document.getElementById('cities');
var nodeCap = document.getElementById('capitals');
var nodecountriesFR = document.getElementById('countriesFR');

const radius = 0.5; //earth radius
const alt = 0; //altitude
let cities3d = [];

var capstring = '';
function getCapitals(capitals) {
  capitals.every(capital => {
    capstring += '<p>getCity(jcities, "' + capital.city + '", "' + capital.country + '", "", "", 0, 0);' + "</p>";
    return true;
  })
}

// getCapitals(capitals); //temp function to create city fonction



//



// console.log(jcities[0]);
getCity(jcities, "Paris", "FR", "Canberra", "Australia", 1.4, 6.1);
getCity(jcities, "Montréal", "CA", "Cincinnati", "Ohio, USA", 3.2, 5.7);
getCity(jcities, "Wellington", "", "Auckland", "New Zealand", 1.9, 4.3);
getCity(jcities, "Moscow", "", "Sofia", "Bulgaria", 3, 5.5);
getCity(jcities, "Mexico City", "", "Gaborone", "Botswana", 1.2, 4.2);
getCity(jcities, "Canberra", "", "Skopje", "Macedonia", 1.6, 4);
getCity(jcities, "Berlin", "", "Canberra", "Australia", 1.8, 6.1);
getCity(jcities, "Cincinnati", "US", "Nashville", "Tennessee, USA", 3.4, 5.5);
getCity(jcities, "Miami", "US", "Rio de Janeiro", "Brazil", 1.3, 0.9);
getCity(jcities, "Budapest", "HU", "Skopje", "Macedonia", 3, 7.8);
getCity(jcities, "Milan", "", "Dallas", "USA", 2.5, 7.2);
getCity(jcities, "Skopje", "", "Austin", "USA", 2.4, 6.9);
getCity(jcities, "Madrid", "ES", "Marrakesh", "Morocco", 2.1, 6.4);
// getCity(jcities, "Manchester", "GB", "Montevideo", "Uruguay", 2.1, 6.4);
getCity(jcities, "London", "GB", "Barcelona", "Spain", 2.1, 6.4);
getCity(jcities, "Toronto", "CA", "Washington, D.C.", "USA", 3, 5.9);
getCity(jcities, "Minneapolis", "US", "Kansas City", "USA", 3.5, 5.7);
getCity(jcities, "Barcelona", "ES", "Adelaide", "Australia", 2.5, 3.4);
getCity(jcities, "Marrakesh", "MA", "Bir Lehlou", "Sahara", 2.5, 3.4);
getCity(jcities, "Djibouti", "", "Al Hudaydah", "Yemen", 2.5, 5.3);
getCity(jcities, "Nairobi", "", "Maputo", "Mozambique", 2.3, 4.4);
getCity(jcities, "Cape Town", "", "Perth", "South Africa", 1.1, 2.3);
getCity(jcities, "Nagpur", "", "Kanpur", "India", 1.8, 4.9);
getCity(jcities, "Xi’an", "", "Maseru", "Lesotho", 1.8, 4.9);
getCity(jcities, "Wellington", "", "Auckland", "New Zealand", 1.9, 4.3);
getCity(jcities, "Belém", "BR", "Jakarta", "Indonesia", 2.2, 4.3);
getCity(jcities, "Cali", "CO", "Bangui", "Central African Republic", 2.2, 4.3);
getCity(jcities, "Cuiabá", "BR", "Merida", "Mexico", 3, 4.5);
getCity(jcities, "Marseille", "FR", "Algiers", "Algeria", 1.3, 5.3);
getCity(jcities, "Austin", "US", "Peshawar", "Pakistan", 2.6, 3.9);
// getCity(jcities, "Portland", "US", "San Antonio", "USA", 2.3, 6.3);
getCity(jcities, "Seattle", "US", "San Francisco", "USA", 2.6, 6.1);
getCity(jcities, "Port-au-Prince", "HT", "Ilorin", "Nigeria", 1.8, 2.4);
// getCity(jcities, "St. Louis", "US", "Dallas", "USA", 3.6, 5.5);
getCity(jcities, "Buenos Aires", "", "Sydney", "Autralia", 1.1, 2.4);
getCity(jcities, "Calgary", "CA", "Lanzhou", "", 2.1, 3.8);
getCity(jcities, "Tokyo", "JA", "Changsha", "China", 1.1, 2.4);
getCity(jcities, "Semarang", "", "Sao Luis", "Brazil", 1, 3.9);
getCity(jcities, "Bangui", "CF", "Teresina", "Brazil", 2.3, 3.9);
getCity(jcities, "Abidjan", "", "Manila", "Brazil", 2.3, 3.9);
getCity(jcities, "Shanghai", "", "Osaka", "", 2, 2.5);
getCity(jcities, "Reykjavík", "", "Belfast", "Northern Ireland", 2.2, 2.3);
getCity(jcities, "Lanzhou", "", "Taiyuan", "", 2.9, 3.9);


//capital cities
getCity(jcities, "Tirana", "Albania", "San Antonio", "", 3.5, 3.3);
getCity(jcities, "Saint John's", "Antigua and Barbuda", "Port-of-Spain", "", 1.3, 1.1);
getCity(jcities, "Yerevan", "Armenia", "Tashkent", "", 3.4, 7.6);
getCity(jcities, "Oranjestad", "Aruba", "Mogadishu", "", 1.1, 1.2);
getCity(jcities, "Vienna", "Austria", "Skopje", "", 2.3, 7.6);
getCity(jcities, "Baku", "Azerbaijan", "Athens", "", 3.4, 5.1);
getCity(jcities, "Dhaka", "Bangladesh", "Khulna", "", 1.9, 2.2);
getCity(jcities, "Minsk", "Belarus", "Sofia", "", 2.8, 5.7);
getCity(jcities, "Brussels", "Belgium", "Canberra", "", 1.8, 5.2);
getCity(jcities, "Belmopan", "Belize", "Santo Domingo", "", 0.6, 1.3);
getCity(jcities, "Porto-Novo", "Benin", "Phnom Penh", "", 2, 3.2);
// getCity(jcities, "Hamilton", "Bermuda", "Nukualofa", "", 1.2, 2.2);
getCity(jcities, "La Paz", "Bolivia", "Johannesburg", "", 1.9, 3.2);
getCity(jcities, "Sarajevo", "Bosnia and Herzegovina", "Dallas", "", 2.7, 6.8);
getCity(jcities, "Gaborone", "Botswana", "Leon", "", 1.6, -0.3);
getCity(jcities, "Bandar Seri Begawan", "Brunei", "Melekeok", "", 1.8, 1.3);
getCity(jcities, "Ouagadougou", "Burkina Faso", "Bamako", "", 1.8, 3.1);
getCity(jcities, "Bujumbura", "Burundi", "Port-au-Prince", "", 2.1, 3.5);
getCity(jcities, "Phnom Penh", "Cambodia", "Bangkok", "", 1.3, 2.2);
getCity(jcities, "Ottawa", "Canada", "Pittsburgh", "", 3.1, 5.7);
// getCity(jcities, "Praia", "Cape Verde", "Dakar", "", 1.5, 1.4);
getCity(jcities, "George Town", "Cayman Islands", "Porto-Novo", "", 1.2, 1.7);
getCity(jcities, "Santiago", "Chile", "Nicosia", "", 1.1, 2.7);
getCity(jcities, "Beijing", "China", "Tianjin", "", 2.1, 1.9);
getCity(jcities, "Brazzaville", "Congo", "Kinshasa", "", 2.4, 3.6);
getCity(jcities, "Djibouti", "Djibouti", "Al Hudaydah", "", 2.5, 5.3);
getCity(jcities, "Quito", "Ecuador", "Durban", "", 2.3, 3.7);
getCity(jcities, "San Salvador", "El Salvador", "Kaduna", "", 2.1, 4.9);
getCity(jcities, "Asmara", "Eritrea", "", "", 0, 0);
getCity(jcities, "Tallinn", "Estonia", "Bratislava", "", 2.5, 5.1);
getCity(jcities, "Addis Abeba", "Ethiopia", "Maputo", "", 1.8, 3.3);
getCity(jcities, "Suva", "Fiji Islands", "Pago Pago", "", 1, 1.8);
getCity(jcities, "Helsinki", "Finland", "Vienna", "", 2.8, 5.2);
getCity(jcities, "Libreville", "Gabon", "Rangoon", "", 1.7, 2.2);
getCity(jcities, "Tbilisi", "Georgia", "Bishkek", "", 2.9, 7.1);
getCity(jcities, "Berlin", "Germany", "Canberra", "", 1.8, 6.1);
getCity(jcities, "Athens", "Greece", "Fez", "", 2.5, 5.7);
getCity(jcities, "Basse-terre", "Guadeloupe", "Saint John's", "", 1.5, 1.3);
getCity(jcities, "Conakry", "Guinea", "Monrovia", "", 2, 3);
getCity(jcities, "Georgetown", "Guyana", "Paramaribo", "", 1.8, 2.4);
getCity(jcities, "New Delhi", "India", "Kanpur", "", 2.3, 3.5);
getCity(jcities, "Tehran", "", "San Bernardino", "USA", 2, 6.2);
getCity(jcities, "Baghdad", "Iraq", "Ahvaz", "", 2.1, 4.4);
getCity(jcities, "Dublin", "Ireland", "Leeds", "", 1.3, 3.3);
getCity(jcities, "Jerusalem", "Israel", "Los Angeles", "", 3.2, 6.3);
getCity(jcities, "Rome", "Italy", "Adana", "", 2.5, 5.5);
getCity(jcities, "Yamoussoukro", "Ivory Coast", "Ilorin", "", 1.1, 3.2);
getCity(jcities, "Kingston", "Jamaica", "Barranquilla", "", 0.8, 1.1);
getCity(jcities, "Tokyo", "Japan", "Changsha", "", 2, 1.9);
getCity(jcities, "Nairobi", "Kenya", "Maputo", "", 2.3, 4.4);
getCity(jcities, "Beirut", "Lebanon", "Valencia", "", 2.8, 3.7);
getCity(jcities, "Antananarivo", "Madagascar", "Belo Horizonte", "", 1.5, 1.5);
getCity(jcities, "Kuala Lumpur", "Malaysia", "Palembang", "", 2.3, 2.8);
getCity(jcities, "Kathmandu", "Nepal", "Shenzhen", "", 1.7, -0.2);
getCity(jcities, "Amsterdam", "Netherlands", "Paris", "", 1.3, 3.4);
getCity(jcities, "Niamey", "Niger", "Ndjamena", "", 2.1, 3.9);
getCity(jcities, "Oslo", "Norway", "Bratislava", "", 2.2, 5.6);
getCity(jcities, "Islamabad", "Pakistan", "Rawalpindi", "", 2.4, 2.9);
getCity(jcities, "Gaza", "Palestine", "Alexandria", "", 2.1, 1.8);
getCity(jcities, "Manila", "Philippines", "Rangoon", "", 1.5, 3.9);
getCity(jcities, "Lisbon", "Portugal", "Perth", "", 1.6, 3.3);
getCity(jcities, "Doha", "Qatar", "Makkah", "", 2.3, 3.4);
getCity(jcities, "Kigali", "Rwanda", "Bujumbura", "", 2.5, 4.2);
getCity(jcities, "Riyadh", "Saudi Arabia", "Medina", "", 1.8, 4.6);
getCity(jcities, "San Francisco", "US", "Lisbon", "", 1.4, 0.9);
getCity(jcities, "Los Angeles", "US", "Hargeysa", "", 1.4, 0.5);
getCity(jcities, "Tripoli", "LY", "Taizz", "Yemen", 1.9, 3.1);



function getCity(j, name, country, like, countryLike, tempAnnual, tempMonth) {
  // const objCityes = JSON.parse(j);



  let countryName = '';
  let countryCode = '';
  let isCode = (country.length < 3);
  if (countryLike == '') {
    countryLike = getCountryNameFromCity(j, like);//get country for city like
  }
  if (isCode) {
    countryName = (country == '') ? '' : getCountryName(country);
    countryCode = country;
  } else {
    countryName = country;
    countryCode = getCountryCode(country);
  }
  j.every(city => {
    let IsCountry = (country == '') ? true : (countryCode == city.country)

    if (city.name == name && IsCountry) {
      var coord = llarToWorld(parseFloat(city.lat), parseFloat(city.lng), alt, radius);
      countryName = (countryName == '') ? getCountryName(city.country) : countryName;
      cities3d.push({ name: city.name, country: countryName, x: coord[0], y: coord[1], z: coord[2], like: like, countryLike: countryLike, tempAnnual: tempAnnual, tempMonth: tempMonth })
      return false;
    }
    return true;
  });
}


function getCountryName(code) {
  for (const country of jcountries) {
    if (country.code == code) {
      return country.name;
    }
  }
  return ""
}

function getCountryCode(name) {
  for (const country of jcountries) {
    if (country.name == name) {
      return country.code;
    }
  }
  return ""
}

function getCountryNameFromCity(j, cityname) {
  for (const city of j) {
    if (city.name == cityname) {
      return getCountryName(city.country);
    }
  };
}

var coord = llarToWorld(-41.286461, 174.776230, 0, 0.5);



// let obj = {
//   city: [
//     { name: "Paris", x: "0.3286956532468642", y: "0.37653269075871637", z: "-0.013501863820157785" }
//   ]
// };
let obj = {
  city: [
    { name: "Paris", x: coord[0], y: coord[1], z: coord[2] }
  ]
};

//FR
// let countriesToFr = []
// jcountries.every(countryEn => {
//   countriesToFr.push({ en: countryEn.name, fr: getCountryNameFr(countryEn.code) })
//   return true
// });

let citiesFR = []
citiesEN.every(city => {
  //cities3d.push({ name: city.name, country: countryName, x: coord[0], y: coord[1], z: coord[2], like: like, countryLike: countryLike, tempAnnual: tempAnnual, tempMonth: tempMonth })
  citiesFR.push({ name: city.name, country: getCountryNameFr(getCountryCode(city.country)), x: city.x, y: city.y, z: city.z, like: city.like, countryLike: getCountryNameFr(getCountryCode(city.countryLike)), tempAnnual: city.tempAnnual, tempMonth: city.tempMonth })
  return true
});



function getCountryNameFr(code) {
  for (const country of jcountries_fr) {
    if (country.code == code) {
      return country.name;
    }
  }
  return ""
}



// node.innerHTML = '<p>' + JSON.stringify(cities3d) + '</p>';
// nodeCap.innerHTML = '<p>' + capstring + '</p>';
nodecountriesFR.innerHTML = '<p>' + JSON.stringify(citiesFR) + '</p>';

//alt: altitude
//rad: Radius of the Earth (in meters)

function llarToWorld(lat, lon, alt, radius) {
  var phi = (90 - lat) * (Math.PI / 180),
    theta = (lon + 180) * (Math.PI / 180),
    x = -((radius) * Math.sin(phi) * Math.cos(theta)),
    z = ((radius) * Math.sin(phi) * Math.sin(theta)),
    y = ((radius) * Math.cos(phi));

  // return x + ", " + y + ", " + z;
  return [x, y, z];
}