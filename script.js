const data = [
  // MEN — Modern Essentials & Streetwear
  { id: 1, image: "https://images.pexels.com/photos/1043474/pexels-photo-1043474.jpeg", name: "Classic Trench Coat", price: 350, category: "Men" },
  { id: 2, image: "https://images.pexels.com/photos/1018911/pexels-photo-1018911.jpeg", name: "Modern Knit Sweater", price: 190, category: "Men" },
  { id: 3, image: "https://images.pexels.com/photos/842811/pexels-photo-842811.jpeg", name: "Oversized Street Hoodie", price: 210, category: "Men" },
  { id: 4, image: "https://images.pexels.com/photos/1183266/pexels-photo-1183266.jpeg", name: "Graphic Urban Tee", price: 95, category: "Men" },
  { id: 5, image: "https://images.pexels.com/photos/1183266/pexels-photo-1183266.jpeg", name: "Distressed Denim Jacket", price: 275, category: "Men" },
  { id: 6, image: "https://images.pexels.com/photos/374822/pexels-photo-374822.jpeg", name: "Formal Tailored Suit", price: 550, category: "Men" },

  // WOMEN — Chic & Contemporary Fashion
  { id: 7, image: "https://images.pexels.com/photos/157675/fashion-men-s-individuality-black-and-white-157675.jpeg", name: "Vintage Leather Blazer", price: 310, category: "Woman" },
  { id: 8, image: "https://images.pexels.com/photos/1036622/pexels-photo-1036622.jpeg", name: "Satin Slip Dress", price: 240, category: "Woman" },
  { id: 9, image: "https://images.pexels.com/photos/1055691/pexels-photo-1055691.jpeg", name: "Boho Chic Blouse", price: 155, category: "Woman" },
  { id: 10, image:  "https://images.pexels.com/photos/1055691/pexels-photo-1055691.jpeg", name: "Pastel Spring Coat", price: 380, category: "Woman" },
  { id: 11, image: "https://images.pexels.com/photos/1036622/pexels-photo-1036622.jpeg", name: "High-Waist Trouser", price: 175, category: "Woman" },
  { id: 12, image:  "https://images.pexels.com/photos/1055691/pexels-photo-1055691.jpeg", name: "Gold Sequin Party Dress", price: 420, category: "Woman" },
];
let savedData = JSON.parse(localStorage.getItem("product")) || [];
let carticon = document.getElementById("carticon");
  let container = document.getElementById("container");

let lowPrice = document.getElementById('low')
lowPrice.addEventListener('change',function() {
  if(lowPrice.value === 'low') {
    data.sort((a,b) => a.price - b.price)
  } else {
    data.sort((a,b) => b.price - a.price)
  }
  container.innerHTML = ""
  renderProduct(data)
})

let man = document.getElementById('man')
let woman = document.getElementById('woman')
let all = document.getElementById('all')

man.addEventListener('click',function() {
  
let filterMen = data.filter((item) => {
    return item.category === 'Men'
})
container.innerHTML= ""
renderProduct(filterMen)
})

woman.addEventListener('click',function() {
  
let filterWoman = data.filter((item) => {
    return item.category === 'Woman'
})
container.innerHTML= ""
renderProduct(filterWoman)
})


all.addEventListener('click',function() {
  container.innerHTML = ""
renderProduct(data)
})

function renderProduct(datas) {
  let container = document.getElementById("container");
  datas.forEach((item) => {
   let div = document.createElement("div");
div.classList.add("card");
div.innerHTML = `
<article class="">
  <div class="card-image">
    <img src="${item.image}" alt="${item.name}" />

    <div class="badges">
      <span class="badge badge-new">${item.category}</span>
    </div>

    <div class="wish-btn"><i class="fa-regular fa-heart"></i></div>
  </div>

  <div class="card-body">
    <p class="card-category">${item.category}</p>

    <h3 class="card-title">${item.name}</h3>

    <p class="card-desc">Premium quality fabric with modern tailoring and everyday comfort.</p>

    <div class="rating-row">
      <div class="stars">
        <span class="star filled">★</span>
        <span class="star filled">★</span>
        <span class="star filled">★</span>
        <span class="star filled">★</span>
        <span class="star">★</span>
      </div>
      <span class="rating-number">4.2</span>
      <span class="rating-count">(87)</span>
    </div>

    <div class="card-divider"></div>

    <div class="card-footer">
      <div class="price-block">
        <span class="price-current">$${item.price}</span>
      </div>
      <button class="btn-cart add-btn">Add to Cart</button>
    </div>
  </div>
</article>
`;
    container.appendChild(div);
    div
      .querySelector(".add-btn")
      .addEventListener("click", () => addtoCart(item));
  });
}
renderProduct(data);



function updateCount() {
  let totalCount = savedData.reduce(
    (acc, item) => acc + (item.quantity || 1),
    0,
  );
  carticon.textContent = `(${totalCount})`;
}
updateCount();

function addtoCart(product) {
  let exist = savedData.find((item) => {
    return item.id === product.id;
  });

  let cartItem = {
    id: product.id,
    name: product.name,
    price: product.price,
    description: product.description,
    image: product.image,
    category: product.category,
    quantity: 1,
  };

  if (exist) {
    exist.quantity += 1;
  } else {
    savedData.push(cartItem);
  }
  localStorage.setItem("product", JSON.stringify(savedData));
  updateCount();
  // alert("product added")
}

console.log(savedData);
