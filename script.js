let bids = [];
let loggedInUser = "";
let watchlistItems = [];
let sellerItems = [];

function loginUser() {
    const name = document.getElementById("username").value.trim();

    if (name === "") {
        alert("Please enter your name");
        return;
    }

    loggedInUser = name;

    document.getElementById("message").innerText =
        "Welcome " + name + "! Login successful.";
}

function placeBid(itemName, startingBid) {
    if (!loggedInUser) {
        alert("Please login before placing a bid.");
        return;
    }

    let amount = prompt("Enter your bid amount for " + itemName);

    if (amount === null) return;

    amount = Number(amount);

    if (!Number.isFinite(amount) || amount <= startingBid) {
        alert("Bid must be higher than ₹" + startingBid);
        return;
    }

    bids.push({
        item: itemName,
        amount: amount
    });

    document.getElementById("bidHistory").innerText =
        bids.map(b => b.item + " - ₹" + b.amount).join(", ");

    alert("Your bid has been placed successfully!");
}

function getValuation() {
    const name = document.getElementById("itemName").value.trim();
    const age = Number(document.getElementById("itemAge").value);
    const condition = document.getElementById("itemCondition").value;

    if (!name || age <= 0 || !condition) {
        alert("Please fill all details");
        return;
    }

    let value = age * 100;

    if (condition === "excellent") value *= 2;
    else if (condition === "good") value *= 1.5;

    document.getElementById("valuationResult").innerText =
        name + " - Estimated Demo Value: ₹" + Math.round(value);
}

function addWatchlist() {
    const item = "Vintage Ceramic Vase";

    if (!watchlistItems.includes(item)) {
        watchlistItems.push(item);
    }

    document.getElementById("watchlist").innerText =
        watchlistItems.join(", ");
}

function addAntique() {
    const name = document.getElementById("sellerItem").value.trim();
    const price = Number(document.getElementById("sellerPrice").value);

    if (!name || price <= 0) {
        alert("Enter valid item name and price");
        return;
    }

    sellerItems.push({ name, price });

    document.getElementById("sellerResult").innerText =
        sellerItems.map(item =>
            item.name + " - ₹" + item.price
        ).join(", ");

    document.getElementById("sellerItem").value = "";
    document.getElementById("sellerPrice").value = "";
}

function verifyCertificate() {
    const id = document.getElementById("certificateId").value.trim();

    if (!id) {
        alert("Please enter certificate ID");
        return;
    }

    document.getElementById("verificationResult").innerText =
        "Demo only: Certificate " + id +
        " is not connected to an official verification service.";
}

const categoryFilter = document.getElementById("categoryFilter");
const priceFilter = document.getElementById("priceFilter");

function filterAntiques() {
    const products = document.querySelectorAll("#listing .product");

    products.forEach(product => {
        const text = product.innerText.toLowerCase();
        const category = categoryFilter.value;
        const price = priceFilter.value;

        const itemPrice = Number(
            text.match(/₹([\d,]+)/)?.[1].replace(/,/g, "") || 0
        );

        const categoryMatch =
            category === "all" ||
            text.includes(category);

        const priceMatch =
            price === "all" ||
            (price === "low" && itemPrice < 3000) ||
            (price === "high" && itemPrice >= 3000);

        product.style.display =
            categoryMatch && priceMatch ? "" : "none";
    });
}

categoryFilter.addEventListener("change", filterAntiques);
priceFilter.addEventListener("change", filterAntiques);