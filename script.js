// script.js

// Shopping Cart Functionality
let cart = [];

function addToCart(item) {
    cart.push(item);
    console.log(`${item} has been added to the cart.`);
}

function viewCart() {
    console.log('Items in cart:', cart);
}

function removeFromCart(item) {
    const index = cart.indexOf(item);
    if (index > -1) {
        cart.splice(index, 1);
        console.log(`${item} has been removed from the cart.`);
    } else {
        console.log(`${item} is not in the cart.`);
    }
}

// WhatsApp Integration Functionality
function sendWhatsAppMessage(phoneNumber, message) {
    const url = `https://api.whatsapp.com/send?phone=${phoneNumber}&text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
    console.log('WhatsApp message sent to', phoneNumber);
}

// Example usage
// addToCart('Product 1');
// viewCart();
// sendWhatsAppMessage('1234567890', 'Hello! Here is your shopping cart.');