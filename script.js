// Mock Database Initial State
let marketplaceData = [
    {
        id: 1,
    title: "Cracking the Coding Interview (6th Ed)",
    category: "textbooks",
    price: 25.00,
    image: "https://content.imageresizer.com/images/memes/Cat-Singing-into-Microphone-meme-8.jpg",
    icon: "fa-book",
    time: "2m ago",
    verified: true
    },
    {
        id: 2,
        title: "5 Meal Swipes - Dining Hall West",
        category: "swipes",
        price: 15.00,
        image: "https://images-prd.sodexomyway.net/web/en-us/media/UDH%20website%20pic%202019_tcm17-23402.jpg",
        icon: "fa-utensils",
        time: "15m ago",
        verified: true
    },
    {
        id: 3,
        title: "Target Mini Fridge (Perfect Condition)",
        category: "furniture",
        price: 45.00,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTjNl7yQnQr-8h4rPROWzH2UT3CVKlk2vgN7w&s",
        icon: "fa-couch",
        time: "1h ago",
        verified: true
    },
    {
        id: 4,
        title: "Organic Chemistry Textbook + Solutions Manual",
        category: "textbooks",
        price: 0.00, // Listed as Trade/Free
        image: "https://images.booksense.com/images/781/674/9783110674781.jpg",
        icon: "fa-book",
        time: "3h ago",
        verified: true
    },
    {
        id: 5,
        title: "lamp",
        category: "furniture",
        price: 6.00, 
        image: "https://honeywellsmartlighting.com/cdn/shop/files/honeywell-h4-intelligent-modern-led-desk-lamp-284.webp?v=1778153248&width=1946",
        icon: "fa-couch",
        time: "31m ago",
        verified: true
    },
    {
        id: 6,
        title: "couch",
        category: "furniture",
        price: 45.00,
        image: "https://cdn.thewirecutter.com/wp-content/media/2025/12/BEST-SOFAS-SUB-2048px-7046-2x1-1.jpg?width=2048&quality=75&crop=2:1&auto=webp",
        icon: "fa-couch",
        time: "5m ago",
        verified: true
    },
    {
        id: 7,
        title: "desk",
        category: "furniture",
        price: 19.00,
        image: "https://assets.wfcdn.com/im/84998738/resize-h400-w400%5Ecompr-r85/4130/413068397/Stash+Writing+Desk.jpg",
        icon: "fa-couch",
        time: "10m ago",
        verified: true
    },
    {
        id: 8,
        title: "drawer",
        category: "furniture",
        price: 25.00,
        image: "https://img.magnific.com/free-vector/realistic-vector-icon-modern-black-bedside-table-nightstand-with-drawers-isolated-white-background_528282-232.jpg?semt=ais_test_b&w=740&q=80",
        icon: "fa-couch",
        time: "15m ago",
        verified: true
    },
    {
        id: 9,
        title: "chair",
        category: "furniture",
        price: 10.05,
        image: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcRfobGhig_4p6Uw88SZ8fLKvitn6J6KM-VKObls0vRs7zU323_CLRChdXzNQN14EQTPuN79vyZvIqBYjKNWTTwDkAgGazyXTebF1vctsWheDMe093nqF7CzokYwaZfbl8lJ7ogyoAtCYgAPvw&usqp=CAc",
        icon: "fa-couch",
        time: "35m ago",
        verified: true
    },
    {
        id: 10,
        title: "Night Light",
        category: "furniture",
        price: 6.00,
        image: "https://lakesuperiorartglass.com/cdn/shop/files/glass-orb-nightlight-red-15091.jpg?v=1784583422",
        icon: "fa-couch",
        time: "12m ago",
        verified: true
    }
];

// DOM Element Registry
const marketplace = document.getElementById("marketplace");
const controls = document.querySelector(".controls-section");

const feedGrid = document.getElementById("marketplace-feed");
const searchInput = document.getElementById("search-input");
const tabs = document.querySelectorAll(".tab");

const addBtn = document.getElementById("add-btn");
const modal = document.getElementById("listing-modal");
const closeModal = document.getElementById("close-modal");
const listingForm = document.getElementById("listing-form");

const chatBtn = document.getElementById("chat-btn");
const homeBtn = document.getElementById("home-btn");

const chatArea = document.getElementById("chat-area");
const backToFeed = document.getElementById("back-to-feed");

const chatMessages = document.getElementById("chat-messages");
const chatInput = document.getElementById("chat-input");
const sendMessage = document.getElementById("send-message");
// State tracking variable configurations
let activeCategory = 'all';
let searchQuery = '';

// Initialize Core Application Render
document.addEventListener('DOMContentLoaded', () => {
    renderFeed();
    setupEventListeners();
});

// Render Feed View Engine
function renderFeed() {
    feedGrid.innerHTML = '';
    
    const filteredData = marketplaceData.filter(item => {
        const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
        const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    if (filteredData.length === 0) {
        feedGrid.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 40px; color: var(--text-muted);">
                <i class="fa-solid fa-box-open" style="font-size: 3rem; margin-bottom: 12px; display:block;"></i>
                No items found on your campus matching criteria.
            </div>`;
        return;
    }

    filteredData.forEach(item => {
        const card = document.createElement('div');
        card.className = 'card';
        
        // Handle zero values cleanly as Free/Trade items
        const priceDisplay = item.price === 0 ? "Free / Trade" : `$${item.price.toFixed(2)}`;

        const imageHtml = item.image
    ? `<img src="${item.image}" alt="${item.title}">`
    : `<i class="fa-solid ${item.icon}"></i>`;

card.innerHTML = `
    <div class="card-img-placeholder">
        ${imageHtml}
    </div>
            <div class="card-body">
                <div class="card-price">${priceDisplay}</div>
                <div class="card-title">${item.title}</div>
                <div class="card-meta">
                    <span>${item.time}</span>
                    <span><i class="fa-solid fa-shield-halved" style="color:var(--primary-color);"></i> Verified .edu</span>
                </div>
            </div>
        `;
        feedGrid.appendChild(card);
    });
}

// User Action Event Handlers Configuration
function setupEventListeners() {
    
    // Search input handler
    searchInput.addEventListener('input', (e) => {
        searchQuery = e.target.value;
        renderFeed();
    });

    // Category dynamic filter tabs
    tabs.forEach(tab => {
        tab.addEventListener('click', (e) => {
            tabs.forEach(t => t.classList.remove('active'));
            const currentTab = e.currentTarget;
            currentTab.classList.add('active');
            activeCategory = currentTab.dataset.category;
            renderFeed();
        });
    });

    // Modal Interaction Handlers
    addBtn.addEventListener('click', () => modal.classList.add('open'));
    closeModal.addEventListener('click', () => modal.classList.remove('open'));
    
    // Close modal on tracking backdrop clicking action
    window.addEventListener('click', (e) => {
        if (e.target === modal) modal.classList.remove('open');
    });

    // Form Custom Action Event Engine
    listingForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const newListing = {
            id: marketplaceData.length + 1,
            title: document.getElementById('item-title').value,
            category: document.getElementById('item-category').value,
            price: parseFloat(document.getElementById('item-price').value) || 0,
            icon: document.getElementById('item-image').value,
            time: "Just now",
            verified: true
        };

        // Prepend new listing elements directly into the application state active frame
        marketplaceData.unshift(newListing);
        
        // UI resetting routines
        listingForm.reset();
        modal.classList.remove('open');
        renderFeed();
    });
}

// ==========================================
// OPEN CHAT
// ==========================================

chatBtn.addEventListener("click", function() {

    marketplace.style.display = "none";

    controls.style.display = "none";

    chatArea.classList.add("open");


    chatBtn.classList.add("active");

    homeBtn.classList.remove("active");


    // Put cursor directly in message box

    setTimeout(function() {

        chatInput.focus();

    }, 100);

});


// ==========================================
// GO BACK HOME
// ==========================================

function closeChat() {

    chatArea.classList.remove("open");

    marketplace.style.display = "";

    controls.style.display = "";


    chatBtn.classList.remove("active");

    homeBtn.classList.add("active");

}


backToFeed.addEventListener(
    "click",
    closeChat
);


homeBtn.addEventListener(
    "click",
    closeChat
);


// ==========================================
// SEND CHAT MESSAGE
// ==========================================

function sendChatMessage() {

    const message =
        chatInput.value.trim();


    if (message === "") {

        return;

    }


    // Remove empty message

    const empty =
        document.getElementById("empty-chat");


    if (empty) {

        empty.remove();

    }


    // Create message bubble

    const messageDiv =
        document.createElement("div");


    messageDiv.className =
        "chat-message";


    messageDiv.textContent =
        message;


    chatMessages.appendChild(
        messageDiv
    );


    // Clear box

    chatInput.value = "";


    // Keep focus in box

    chatInput.focus();


    // Scroll down

    chatMessages.scrollTop =
        chatMessages.scrollHeight;

}


// ==========================================
// SEND BUTTON
// ==========================================

sendMessage.addEventListener(
    "click",
    sendChatMessage
);


// ==========================================
// ENTER KEY
// ==========================================

chatInput.addEventListener(
    "keydown",
    function(event) {

        if (event.key === "Enter") {

            event.preventDefault();

            sendChatMessage();

        }

    }
);


renderFeed();