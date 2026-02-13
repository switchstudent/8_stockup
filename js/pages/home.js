import { apiGetItems } from "..//api/apiGetItems.js";

function ErrorBanner(error) {
  return `<hgroup>
    <h2>Error Loading Product</h2>
    <p>${error.message}</p>
    </hgroup>`;
}

const lowquantityThreshold = 5;
function lowquantityAnalysis(quantity) {
  if (quantity == 0) {
    return "out-of-stock";
  }
  if (quantity < lowquantityThreshold) {
    return "low-stock";
  }
}

function ItemRow(product) {
  return `  <tr>
            <td>${product.name}</td>
            <td>${product.category}</td>
            <td class="${lowquantityAnalysis(product.quantity)}">${
    product.quantity
  }${product.unit}</td>
            <td><a href ="details#${product.id}">View</a></td>
            </tr>`;
}
function ItemTable(items) {
  const itemRows = items.map(ItemRow);
  const itemRowHtml = itemRows.join("");
  return `<table>
    <thead>
      <tr>
       <th>Name</th>
       <th>Category</th>
       <th>Quantity</th>
        <th>Action</th>
      </tr>
     </thead>
     <tbody>
     ${itemRowHtml}
     </tbody>
  </table>`;
}
export default async function render() {
  const app = document.getElementById("app");
  app.innerHTML = `<section class ="grid">
  <div>
    <label for="filter-select">Filter by Quantity:</label>
    <select id="filter-select"> 
    <option value ="">All</option>
    <option value ="out">Out ofstock</option>
    <option value ="low">Low stock</option>
    </select>
  </div>
  <div>
    <label for="category-select">Filter by Category:</label>
    <select id="category-select"> 
    <option value ="">All</option>
    <option value ="Grains">Grains</option>
    <option value ="Beverages">Beverages</option>
    <option value ="Oils">Oils</option>
    <option value ="Snacks">Snacks</option>
    <option value ="Legumes">Legumes</option>
    </select>
  </div>
  <div>
    <label for="sortby-select">Sort By:</label>
    <select id="sortby-select"> 
    <option value ="">None</option>
    <option value ="name">Name</option>
    <option value ="quantity">Quantity</option>
    </select>
  </div>
  <div>
    <label for="sortDir-select">Direction:</label>
    <select id="sortDir-select"> 
    <option value ="asc">Ascending</option>
    <option value ="desc">Descending</option>
    </select>
  </div>
  </section>
  <section id="table-container">

    </section>`;

  const tableContainer = document.getElementById("table-container");
  const filterSelect = document.getElementById("filter-select");
  const filterByCategorySelect = document.getElementById("category-select");
  const sortBySelect = document.getElementById("sortby-select");
  const sortDirSelect = document.getElementById("sortDir-select");

  async function loadAndRender() {
    const filter = filterSelect.value;
    const filterByCategory = filterByCategorySelect.value;
    const sortBy = sortBySelect.value;
    const sortDir = sortDirSelect.value;
    console.log(filter, filterByCategory, sortBy, sortDir);

    const { error, data } = await apiGetItems({
      filter,
      filterByCategory,
      sortBy,
      sortDir,
    });

    if (error) {
      tableContainer.innerHTML = ErrorBanner(error);
      return;
    }
    tableContainer.innerHTML = ItemTable(data);
  }

  filterSelect.addEventListener("change", loadAndRender);
  filterByCategorySelect.addEventListener("change", loadAndRender);
  sortBySelect.addEventListener("change", loadAndRender);
  sortDirSelect.addEventListener("change", loadAndRender);

  await loadAndRender();
}
