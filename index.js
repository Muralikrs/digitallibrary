// =============================
// HTML ELEMENTS
// =============================

const grid = document.getElementById("bookgrid");
const search = document.getElementById("search");

let books = [];

// =============================
// LOAD JSON
// =============================

fetch("./index.json")
    .then(response => response.json())
    .then(data => {

        books = data;
        displayBooks(books);

    })
    .catch(error => {

        console.error("Error loading JSON:", error);

    });

    const categoryButtons = document.querySelectorAll(".booktype");

categoryButtons.forEach(button => {

    button.addEventListener("click", () => {

        const type = button.dataset.type;

        if(type === "All Books"){

            displayBooks(books);

        }else{

            const filtered = books.filter(book => book.type === type);

            displayBooks(filtered);

        }

    });

});

// =============================
// DISPLAY BOOKS
// =============================

function displayBooks(bookArray) {

    grid.innerHTML = "";

    bookArray.forEach(book => {

        grid.innerHTML += `
        
        <div class="card" onclick="openBook('${book.name}')">

            <div class="cardimg">
                <img src="./bookimg/${book.name}.jpg" alt="${book.name}">
            </div>

            <div class="carddata">

                <h4 class="bookname">
                    ${book.name}
                </h4>

                <p class="author">
                    ${book.author}
                </p>

            </div>

        </div>

        `;

    });

}

// =============================
// OPEN PDF
// =============================

function openBook(name){

    window.open(`./bookfiles/${name}.pdf`, "_blank");

}

// =============================
// SEARCH
// =============================

search.addEventListener("input", function(){

    const text = search.value.toLowerCase();

    const filtered = books.filter(book =>

        book.name.toLowerCase().includes(text) ||

        book.author.toLowerCase().includes(text)

    );

    displayBooks(filtered);

});