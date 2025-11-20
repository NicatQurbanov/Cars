// DOM
const table = document.getElementById('table')

// Data
const brandArr = [];
const modelArr = [];
const yearArr = [];


// Regex
const yearPattern = /^\d+$/;
const brandPattern = /^[a-z]+$/i;
const modelPattern = /^\w+$/i;

// Prompts

function favBrandFunction() {
const favBrand = prompt('Write your favorite car brand')
if(brandPattern.test(favBrand)) {
 brandArr.push(favBrand)
 model()
} else {
 console.log('false')
 alert('Invalid data!')
 repeatFavBrand()
}
}

function repeatFavBrand() {
 favBrandFunction()
}

function model() {
 const model = prompt(`Car's model`)
 if(modelPattern.test(model)) {
 modelArr.push(model)
 year()
} else {
 console.log('false')
 alert('Invalid data!')
 repeatModel()
}
}

function repeatModel() {
 model()
}

function year() {
 const year = prompt(`A year of manufacture of a car`)
 if(yearPattern.test(year)) {
  yearArr.push(year)
  suggest()
} else {
 console.log('false')
 alert('Invalid data!')
 repeatYear()
}
}

function repeatYear() {
 year()
}

 favBrandFunction()

// Suggestion

function suggest() {
 const suggestText = 'Would you like to add a new car model?'
 if (confirm(suggestText)) {
  favBrandFunction()
 } else {
  for (let i = 0; i < brandArr.length; i++ ) {
    table.innerHTML += `
    <tr>
    <th scope="row">${i+1}</th>
    <td>${brandArr[i]}</td>
     <td>${modelArr[i]}</td>
     <td>${yearArr[i]}</td>
   </tr>`
  }
 }
}