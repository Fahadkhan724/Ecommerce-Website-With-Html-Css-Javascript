const savedData = JSON.parse(localStorage.getItem("product")) || [];
console.log(savedData);

function Count() {
  let items = document.getElementById("items");

  items.textContent = savedData.length;

  if (savedData.length === 0) {
    items.innerHTML = "Cart is empty";
  }
}

function loadStorage() {
  localStorage.setItem("product", JSON.stringify(savedData));
}

//     function deleteItem(item) {
//       div.querySelector('.delete').addEventListener('click', () => {
//  savedData.filter((pro) => {
//         return pro.id !== item.id
//       })
//       })
//       renderCart()
//       loadStorage()
//       Count()
//     }

function renderCart() {
  const container = document.getElementById("container");
  container.innerHTML = "";

  savedData.forEach((item, index) => {
    const div = document.createElement("div");
    div.classList.add("div");

    div.innerHTML = `
      <img src="${item.image}" alt="">
      <h2>${item.name}</h2>
      <p>${item.category}</p>
      <h3>${item.price} PKR</h3>
      <div class="btn-div">
        <button class="decrease">−</button>
        Quantity: <span>${item.quantity}</span>
        <button class="increase">+</button>
        <button class="delete">Delete</button>
      </div>
      <p>Item Total: ${(item.price * item.quantity).toFixed(2)} PKR</p>
    `;

    // Increase button
    function increaseQuantity() {
      div.querySelector(".increase").addEventListener("click", () => {
        item.quantity += 1;
        loadStorage();
        renderCart();
      });
    }
    increaseQuantity();

    // Decrease button
    function decreaseQuantity() {
      div.querySelector(".decrease").addEventListener("click", () => {
        if (item.quantity > 1) {
          item.quantity -= 1;
          loadStorage();
          renderCart();
        }
      });
    }
    decreaseQuantity();

    div.querySelector(".delete").addEventListener("click", () => {
      savedData.splice(index, 1);
      loadStorage();
      Count();
      renderCart();
    });

    container.appendChild(div);
  });

  function price() {
    let h1 = document.getElementById("priceFinal");
    let fullPrice = savedData.reduce((acc, curr) => {
      return acc + (curr.price * curr.quantity);
    }, 0);
    h1.innerHTML = fullPrice ? `shopping PKR ${fullPrice}` : "no shopping yet";
    Count();
  }
  price();

  Count();
}

renderCart();
