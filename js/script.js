// ========================================
// SELECT ELEMENTS
// ========================================

let navbar = document.querySelector('.navbar');
let searchForm = document.querySelector('.search-form');
let cartItem = document.querySelector('.cart-items-container');

let menuBtn = document.querySelector('#menu-btn');
let searchBtn = document.querySelector('#search-btn');
let cartBtn = document.querySelector('#cart-btn');


// ========================================
// MENU BUTTON
// ========================================

menuBtn.onclick = () => {

    navbar.classList.toggle('active');

    searchForm.classList.remove('active');

    cartItem.classList.remove('active');

};


// ========================================
// SEARCH BUTTON
// ========================================

searchBtn.onclick = () => {

    searchForm.classList.toggle('active');

    navbar.classList.remove('active');

    cartItem.classList.remove('active');

};


// ========================================
// CART BUTTON
// ========================================

cartBtn.onclick = () => {

    cartItem.classList.toggle('active');

    navbar.classList.remove('active');

    searchForm.classList.remove('active');

};


// ========================================
// CLOSE EVERYTHING ON SCROLL
// ========================================

window.onscroll = () => {

    navbar.classList.remove('active');

    searchForm.classList.remove('active');

    cartItem.classList.remove('active');

};


// ========================================
// REMOVE CART ITEMS
// ========================================

let closeButtons = document.querySelectorAll('.cart-item .fa-times');

closeButtons.forEach(button => {

    button.onclick = () => {

        button.parentElement.remove();

    };

});


// ========================================
// ADD TO CART BUTTON
// ========================================

let addToCartButtons = document.querySelectorAll('.menu .btn');

addToCartButtons.forEach(button => {

    button.onclick = (event) => {

        event.preventDefault();

        alert('Coffee added to cart!');

    };

});


// ========================================
// PRODUCT ICONS
// ========================================

let productCartButtons =
    document.querySelectorAll('.products .fa-shopping-cart');

productCartButtons.forEach(button => {

    button.onclick = (event) => {

        event.preventDefault();

        alert('Product added to cart!');

    };

});


// ========================================
// HEART BUTTON
// ========================================

let heartButtons =
    document.querySelectorAll('.products .fa-heart');

heartButtons.forEach(button => {

    button.onclick = (event) => {

        event.preventDefault();

        button.classList.toggle('active');

    };

});