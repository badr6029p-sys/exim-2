let sideNav = document.getElementById("sideNav");
let overlay = document.getElementById("overlay");
let closedBox = document.getElementById("closedBox");
let openNavBtn = document.getElementById("openNavBtn");
let closeBtn = document.getElementById("closeBtn");
let displayMeals = document.getElementById("displayMeals");

/* ===================== NAV CONTROL ===================== */
function openNav() {
    sideNav.classList.add("open");
    overlay.classList.add("show");
    closedBox.classList.add("shift"); 
    openNavBtn.innerHTML = '<i class="fa-solid fa-xmark"></i>';
}

function closeNav() {
    sideNav.classList.remove("open");
    overlay.classList.remove("show");
    closedBox.classList.remove("shift"); 
    openNavBtn.innerHTML = '<i class="fa-solid fa-bars"></i>';
}

openNavBtn.addEventListener("click", () => {
    if(sideNav.classList.contains("open")) {
        closeNav();
    } else {
        openNav();
    }
});
closeBtn.addEventListener("click", closeNav);
overlay.addEventListener("click", closeNav);

/* ===================== PAGE LOADER ===================== */
window.addEventListener("load", () => {
    let loader = document.getElementById("pageLoader");
    loader.style.display = "none";
});

/* ===================== DEFAULT MEALS ===================== */
async function getMeals() {
    let res = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=`);
    let data = await res.json();
    displayMealsList(data.meals.slice(0, 20));
}
getMeals();

/* ===================== DISPLAY MEALS ===================== */
function displayMealsList(arr) {
    let cartona = "";
    arr.forEach(meal => {
        cartona += `<div class="col-md-3 p-2">
            <div onclick="getMealDetails('${meal.idMeal}')" class="meal">
                <img src="${meal.strMealThumb}" alt="">
                <div class="meal-layer">${meal.strMeal}</div>
            </div>
        </div>`;
    });
    displayMeals.innerHTML = cartona;
}

/* ===================== MEAL DETAILS ===================== */
async function getMealDetails(id) {
    let res = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`);
    let data = await res.json();
    displayDetails(data.meals[0]);
}

function displayDetails(meal) {
    let ingredients = "";
    for (let i = 1; i <= 20; i++) {
        if (meal[`strIngredient${i}`]) {
            ingredients += `<li>${meal[`strMeasure${i}`]} ${meal[`strIngredient${i}`]}</li>`;
        }
    }
    let tags = "";
    if (meal.strTags) {
        tags = meal.strTags.split(",").map(t => `<span>${t}</span>`).join("");
    }
    displayMeals.innerHTML = `<div class="col-md-4">
        <img src="${meal.strMealThumb}" class="w-100">
        <h2 class="mt-3">${meal.strMeal}</h2>
    </div>
    <div class="col-md-8">
        <h3>Instructions</h3>
        <p>${meal.strInstructions}</p>
        <h4><strong>Area:</strong> ${meal.strArea}</h4>
        <h4><strong>Category:</strong> ${meal.strCategory}</h4>
        <h3>Recipes:</h3>
        <ul class="recipes-list list-unstyled">${ingredients}</ul>
        <h3>Tags:</h3>
        <div class="tags-list">${tags}</div>
        <a target="_blank" href="${meal.strSource}" class="btn btn-success mt-3">Source</a>
        <a target="_blank" href="https://www.youtube.com/watch?v=${meal.strYoutube.slice(-11)}" class="btn btn-danger mt-3">YouTube</a>
    </div>`;
}

/* ===================== SEARCH ===================== */
function showSearch() {
    document.getElementById("searchArea").innerHTML = `
        <div class="row g-3">
            <div class="col-md-6">
                <input onkeyup="searchByName(this.value)" type="text" class="form-control" placeholder="Search by name">
            </div>
            <div class="col-md-6">
                <input onkeyup="searchByLetter(this.value)" type="text" maxlength="1" class="form-control" placeholder="Search by first letter">
            </div>
        </div>
    `;
    displayMeals.innerHTML = "";
}

async function searchByName(name) {
    let res = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${name}`);
    let data = await res.json();
    displayMealsList(data.meals ? data.meals.slice(0, 20) : []);
}

async function searchByLetter(letter) {
    if (letter === "") letter = "a";
    let res = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?f=${letter}`);
    let data = await res.json();
    displayMealsList(data.meals ? data.meals.slice(0, 20) : []);
}

/* ===================== CATEGORIES ===================== */
async function getCategories() {
    let res = await fetch(`https://www.themealdb.com/api/json/v1/1/categories.php`);
    let data = await res.json();
    displayCategories(data.categories);
}
function displayCategories(arr) {
    let cartona = "";
    arr.forEach(cat => {
        cartona += `<div class="col-md-3 p-2">
            <div onclick="getCategoryMeals('${cat.strCategory}')" class="meal">
                <img src="${cat.strCategoryThumb}">
                <div class="meal-layer">${cat.strCategory}</div>
            </div>
        </div>`;
    });
    displayMeals.innerHTML = cartona;
    document.getElementById("searchArea").innerHTML = "";
}
async function getCategoryMeals(cat) {
    let res = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${cat}`);
    let data = await res.json();
    displayMealsList(data.meals.slice(0, 20));
}

/* ===================== AREA ===================== */
async function getArea() {
    let res = await fetch(`https://www.themealdb.com/api/json/v1/1/list.php?a=list`);
    let data = await res.json();
    displayArea(data.meals);
}
function displayArea(arr) {
    let cartona = "";
    arr.forEach(a => {
        cartona += `<div onclick="getAreaMeals('${a.strArea}')" class="col-md-3 text-center p-4">
            <i class="fa-solid fa-house-laptop fa-3x mb-2"></i>
            <h3>${a.strArea}</h3>
        </div>`;
    });
    displayMeals.innerHTML = cartona;
    document.getElementById("searchArea").innerHTML = "";
}
async function getAreaMeals(area) {
    let res = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?a=${area}`);
    let data = await res.json();
    displayMealsList(data.meals.slice(0, 20));
}

/* ===================== INGREDIENTS ===================== */
async function getIngredients() {
    let res = await fetch(`https://www.themealdb.com/api/json/v1/1/list.php?i=list`);
    let data = await res.json();
    displayIngredients(data.meals.slice(0, 20));
}
function displayIngredients(arr) {
    let cartona = "";
    arr.forEach(ing => {
        cartona += `<div onclick="getIngredientMeals('${ing.strIngredient}')" class="col-md-3 text-center p-3">
            <i class="fa-solid fa-bowl-food fa-3x mb-2"></i>
            <h4>${ing.strIngredient}</h4>
            <p>${ing.strDescription?.split(" ").slice(0, 10).join(" ")}</p>
        </div>`;
    });
    displayMeals.innerHTML = cartona;
    document.getElementById("searchArea").innerHTML = "";
}
async function getIngredientMeals(ing) {
    let res = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?i=${ing}`);
    let data = await res.json();
    displayMealsList(data.meals.slice(0, 20));
}

/* ===================== CONTACT ===================== */
function showContact() {
    displayMeals.innerHTML = `<div class="col-md-12 mt-5">
        <div class="row g-3">
            <div class="col-md-6">
                <input id="nameInput" onkeyup="validate()" type="text" class="form-control" placeholder="Name">
                <p id="nameMsg" class="invalid-msg">Invalid Name</p>
            </div>
            <div class="col-md-6">
                <input id="emailInput" onkeyup="validate()" type="email" class="form-control" placeholder="Email">
                <p id="emailMsg" class="invalid-msg">Invalid Email</p>
            </div>
            <div class="col-md-6">
                <input id="phoneInput" onkeyup="validate()" type="text" class="form-control" placeholder="Phone">
                <p id="phoneMsg" class="invalid-msg">Invalid Phone</p>
            </div>
            <div class="col-md-6">
                <input id="ageInput" onkeyup="validate()" type="number" class="form-control" placeholder="Age">
                <p id="ageMsg" class="invalid-msg">Invalid Age</p>
            </div>
            <div class="col-md-6">
                <input id="passInput" onkeyup="validate()" type="password" class="form-control" placeholder="Password">
                <p id="passMsg" class="invalid-msg">Weak Password</p>
            </div>
            <div class="col-md-6">
                <input id="repassInput" onkeyup="validate()" type="password" class="form-control" placeholder="Re-enter Password">
                <p id="repassMsg" class="invalid-msg">Passwords Not Matching</p>
            </div>
            <div class="text-center mt-3">
                <button id="submitBtn" disabled class="btn btn-outline-warning">Submit</button>
            </div>
        </div>
    </div>`;
    document.getElementById("searchArea").innerHTML = "";
}

function validate() {
    let name = document.getElementById("nameInput").value;
    let email = document.getElementById("emailInput").value;
    let phone = document.getElementById("phoneInput").value;
    let age = document.getElementById("ageInput").value;
    let pass = document.getElementById("passInput").value;
    let repass = document.getElementById("repassInput").value;

    let validName  = /^[A-Za-z ]+$/.test(name);
    let validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    let validPhone =/^01[0125][0-9]{8}$/.test(phone);
    let validAge   = age >= 1 && age <= 120;
    let validPass  = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/.test(pass);
    let validRePass= pass === repass;

    document.getElementById("nameMsg").style.display   = validName  ? "none" : "block";
    document.getElementById("emailMsg").style.display  = validEmail ? "none" : "block";
    document.getElementById("phoneMsg").style.display  = validPhone ? "none" : "block";
    document.getElementById("ageMsg").style.display    = validAge   ? "none" : "block";
    document.getElementById("passMsg").style.display   = validPass  ? "none" : "block";
    document.getElementById("repassMsg").style.display = validRePass? "none" : "block";

    document.getElementById("submitBtn").disabled = !(validName && validEmail && validPhone && validAge && validPass && validRePass);
}
