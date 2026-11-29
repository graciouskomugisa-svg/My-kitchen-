
const menuToggleBtn = document.getElementById("menuToggle");
const navLinksList = document.getElementById("navLinks");

if (menuToggleBtn && navLinksList) {
  menuToggleBtn.addEventListener("click", function () {
    navLinksList.classList.toggle("open");
  });
}


function recommendMeal() {
  let budgetInput = document.getElementById("userBudget").value;
  let cravingInput = document.getElementById("userCraving").value;
  let resultBox = document.getElementById("recommendationResult");

  let budget = Number(budgetInput);
  let dishName = "";
  let dishPrice = 0;
  let reason = "";

  
  if (!budget || budget < 2000) {
    resultBox.innerHTML = "<p class='text-gold'>Please enter a budget of at least <strong>UGX 2,000</strong> to see matching dishes.</p>";
    return;
  }

  if (cravingInput === "sweet") {
    if (budget >= 6500) {
      dishName = "Black Forest or Moist Sponge Cake Slice";
      dishPrice = 6500;
      reason = "Rich, freshly baked bakery slice layered with creamy frosting.";
    } else if (budget >= 4500) {
      dishName = "African Banana Pancakes (Kabalagala) + Tangawizi Tea";
      dishPrice = 4500;
      reason = "Sweet ripe banana discs paired with spiced Ugandan ginger tea.";
    } else {
      dishName = "Swahili Mandazi (3 Pcs)";
      dishPrice = 2500;
      reason = "Fluffy coconut-cardamom dough fried fresh every morning.";
    }
  } else if (cravingInput === "street") {
    if (budget >= 7000) {
      dishName = "Local Style Street Pizza (Kikomando Style)";
      dishPrice = 7000;
      reason = "Chopped layered chapati tossed with beef strips, beans, and melted cheese.";
    } else if (budget >= 5000) {
      dishName = "Ugandan Special Rolex";
      dishPrice = 5000;
      reason = "Two fresh eggs, cabbage, tomatoes, and sausage rolled in hot chapati.";
    } else {
      dishName = "Crispy Beef/Veg Samosa Pair";
      dishPrice = 3000;
      reason = "Golden crunchy pastry pockets packed with spiced filling.";
    }
  } else {
    
    if (budget >= 21000) {
      dishName = "Posho (Kawunga) & Chicken/Beef Luwombo Special";
      dishPrice = 21000;
      reason = "Royal banana-leaf steamed stew with traditional greens and kachumbari.";
    } else if (budget >= 16000) {
      dishName = "Matooke Combo with Beef Stew & Gnut Paste";
      dishPrice = 18000;
      reason = "Our #1 bestseller in Kampala & Nkozi — generous portions made fresh daily.";
    } else if (budget >= 9000) {
      dishName = "Matooke & Beef Katogo";
      dishPrice = 9000;
      reason = "Hearty morning or lunch green bananas simmered in rich peanut-tomato broth.";
    } else {
      dishName = "Fried Cassava & Two Eggs with Kachumbari";
      dishPrice = 7000;
      reason = "Filling, affordable student favorite served hot.";
    }
  }

  
  resultBox.innerHTML = `
    <span class="badge">Best Match Found</span>
    <h4>${dishName} — <span class="text-gold">UGX ${dishPrice.toLocaleString()}</span></h4>
    <p class="text-muted">${reason}</p>
    <a href="menu.html" class="btn btn-gold btn-sm">Order on Menu Page</a>
  `;
}


let cartItems = [];
let subtotalAmount = 0;

function addToCart(foodName, price) {
  
  cartItems.push({ name: foodName, price: price });
  subtotalAmount += price;

  updateOrderSummary();

  
  let orderModal = document.getElementById("orderModal");
  if (orderModal) {
    orderModal.classList.add("show");
  }
}

function updateOrderSummary() {
  let orderItemsBox = document.getElementById("orderItemsBox");
  let orderTotalBox = document.getElementById("orderTotalBox");
  let discountNotice = document.getElementById("discountNotice");
  let deliverySelect = document.getElementById("deliveryArea");

  if (!orderItemsBox || !orderTotalBox) return;

  
  let formattedList = "";
  for (let i = 0; i < cartItems.length; i++) {
    formattedList += (i + 1) + ". " + cartItems[i].name + " (UGX " + cartItems[i].price.toLocaleString() + ")\n";
  }
  orderItemsBox.value = formattedList;

  
  let deliveryFee = 0;
  let area = deliverySelect ? deliverySelect.value : "pickup";

  if (area === "nkozi") {
    deliveryFee = 2000;
  } else if (area === "kampala") {
    deliveryFee = 5000;
  } else {
    deliveryFee = 0;
  }

  
  let discount = 0;
  if (subtotalAmount >= 30000) {
    discount = Math.round(subtotalAmount * 0.10);
    discountNotice.innerText = "10% Group/Bulk Discount Applied: -UGX " + discount.toLocaleString();
  } else {
    let remaining = 30000 - subtotalAmount;
    discountNotice.innerText = "Add UGX " + remaining.toLocaleString() + " more to unlock a 10% discount!";
  }

  let finalTotal = subtotalAmount - discount + deliveryFee;
  orderTotalBox.value = "UGX " + finalTotal.toLocaleString() + " (incl. UGX " + deliveryFee.toLocaleString() + " delivery)";
}

function closeOrderModal() {
  let orderModal = document.getElementById("orderModal");
  if (orderModal) {
    orderModal.classList.remove("show");
  }
}

let menuOrderForm = document.getElementById("menuOrderForm");
if (menuOrderForm) {
  menuOrderForm.addEventListener("submit", function (event) {
    event.preventDefault();
    let payment = document.getElementById("paymentMethod").value;
    let statusBox = document.getElementById("orderConfirmStatus");

    statusBox.innerText = "Thank you! Your order (" + cartItems.length + " item(s)) via " + payment + " has been logged. We will call you shortly to confirm.";

    
    cartItems = [];
    subtotalAmount = 0;
    menuOrderForm.reset();
  });
}


function filterMenu(category, btnElement) {
  let sections = document.querySelectorAll(".menu-section");
  let filterButtons = document.querySelectorAll(".filter-btn");

  
  filterButtons.forEach(function (btn) {
    btn.classList.remove("active-filter");
  });
  if (btnElement) {
    btnElement.classList.add("active-filter");
  }

  
  sections.forEach(function (sec) {
    if (category === "all" || sec.id === category) {
      sec.style.display = "block";
    } else {
      sec.style.display = "none";
    }
  });
}

function openLightbox(imagePath, captionText) {
  let modal = document.getElementById("galleryModal");
  let imgEl = document.getElementById("lightboxImg");
  let capEl = document.getElementById("lightboxCaption");

  if (modal && imgEl && capEl) {
    imgEl.src = imagePath;
    capEl.innerText = captionText;
    modal.classList.add("show");
  }
}

function closeLightbox() {
  let modal = document.getElementById("galleryModal");
  if (modal) {
    modal.classList.remove("show");
  }
}


function calculateServiceQuote() {
  let serviceType = document.getElementById("serviceType").value;
  let quantityVal = Number(document.getElementById("quantitySize").value);
  let quoteDisplay = document.getElementById("instantQuoteDisplay");

  if (!quoteDisplay) return;

  if (!serviceType || !quantityVal || quantityVal <= 0) {
    quoteDisplay.innerText = "Select a service and enter cake weight (kg) or guest count to see an instant estimate.";
    return;
  }

  let estimatedCost = 0;
  let breakdown = "";

  if (serviceType === "cake") {
    
    estimatedCost = quantityVal * 65000;
    breakdown = quantityVal + " kg Custom Celebration Cake @ UGX 65,000/kg";
  } else if (serviceType === "catering") {
    if (quantityVal > 25) {
      quoteDisplay.innerText = "Note: Our intimate catering package covers up to 25 guests maximum.";
      return;
    }
    
    estimatedCost = quantityVal * 22000;
    breakdown = quantityVal + " Guests Intimate Catering @ UGX 22,000/guest";
  } else if (serviceType === "chef") {
    estimatedCost = 80000 + (quantityVal * 15000);
    breakdown = "Private Chef Service + Ingredients for " + quantityVal + " person(s)";
  } else if (serviceType === "class") {
    estimatedCost = quantityVal * 50000;
    breakdown = quantityVal + " Participant(s) Hands-On Bakery Workshop @ UGX 50,000 each";
  }

  quoteDisplay.innerHTML = "Estimated Quote: <strong class='text-gold'>UGX " + estimatedCost.toLocaleString() + "</strong> (" + breakdown + ")";
}
