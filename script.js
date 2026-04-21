let products = JSON.parse(localStorage.getItem("products")) || [];

let mode = "create";
let tempIndex;

// Display
function displayProducts(list = products) {
  let table = "";

  list.forEach((product, i) => {
    table += `
      <tr>
        <td>${i + 1}</td>
        <td>${product.title}</td>
        <td>${product.price}</td>
        <td>${product.category}</td>
        <td>${product.desc}</td>
        <td><button onclick="editProduct(${i})">Edit</button></td>
        <td><button onclick="deleteProduct(${i})">Delete</button></td>
      </tr>
    `;
  });

  document.getElementById("tbody").innerHTML = table;
}

// Add / Update
function addProduct() {
  let title = document.getElementById("title");
  let price = document.getElementById("price");
  let category = document.getElementById("category");
  let desc = document.getElementById("desc");

  if (title.value === "" || price.value === "") {
    alert("Please fill required fields");
    return;
  }

  let product = {
    title: title.value,
    price: price.value,
    category: category.value,
    desc: desc.value
  };

  if (mode === "create") {
    products.push(product);
  } else {
    products[tempIndex] = product;
    mode = "create";
    document.getElementById("submitBtn").innerText = "Add Product";
  }

  localStorage.setItem("products", JSON.stringify(products));

  clearInputs();
  displayProducts();
}

// Delete
function deleteProduct(index) {
  products.splice(index, 1);
  localStorage.setItem("products", JSON.stringify(products));
  displayProducts();
}

// Edit
function editProduct(index) {
  let product = products[index];

  document.getElementById("title").value = product.title;
  document.getElementById("price").value = product.price;
  document.getElementById("category").value = product.category;
  document.getElementById("desc").value = product.desc;

  mode = "update";
  tempIndex = index;

  document.getElementById("submitBtn").innerText = "Update Product";
}

// Search
function searchProduct(value) {
  let result = products.filter(p =>
    p.title.toLowerCase().includes(value.toLowerCase())
  );
  displayProducts(result);
}

// Clear
function clearInputs() {
  document.getElementById("title").value = "";
  document.getElementById("price").value = "";
  document.getElementById("category").value = "";
  document.getElementById("desc").value = "";
}

displayProducts();