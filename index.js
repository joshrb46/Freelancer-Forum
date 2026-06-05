/**
 * @typedef Freelancer
 * @property {string} name
 * @property {string} occupation
 * @property {number} rate
 */

// === Constants ===
const NAMES = ["Alice", "Bob", "Carol", "Dave", "Eve"];
const OCCUPATIONS = ["Writer", "Teacher", "Programmer", "Designer", "Engineer"];
const PRICE_RANGE = { min: 20, max: 200 };
const NUM_FREELANCERS = 100;

// State
const freelancers = Array.from({ length: NUM_FREELANCERS }, makeFreelancer);
const averageRate = getAverageRate();
//1. List of freelancers with names, occipations, rate
//as an array of Freelancer-shaped objects
function makeFreelancer() {
  const name = sample(NAMES);
  const occupation = sample(OCCUPATIONS);
  const rate =
    PRICE_RANGE.min +
    Math.floor(Math.random() * (PRICE_RANGE.max - PRICE_RANGE.min));
  return { name, occupation, rate };
  //rateRange set to PRICE_RANGE.max-PRICE_RANGE.min
  //randomRate set PRICE_RANGE.min + RANDOM_INTEGER between 0 and (rateRange - 1)
}
//2. Average rate of all freelancers as number
//set totalRate to 0
//For each freelancer in freelancers do
//totalRate = totalRate + freelancer.rate
//return totalRate / Length of freelancers
function getAverageRate() {
  const total = freelancers.reduce(
    (total, freelancer) => total + freelancer.rate,
    0,
  );
  return total / freelancers.length;
}
function sample(array) {
  return array[Math.floor(Math.random() * array.length)];
}

// Components

/*
AverageRate(rate)
-> <p>The average rate is ${rate} </p>
*/
function AverageRate() {
  const $p = document.createElement("p");
  $p.textContent = `The average rate is $${averageRate.toFixed(2)}.`;
  return $p;
  //Create a new HTML 'p' (paragraph) element
  //round the global averageRate variable 2 decimal places
  //set the text of content of paragraph to: "The average rate is $[rounded value]."
  //Return the paragraph element
}
/* "tr"= Table row "td"= Table data "tbody"=groups rows
    together in the body of the table
*/
/*
FreelancerRow(freelancer)
-> <tr>
    <td>{name}</td>
    <td>{occupation}</td>
    <td>{rate}</td>
   </tr>
    */
function FreelancerRow({ name, occupation, rate }) {
  const $tr = document.createElement("tr");
  $tr.innerHTML = `
    <td>${name}</td>
    <td>${occupation}</td>
    <td>${rate}</td>
    `;
  return $tr;
  //Set inner HTML of the row to contain three cells ('td'):
  //1. Freelancer's name, 2. Freelancer's occupation, 3. Freelancer's hourly rate
  //return the created row element
}

/*
FreelancerRows(freelancers)
-> <ul>
    {all the freelancers in state -> <Freelancer/>}
   </ul>
*/
//
function FreelancerRows() {
  const $tbody = document.createElement("tbody");
  const $freelancers = freelancers.map(FreelancerRow);
  $tbody.replaceChildren(...$freelancers);
  return $tbody;
  //create a new HTML 'tbody' (table body) element
  //For each freelancer in the freelancer list:
  //call FreelancerRow with the freelancer's data
  //save the resulting row element in the new list
  //replace all existing children of the 'tbody' element with the new
  //list of rows
  //return the 'tbody' element
}
// Render
/*
Mount the app in <div id="app"/>
<h1>Freelancer Forum</h>
<AverageRate />
<Freelancers />
*/
function render() {
  const $app = document.querySelector("#app");

  $app.innerHTML = `
    <h1>Freelancer Forum</h1>
    <AverageRate></AverageRate>
    <table>
        <thead>
          <tr>
           <th>Name</th>
           <th>Occupation</th>
           <th>Rate</th>
          </tr>
        </thead>
        <tbody id="FreelancerRows"></tbody>
    </table>
`;
  $app.querySelector("AverageRate").replaceWith(AverageRate());
  $app.querySelector("#FreelancerRows").replaceWith(FreelancerRows());
}

render();
//Set the inner HTML of the main app container:
//-A main heading: "Freelancer Forum"
//-A placeholder tag: <AverageRate>
//-A data table containing:
//--Table headers: "Name", "Occupation", and "Rate"
//--An empty table body placeholder with the ID "FreelancerRows"
//
