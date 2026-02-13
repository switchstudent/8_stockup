import { apiAddItem } from "../api/apiAddItem.js";
function AddForm() {
  return ` <h2>Add New Pantry Item</h2> 
    <hr />
    <form id="add-item-form">
    <label for="name">Item Name</label>
   <input type="text" id="item-name" placeholder="Enter item name"/>

   <label for="category">Category</label>
   <select id="item-category">
   <option value="" disabled selected>Select Category</option>
   <option value="Grains">Grains</option>
   <option value="Beverages">Beverages</option>
   <option value="Oils">Oils</option>
   <option value="Snacks">Snacks</option>
   <option value="Legumes">Legumes</option>
   </select>

   <label for="quantity">Quantity</label>
   <input type="number" id="stock-quantity"/>

   <label for="unit">Unit</label>
   <select id="units">
   <option value="" disabled selected>Select unit</option>
   <option value="liter">liter</option>
   <option value="packs">packs</option>
   <option value="kg">kg</option>
   </select>

   <label for="expiration">Expiration</label>
   <input type="date" id="exp-date"/>
   
    
   <button type="submit">Add Item</button>
   </form>
   <div id="result"></div>`;
}
async function handleSubmit(event) {
  event.preventDefault();
  const payload = {
    name: document.getElementById("item-name").value,
    category: document.getElementById("item-category").value,
    quantity: Number(document.getElementById("stock-quantity").value),
    unit: document.getElementById("units").value,
    expiration: document.getElementById("exp-date").value,
    action: "View",
  };
  const result = document.getElementById("result");
  const form = document.getElementById("add-item-form");
  const { error, data } = await apiAddItem(payload);

  if (!error) {
    result.innerText = "✅item added Successfully.";
    result.style.color = "green";
    form.reset();
  } else {
    result.innerText = " Error adding item data.";
    result.style.color = "red";
  }
}

export default function render() {
  document.getElementById("app").innerHTML = AddForm();
  const form = document.getElementById("add-item-form");

  form.addEventListener("submit", handleSubmit);
}
