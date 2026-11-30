// PART A: warm-up page (practice.html). Write your five tasks below the helper.

const results = document.querySelector("#results");

// Helper (provided): writes one line into the page.
function show(text) {
  const li = document.createElement("li");
  li.textContent = text;
  results.appendChild(li);
}

// Task 1: Variables (name, city and a visit counter)
const myName = "Zimo Wang";
const myCity = "Mississauga";
let visits = 0;
visits = visits + 1;
show(`Hello, ${myName} from ${myCity}. Visits: ${visits}`);

// Task 2: Function and if (ticketLabel returns an age group)
function ticketLabel(age) {
  if (age < 12) {
    return "Child";
  } else if (age < 65) {
    return "Adult";
  }
  return "Senior";
}
show(`Age 8: ${ticketLabel(8)}`);
show(`Age 30: ${ticketLabel(30)}`);
show(`Age 70: ${ticketLabel(70)}`);

// Task 3: Array of places (count, last one, then every place)
const places = ["Toronto", "Mississauga", "Nanjing", "London", "Vancouver"];
show(`Number of places: ${places.length}`);
show(`Last place: ${places[places.length - 1]}`);
for (const place of places) {
  show(`Place: ${place}`);
}

// Task 4: Array of objects (show each title with its price)
const menu = [
  { title: "Latte", category: "Drinks", price: 4 },
  { title: "Berry Soda", category: "Drinks", price: 3 },
  { title: "Cookie", category: "Snacks", price: 2 },
  { title: "Wrap", category: "Meals", price: 9 }
];
for (const item of menu) {
  show(`${item.title}: $${item.price}`);
}

// Task 5: Function with a loop (totalPrice adds up every price)
function totalPrice(list) {
  let total = 0;
  for (const item of list) {
    total = total + item.price;
  }
  return total;
}
show(`Total of my four items: $${totalPrice(menu)}`);
