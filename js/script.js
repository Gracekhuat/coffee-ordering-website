const menuItems = [
  {
    name: "Espresso",
    category: "coffee",
    price: 4.00,
    image: "image/espresso.jpg",
    description: "A strong and rich coffee shot with smooth crema, perfect for a quick caffeine boost."
  },
  {
    name: "Cappuccino",
    category: "coffee",
    price: 5.50,
    image: "image/cappucino.jpg",
    description: "Classic espresso with steamed milk, soft foam and a light cocoa finish."
  },
  {
    name: "Latte",
    category: "coffee",
    price: 5.80,
    image: "image/latte.jpg",
    description: "Smooth espresso with silky steamed milk for a creamy and balanced taste."
  },
  {
    name: "Flat White",
    category: "coffee",
    price: 5.80,
    image: "image/Flat white.jpg",
    description: "A Sydney café favourite with strong espresso and velvety microfoam."
  },
  {
    name: "Cold Brew",
    category: "cold",
    price: 6.00,
    image: "image/cold brew.jpg",
    description: "Slow-brewed coffee served chilled with a clean and refreshing taste."
  },
  {
    name: "Matcha Latte",
    category: "matcha",
    price: 6.50,
    image: "image/matcha latte.jpg",
    description: "Premium matcha blended with milk for a smooth, earthy and lightly sweet drink."
  },
  {
    name: "Coconut Matcha",
    category: "matcha",
    price: 6.80,
    image: "image/coco.jpg",
    description: "Creamy coconut milk mixed with matcha for a fresh tropical café drink."
  },
  {
    name: "Mocha",
    category: "coffee",
    price: 6.50,
    image: "image/mocha.jpg",
    description: "Espresso, steamed milk and chocolate blended together for a warm café treat."
  },
  {
    name: "Muffin",
    category: "bakery",
    price: 4.50,
    image: "image/mufin.jpg",
    description: "A soft baked muffin, perfect with coffee for breakfast or an afternoon snack."
  },
  {
    name: "Croissant",
    category: "bakery",
    price: 5.00,
    image: "image/croissant.jpg",
    description: "Buttery, flaky and freshly baked, served warm like a classic Sydney café pastry."
  },
  {
    name: "Banana Bread",
    category: "bakery",
    price: 6.50,
    image: "image/banana bread.jpg",
    description: "Freshly baked banana bread served warm with butter. A classic café snack that pairs perfectly with coffee."
  },
  {
    name: "Orange Juice",
    category: "juice",
    price: 6.00,
    image: "image/orange juice.jpg",
    description: "Fresh orange juice with a bright citrus flavour, perfect for a light option."
  }
];

let cart = JSON.parse(localStorage.getItem("cart")) || [];
let orders = JSON.parse(localStorage.getItem("orders")) || [];
let reviews = JSON.parse(localStorage.getItem("reviews")) || [];
let accounts = JSON.parse(localStorage.getItem("accounts")) || [];
let loggedInUser = JSON.parse(localStorage.getItem("loggedInUser")) || null;
let loyaltyPoints = Number(localStorage.getItem("loyaltyPoints")) || 0;

let selectedPopupDrink = "";
let selectedPopupSize = "Regular";

const menuList = document.getElementById("menuList");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");

const orderForm = document.getElementById("orderForm");
const customerName = document.getElementById("customerName");
const customerEmail = document.getElementById("customerEmail");
const orderNote = document.getElementById("orderNote");
const noteCount = document.getElementById("noteCount");
const orderMessage = document.getElementById("orderMessage");
const paymentMethod = document.getElementById("paymentMethod");

const cartItems = document.getElementById("cartItems");
const summaryTotal = document.getElementById("summaryTotal");
const summaryPoints = document.getElementById("summaryPoints");
const clearCartBtn = document.getElementById("clearCartBtn");

const loyaltyPointsText = document.getElementById("loyaltyPoints");
const loyaltyProgress = document.getElementById("loyaltyProgress");
const resetPointsBtn = document.getElementById("resetPointsBtn");

const feedbackForm = document.getElementById("feedbackForm");
const feedbackName = document.getElementById("feedbackName");
const ratingInput = document.getElementById("ratingInput");
const feedbackComment = document.getElementById("feedbackComment");
const feedbackCount = document.getElementById("feedbackCount");
const feedbackMessage = document.getElementById("feedbackMessage");
const reviewList = document.getElementById("reviewList");

const totalOrders = document.getElementById("totalOrders");
const totalRevenue = document.getElementById("totalRevenue");
const averageRating = document.getElementById("averageRating");
const popularDrink = document.getElementById("popularDrink");

const registerForm = document.getElementById("registerForm");
const registerName = document.getElementById("registerName");
const registerLastName = document.getElementById("registerLastName");
const registerEmail = document.getElementById("registerEmail");
const registerPassword = document.getElementById("registerPassword");
const confirmPassword = document.getElementById("confirmPassword");
const registerMessage = document.getElementById("registerMessage");

const loginForm = document.getElementById("loginForm");
const loginEmail = document.getElementById("loginEmail");
const loginPassword = document.getElementById("loginPassword");
const loginMessage = document.getElementById("loginMessage");
const logoutBtn = document.getElementById("logoutBtn");

const accountNav = document.getElementById("accountNav");
const welcomeText = document.getElementById("welcomeText");
const loginStatus = document.getElementById("loginStatus");
const accountEmail = document.getElementById("accountEmail");
const accountPoints = document.getElementById("accountPoints");
const accountOrderHistory = document.getElementById("accountOrderHistory");

const loginBox = document.getElementById("loginBox");
const forgotBox = document.getElementById("forgotBox");
const registerBox = document.getElementById("registerBox");

const forgotPasswordLink = document.getElementById("forgotPasswordLink");
const showRegisterLink = document.getElementById("showRegisterLink");
const backLoginFromForgot = document.getElementById("backLoginFromForgot");
const backLoginFromRegister = document.getElementById("backLoginFromRegister");

const forgotForm = document.getElementById("forgotForm");
const forgotMessage = document.getElementById("forgotMessage");

function showToast(text) {
  const toast = document.getElementById("toastMessage");

  if (!toast) return;

  toast.textContent = text;
  toast.classList.add("show");

  setTimeout(function() {
    toast.classList.remove("show");
  }, 2500);
}

function displayMenu(items) {
  if (!menuList) return;

  menuList.innerHTML = "";

  if (items.length === 0) {
    menuList.innerHTML = `
      <div class="col-12 text-center">
        <p>No items found. Please try another search.</p>
      </div>
    `;
    return;
  }

  items.forEach(function(item) {
    menuList.innerHTML += `
      <div class="col-md-6 col-lg-4">
        <div class="menu-card">
          <img src="${item.image}" alt="${item.name}">
          <div class="menu-content">
            <h5>${item.name}</h5>
            <p>${item.description}</p>
            <span class="price">$${item.price.toFixed(2)}</span>
            <button class="btn btn-main w-100 mt-3" onclick="selectDrink('${item.name}')">
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    `;
  });
}

function filterMenu() {
  const searchValue = searchInput.value.toLowerCase();
  const categoryValue = categoryFilter.value;

  const filteredItems = menuItems.filter(function(item) {
    const matchesSearch = item.name.toLowerCase().includes(searchValue);
    const matchesCategory = categoryValue === "all" || item.category === categoryValue;

    return matchesSearch && matchesCategory;
  });

  displayMenu(filteredItems);
}

function selectDrink(drinkName) {
  selectedPopupDrink = drinkName;
  selectedPopupSize = "Regular";

  const popupInput = document.getElementById("popupQuantityInput");
  const quantityPopup = document.getElementById("quantityPopup");

  if (popupInput) {
    popupInput.value = 1;
  }

  const sizeButtons = document.querySelectorAll(".size-btn");

  sizeButtons.forEach(function(button) {
    button.classList.remove("active");
  });

  if (sizeButtons.length > 0) {
    sizeButtons[0].classList.add("active");
  }

  if (quantityPopup) {
    quantityPopup.style.display = "flex";
  }
}

function setPopupSize(size, buttonElement) {
  selectedPopupSize = size;

  const sizeButtons = document.querySelectorAll(".size-btn");

  sizeButtons.forEach(function(button) {
    button.classList.remove("active");
  });

  buttonElement.classList.add("active");
}

function setPopupQuantity(quantity) {
  const popupInput = document.getElementById("popupQuantityInput");

  if (popupInput) {
    popupInput.value = quantity;
  }
}

function closeQuantityPopup() {
  const quantityPopup = document.getElementById("quantityPopup");

  if (quantityPopup) {
    quantityPopup.style.display = "none";
  }
}

function confirmPopupQuantity() {
  const popupInput = document.getElementById("popupQuantityInput");
  const popupQuantity = Number(popupInput.value);

  if (popupQuantity < 1 || isNaN(popupQuantity)) {
    showToast("Please enter a valid quantity.");
    return;
  }

  const selectedItem = menuItems.find(function(item) {
    return item.name === selectedPopupDrink;
  });

  if (!selectedItem) {
    showToast("Item not found.");
    return;
  }

  let finalPrice = selectedItem.price;
  
  if (selectedPopupSize === "Large") {
    finalPrice += 1;
  }

  const existingCartItem = cart.find(function(item) {
    return item.name === selectedItem.name && item.size === selectedPopupSize;
  });

  if (existingCartItem) {
    existingCartItem.quantity += popupQuantity;
  } else {
    cart.push({
      name: selectedItem.name,
      category: selectedItem.category,
      size: selectedPopupSize,
      price: finalPrice,
      quantity: popupQuantity
    });
  }

  localStorage.setItem("cart", JSON.stringify(cart));

  updateCartSummary();
  closeQuantityPopup();
  showToast(selectedItem.name + " (" + selectedPopupSize + ") x " + popupQuantity + " added to cart.");
}

function updateCartSummary() {
  if (!cartItems) return;

  cartItems.innerHTML = "";

  if (cart.length === 0) {
    cartItems.innerHTML = `<p>No items in cart.</p>`;

    if (summaryTotal) summaryTotal.textContent = "0.00";
    if (summaryPoints) summaryPoints.textContent = "0";

    return;
  }

  cart.forEach(function(item, index) {
    const itemTotal = item.price * item.quantity;
    const itemSize = item.size ? item.size : "Regular";

    cartItems.innerHTML += `
      <div class="cart-item">
        <div>
          <strong>${item.name}</strong>
          <p>${itemSize} | ${item.quantity} x $${item.price.toFixed(2)} = $${itemTotal.toFixed(2)}</p>
        </div>

        <button type="button" class="remove-item-btn" onclick="removeCartItem(${index})">
          Remove
        </button>
      </div>
    `;
  });

  const total = calculateCartTotal();

  if (summaryTotal) summaryTotal.textContent = total.toFixed(2);
  if (summaryPoints) summaryPoints.textContent = Math.floor(total);
}

function removeCartItem(index) {
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartSummary();
  showToast("Item removed from cart.");
}

function clearCart() {
  cart = [];
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartSummary();
  showToast("Cart cleared.");
}

function calculateCartTotal() {
  return cart.reduce(function(sum, item) {
    return sum + item.price * item.quantity;
  }, 0);
}
function showOrderMessage(text, type) {
  if (!orderMessage) return;

  orderMessage.textContent = text;
  orderMessage.style.color = type === "success" ? "#2f7d32" : "#c62828";
}
function validateEmail(email) {
  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  return email.match(emailPattern);
}
function saveOrder(event) {
  event.preventDefault();

  const total = calculateCartTotal();

  if (!loggedInUser) {
    showOrderMessage("Please sign in before checkout.", "error");
    return;
  }

  if (cart.length === 0) {
    showOrderMessage("Please add at least one item to your cart.", "error");
    return;
  }

  if (!paymentMethod || paymentMethod.value === "") {
  showOrderMessage("Please choose a payment method.", "error");
  return;
  }

  const newOrder = {
    name: loggedInUser.name,
    email: loggedInUser.email,
    items: cart,
    total: total,
    points: Math.floor(total),
    payment: paymentMethod.value,
    note: "",
    date: new Date().toLocaleString()
  };

  orders.push(newOrder);
  localStorage.setItem("orders", JSON.stringify(orders));

  const account = accounts.find(function(user) {
    return user.email === loggedInUser.email;
  });

  if (account) {
    account.points = (account.points || 0) + newOrder.points;
    localStorage.setItem("accounts", JSON.stringify(accounts));
    loyaltyPoints = account.points;
  }

  cart = [];
  localStorage.setItem("cart", JSON.stringify(cart));

  showOrderMessage(
    "Checkout successful. You earned " + newOrder.points + " loyalty points!",
    "success"
  );

  updateCartSummary();
  updateLoyalty();
  updateDashboard();
  updateAccountDashboard();
}

function updateLoyalty() {
  if (!loyaltyPointsText || !loyaltyProgress) return;

  const account = accounts.find(function(user) {
    return loggedInUser && user.email === loggedInUser.email;
  });

  if (account) {
    loyaltyPoints = account.points || 0;
  } else {
    loyaltyPoints = 0;
  }

  loyaltyPointsText.textContent = loyaltyPoints + " points";

  let progressValue = loyaltyPoints % 100;

  if (loyaltyPoints > 0 && progressValue === 0) {
    progressValue = 100;
  }

  loyaltyProgress.style.width = progressValue + "%";
  loyaltyProgress.textContent = progressValue + "%";

  if (loyaltyPoints >= 100) {
    loyaltyPointsText.textContent =
      loyaltyPoints + " points - Free coffee reward available!";
  }
}

function resetPoints() {
  loyaltyPoints = 0;
  localStorage.setItem("loyaltyPoints", loyaltyPoints);
  updateLoyalty();
  updateAccountDashboard();
  showToast("Loyalty points reset.");
}

function saveFeedback(event) {
  event.preventDefault();

  if (feedbackName.value.trim() === "") {
    feedbackMessage.textContent = "Please enter your name.";
    feedbackMessage.style.color = "#c62828";
    return;
  }

  if (ratingInput.value === "") {
    feedbackMessage.textContent = "Please choose a rating.";
    feedbackMessage.style.color = "#c62828";
    return;
  }

  if (feedbackComment.value.trim().length < 10) {
    feedbackMessage.textContent = "Feedback must be at least 10 characters.";
    feedbackMessage.style.color = "#c62828";
    return;
  }

  const newReview = {
    name: feedbackName.value.trim(),
    rating: Number(ratingInput.value),
    comment: feedbackComment.value.trim(),
    date: new Date().toLocaleString()
  };

  reviews.unshift(newReview);
  localStorage.setItem("reviews", JSON.stringify(reviews));

  feedbackMessage.textContent = "Thank you for your feedback!";
  feedbackMessage.style.color = "#2f7d32";

  feedbackForm.reset();

  if (feedbackCount) {
    feedbackCount.textContent = "0";
  }

  displayReviews();
  updateDashboard();
}

function displayReviews() {
  if (!reviewList) return;
  reviewList.innerHTML = "";
  if (reviews.length === 0) {
    reviewList.innerHTML = "<p>No reviews yet. Be the first to leave feedback.</p>";
    return;
  }

  reviews.slice(0, 5).forEach(function(review) {
    const stars = "★".repeat(review.rating) + "☆".repeat(5 - review.rating);

    reviewList.innerHTML += `
      <div class="review-item">
        <strong>${review.name}</strong>
        <p>${stars}</p>
        <p>${review.comment}</p>
        <small>${review.date}</small>
      </div>
    `;
  });
}

function updateDashboard() {
  if (!totalOrders) return;
  totalOrders.textContent = orders.length;
  const revenue = orders.reduce(function(sum, order) {
    return sum + order.total;
  }, 0);
  if (totalRevenue) {
    totalRevenue.textContent = revenue.toFixed(2);
  }
  if (averageRating) {
    if (reviews.length === 0) {
      averageRating.textContent = "0.0";
    } else {
      const ratingTotal = reviews.reduce(function(sum, review) {
        return sum + review.rating;
      }, 0);

      averageRating.textContent = (ratingTotal / reviews.length).toFixed(1);
    }
  }

  if (popularDrink) {
    if (orders.length === 0) {
      popularDrink.textContent = "N/A";
    } else {
      const itemCount = {};

      orders.forEach(function(order) {
        order.items.forEach(function(item) {
          if (itemCount[item.name]) {
            itemCount[item.name] += item.quantity;
          } else {
            itemCount[item.name] = item.quantity;
          }
        });
      });

      let mostPopular = "";
      let highestCount = 0;

      for (let item in itemCount) {
        if (itemCount[item] > highestCount) {
          highestCount = itemCount[item];
          mostPopular = item;
        }
      }

      popularDrink.textContent = mostPopular;
    }
  }
}

function createAccount(event) {
  event.preventDefault();

  const firstName = registerName.value.trim();
  const lastName = registerLastName.value.trim();
  const email = registerEmail.value.trim().toLowerCase();
  const password = registerPassword.value.trim();
  const confirm = confirmPassword.value.trim();

  if (firstName === "" || lastName === "") {
    registerMessage.textContent = "Please enter your full name.";
    registerMessage.style.color = "#c62828";
    return;
  }

  if (!validateEmail(email)) {
    registerMessage.textContent = "Please enter a valid email address.";
    registerMessage.style.color = "#c62828";
    return;
  }

  if (password.length < 8) {
    registerMessage.textContent = "Password must contain at least 8 characters.";
    registerMessage.style.color = "#c62828";
    return;
  }

  if (password !== confirm) {
    registerMessage.textContent = "Passwords do not match.";
    registerMessage.style.color = "#c62828";
    return;
  }

  const existingAccount = accounts.find(function(account) {
    return account.email === email;
  });

  if (existingAccount) {
    registerMessage.textContent = "This email already has an account.";
    registerMessage.style.color = "#c62828";
    return;
  }

  accounts.push({
    name: firstName + " " + lastName,
    email: email,
    password: password,
    points: 0
  });

  localStorage.setItem("accounts", JSON.stringify(accounts));

  registerMessage.textContent = "Account created successfully. Please login.";
  registerMessage.style.color = "#2f7d32";

  registerForm.reset();

  if (registerBox && loginBox) {
    setTimeout(function() {
      registerBox.style.display = "none";
      loginBox.style.display = "block";
    }, 900);
  }
}

function loginUser(event) {
  event.preventDefault();

  const email = loginEmail.value.trim().toLowerCase();
  const password = loginPassword.value.trim();

  const account = accounts.find(function(account) {
    return account.email === email && account.password === password;
  });

  if (!account) {
    loginMessage.textContent = "Invalid email or password.";
    loginMessage.style.color = "#c62828";
    return;
  }

  loggedInUser = {
    name: account.name,
    email: account.email};

  loyaltyPoints = account.points || 0;
  localStorage.setItem("loggedInUser", JSON.stringify(loggedInUser));

  loginMessage.textContent = "Login successful. Redirecting...";
  loginMessage.style.color = "#2f7d32";

  loginForm.reset();
  updateAccountDashboard();

  setTimeout(function() {
    window.location.href = "index.html";
  }, 1000);
}

function logoutUser() {
  loggedInUser = null;
  localStorage.removeItem("loggedInUser");
  loyaltyPoints = 0;
  updateLoyalty();

  if (loginMessage) {
    loginMessage.textContent = "You have logged out.";
    loginMessage.style.color = "#2f7d32";
  }

  updateAccountDashboard();
  showToast("Logged out successfully.");
}

function updateAccountDashboard() {
  if (!welcomeText) return;

  if (!loggedInUser) {
    welcomeText.textContent = "Welcome, Guest";

    if (loginStatus) loginStatus.textContent = "Not Logged In";
    if (accountEmail) accountEmail.textContent = "N/A";
    if (accountPoints) accountPoints.textContent = "0";
    if (accountNav) accountNav.textContent = "Account";

    if (accountOrderHistory) {
      accountOrderHistory.innerHTML = "<p>No order history yet.</p>";
    }

    return;
  }

  const account = accounts.find(function(account) {
    return account.email === loggedInUser.email;
  });

  if (!account) return;

  welcomeText.textContent = "Welcome, " + account.name;
  if (loginStatus) loginStatus.textContent = "Logged In";
  if (accountEmail) accountEmail.textContent = account.email;
  if (accountPoints) accountPoints.textContent = loyaltyPoints;
  if (accountNav) accountNav.textContent = "Hi, " + account.name;

  const userOrders = orders.filter(function(order) {
    return order.email.toLowerCase() === account.email.toLowerCase();
  });

  if (!accountOrderHistory) return;

  if (userOrders.length === 0) {
    accountOrderHistory.innerHTML = "<p>No order history yet.</p>";
    return;
  }

  accountOrderHistory.innerHTML = "";

  userOrders.slice(-5).reverse().forEach(function(order) {
    let itemText = "";

    order.items.forEach(function(item) {
      itemText += `${item.name} (${item.size}) x ${item.quantity}<br>`;
    });

    accountOrderHistory.innerHTML += `
      <div class="review-item">
        <strong>Order Total: $${order.total.toFixed(2)}</strong>
        <p>${itemText}</p>
        <small>${order.date}</small>
      </div>
    `;
  });
}

if (forgotPasswordLink) {
  forgotPasswordLink.addEventListener("click", function(event) {
    event.preventDefault();

    if (loginBox) loginBox.style.display = "none";
    if (registerBox) registerBox.style.display = "none";
    if (forgotBox) forgotBox.style.display = "block";
  });
}

if (showRegisterLink) {
  showRegisterLink.addEventListener("click", function(event) {
    event.preventDefault();

    if (loginBox) loginBox.style.display = "none";
    if (forgotBox) forgotBox.style.display = "none";
    if (registerBox) registerBox.style.display = "block";
  });
}

if (backLoginFromForgot) {
  backLoginFromForgot.addEventListener("click", function(event) {
    event.preventDefault();

    if (forgotBox) forgotBox.style.display = "none";
    if (loginBox) loginBox.style.display = "block";
  });
}

if (backLoginFromRegister) {
  backLoginFromRegister.addEventListener("click", function(event) {
    event.preventDefault();

    if (registerBox) registerBox.style.display = "none";
    if (loginBox) loginBox.style.display = "block";
  });
}

if (forgotForm) {
  forgotForm.addEventListener("submit", function(event) {
    event.preventDefault();

    forgotMessage.textContent =
      "If an account exists with this email, a password reset link has been sent.";

    forgotMessage.style.color = "#2f7d32";
    forgotForm.reset();
  });
}

if (searchInput) {
  searchInput.addEventListener("input", filterMenu);
}

if (categoryFilter) {
  categoryFilter.addEventListener("change", filterMenu);
}

if (feedbackComment) {
  feedbackComment.addEventListener("input", function() {
    feedbackCount.textContent = feedbackComment.value.length;
  });
}

if (orderForm) {
  orderForm.addEventListener("submit", saveOrder);
}

if (feedbackForm) {
  feedbackForm.addEventListener("submit", saveFeedback);
}

if (resetPointsBtn) {
  resetPointsBtn.addEventListener("click", resetPoints);
}

if (clearCartBtn) {
  clearCartBtn.addEventListener("click", clearCart);
}

if (registerForm) {
  registerForm.addEventListener("submit", createAccount);
}

if (loginForm) {
  loginForm.addEventListener("submit", loginUser);
}

if (logoutBtn) {
  logoutBtn.addEventListener("click", logoutUser);
}

displayMenu(menuItems);
updateCartSummary();
updateLoyalty();
displayReviews();
updateDashboard();
updateAccountDashboard();