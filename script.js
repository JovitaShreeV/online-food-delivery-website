
// Food Items
const foodItems = [
    {
        id: 1,
        name: "Margherita Pizza",
        category: "Pizza",
        price: 249,
        restaurant: "Pizza Palace",
        image: "https://images.unsplash.com/photo-1579751626657-72bc17010498?w=500"
    },
    {
        id: 2,
        name: "Cheese Burger",
        category: "Burger",
        price: 179,
        restaurant: "Burger Hub",
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500"
    },
    {
        id: 3,
        name: "Chicken Biryani",
        category: "Biryani",
        price: 299,
        restaurant: "Food Junction",
        image: "https://images.unsplash.com/photo-1563379091339-03246963d51a?w=500"
    },
    {
        id: 4,
        name: "Pepperoni Pizza",
        category: "Pizza",
        price: 349,
        restaurant: "Pizza Palace",
        image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=500"
    },
    {
        id: 5,
        name: "Chocolate Cake",
        category: "Dessert",
        price: 149,
        restaurant: "Sweet Treats",
        image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500"
    },
    {
        id: 6,
        name: "French Fries",
        category: "Burger",
        price: 99,
        restaurant: "Burger Hub",
        image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=500"
    },
    {
        id: 7,
        name: "Cold Coffee",
        category: "Drinks",
        price: 119,
        restaurant: "Cafe Corner",
        image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=500"
    },
    {
        id: 8,
        name: "Veg Biryani",
        category: "Biryani",
        price: 199,
        restaurant: "Food Junction",
        image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=500"
    },
    {
        id: 9,
        name: "Ice Cream",
        category: "Dessert",
        price: 89,
        restaurant: "Sweet Treats",
        image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=500"
    }
];

// Shopping Cart
let cart = [];

// Display Food Items
const displayFood = (items) => {
    const container = document.getElementById("food-container");

    container.innerHTML = items.map(item => `
        <div class="food-card">
            <img src="${item.image}" alt="${item.name}">
            <div class="food-info">
                <h3>${item.name}</h3>
                <p>${item.restaurant}</p>

                <div class="food-bottom">
                    <span class="price">₹${item.price}</span>
                    <button class="add-btn"
                        onclick="addToCart(${item.id})">
                        Add +
                    </button>
                </div>
            </div>
        </div>
    `).join("");

    document.getElementById("no-results").hidden = items.length !== 0;
};

// Filter Food by Category
const filterFood = (category) => {
    const filtered = category === "All"
        ? foodItems
        : foodItems.filter(item => item.category === category);

    displayFood(filtered);
};

// Search Food
const searchFood = () => {
    const searchValue = document
        .getElementById("search-input")
        .value.toLowerCase()
        .trim();

    const filtered = foodItems.filter(item =>
        item.name.toLowerCase().includes(searchValue) ||
        item.restaurant.toLowerCase().includes(searchValue) ||
        item.category.toLowerCase().includes(searchValue)
    );

    displayFood(filtered);
};

// Add Food to Cart
const addToCart = (id) => {
    const item = foodItems.find(food => food.id === id);

    const existingItem = cart.find(food => food.id === id);

    if (existingItem) {
        cart = cart.map(food =>
            food.id === id
                ? { ...food, quantity: food.quantity + 1 }
                : food
        );
    } else {
        cart.push({ ...item, quantity: 1 });
    }

    updateCart();
    showNotification(`${item.name} added to cart!`);
};

// Increase or Decrease Quantity
const changeQuantity = (id, change) => {
    cart = cart
        .map(item =>
            item.id === id
                ? { ...item, quantity: item.quantity + change }
                : item
        )
        .filter(item => item.quantity > 0);

    updateCart();
};

// Remove Food Item
const removeItem = (id) => {
    cart = cart.filter(item => item.id !== id);
    updateCart();
};

// Update Cart Display
const updateCart = () => {
    const cartItems = document.getElementById("cart-items");

    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div>
                <h4>${item.name}</h4>
                <p>₹${item.price} × ${item.quantity}</p>

                <div class="quantity">
                    <button onclick="changeQuantity(${item.id}, -1)">−</button>
                    <span>${item.quantity}</span>
                    <button onclick="changeQuantity(${item.id}, 1)">+</button>
                </div>

                <button class="remove-btn"
                    onclick="removeItem(${item.id})">
                    Remove
                </button>
            </div>

            <strong>₹${item.price * item.quantity}</strong>
        </div>
    `).join("");

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    const count = cart.reduce(
        (sum, item) => sum + item.quantity,
        0
    );

    document.getElementById("cart-total").textContent = total;
    document.getElementById("cart-count").textContent = count;

    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Your cart is empty!</p>";
    }
};

// Open and Close Cart
const toggleCart = () => {
    document.getElementById("cart-section")
        .classList.toggle("active");
};

// Notification
const showNotification = (message) => {
    const notification = document.getElementById("notification");

    notification.textContent = message;
    notification.classList.add("show");

    setTimeout(() => {
        notification.classList.remove("show");
    }, 2000);
};

// Checkout
const checkout = () => {
    if (cart.length === 0) {
        showNotification("Please add items to your cart!");
        return;
    }

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    const orderId = Math.floor(100000 + Math.random() * 900000);

    alert(
        `🎉 Order Placed Successfully!\n\n` +
        `Order ID: ${orderId}\n` +
        `Total Amount: ₹${total}\n\n` +
        `Thank you for ordering with Foodie!`
    );

    cart = [];
    updateCart();
    toggleCart();
};

// Initial Display
displayFood(foodItems);
updateCart();
