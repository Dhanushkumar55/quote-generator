/* =====================================================
                    QUOTE DATABASE
===================================================== */

const quotes = [

    {
        text:
            "The future depends on what you do today.",

        author:
            "Mahatma Gandhi",

        category:
            "motivation",

        image:
            "gan.jpg",

        born:
            "2 October 1869",

        nationality:
            "Indian",

        profession:
            "Lawyer & Leader",

        knownFor:
            "Nonviolence",

        description:
            "Mahatma Gandhi was an Indian lawyer and anti-colonial nationalist who became an important leader of India's independence movement."
    },


    {
        text:
            "Believe you can and you're halfway there.",

        author:
            "Theodore Roosevelt",

        category:
            "motivation",

        image:
            "theodre roos.jpg",

        born:
            "27 October 1858",

        nationality:
            "American",

        profession:
            "President & Writer",

        knownFor:
            "Leadership",

        description:
            "Theodore Roosevelt was an American politician, writer and conservationist who served as the 26th President of the United States."
    },


    {
        text:
            "Success is not final, failure is not fatal.",

        author:
            "Winston Churchill",

        category:
            "success",

        image:
            "winston.jpg",

        born:
            "30 November 1874",

        nationality:
            "British",

        profession:
            "Politician & Writer",

        knownFor:
            "Leadership",

        description:
            "Winston Churchill was a British politician, writer and statesman who served as Prime Minister of the United Kingdom."
    },


    {
        text:
            "The secret of getting ahead is getting started.",

        author:
            "Mark Twain",

        category:
            "success",

        image:
            "mark tw.webp",

        born:
            "30 November 1835",

        nationality:
            "American",

        profession:
            "Writer",

        knownFor:
            "Literature",

        description:
            "Mark Twain was an American writer and humorist known for his influential works of American literature."
    },


    {
        text:
            "Life is really simple, but we insist on making it complicated.",

        author:
            "Confucius",

        category:
            "life",

        image:
            "confucious.jpg",

        born:
            "551 BC",

        nationality:
            "Chinese",

        profession:
            "Philosopher",

        knownFor:
            "Philosophy",

        description:
            "Confucius was an influential Chinese philosopher and teacher whose ideas shaped East Asian philosophy and culture."
    },


    {
        text:
            "Wherever you go, go with all your heart.",

        author:
            "Confucius",

        category:
            "wisdom",

        image:
            "confucius.jpg",

        born:
            "551 BC",

        nationality:
            "Chinese",

        profession:
            "Philosopher",

        knownFor:
            "Confucian Philosophy",

        description:
            "Confucius emphasized education, personal development, ethical behavior and social responsibility."
    },


    {
        text:
            "Where there is love there is life.",

        author:
            "Mahatma Gandhi",

        category:
            "love",

        image:
            "gan.jpg",

        born:
            "2 October 1869",

        nationality:
            "Indian",

        profession:
            "Lawyer & Leader",

        knownFor:
            "Nonviolence",

        description:
            "Gandhi's philosophy emphasized truth, nonviolence, compassion and peaceful resistance."
    },


    {
        text:
            "Love is composed of a single soul inhabiting two bodies.",

        author:
            "Aristotle",

        category:
            "love",

        image:
            "aris.jpg",

        born:
            "384 BC",

        nationality:
            "Greek",

        profession:
            "Philosopher",

        knownFor:
            "Philosophy",

        description:
            "Aristotle was an ancient Greek philosopher whose work influenced philosophy, science, politics and ethics."
    },


    {
        text:
            "Knowing yourself is the beginning of all wisdom.",

        author:
            "Aristotle",

        category:
            "wisdom",

        image:
            "aris.jpg",

        born:
            "384 BC",

        nationality:
            "Greek",

        profession:
            "Philosopher",

        knownFor:
            "Western Philosophy",

        description:
            "Aristotle developed influential ideas in logic, ethics, metaphysics, politics, biology and many other fields."
    },


    {
        text:
            "The best thing to hold onto in life is each other.",

        author:
            "Audrey Hepburn",

        category:
            "love",

        image:
            "audrey hep.jpg",

        born:
            "4 May 1929",

        nationality:
            "British",

        profession:
            "Actress & Humanitarian",

        knownFor:
            "Cinema & Humanitarian Work",

        description:
            "Audrey Hepburn was a British actress and humanitarian recognized for her film career and humanitarian work."
    },


    {
        text:
            "The only true wisdom is in knowing you know nothing.",

        author:
            "Socrates",

        category:
            "wisdom",

        image:
            "mark tw.webp",

        born:
            "470 BC",

        nationality:
            "Greek",

        profession:
            "Philosopher",

        knownFor:
            "Socratic Method",

        description:
            "Socrates was an ancient Greek philosopher known for his questioning method and influence on Western philosophy."
    },


    {
        text:
            "I have not failed. I've just found ways that won't work.",

        author:
            "Thomas Edison",

        category:
            "motivation",

        image:
            "thomos ae.jpg",

        born:
            "11 February 1847",

        nationality:
            "American",

        profession:
            "Inventor",

        knownFor:
            "Inventions",

        description:
            "Thomas Edison was an American inventor and businessman associated with numerous innovations and inventions."
    },


    {
        text:
            "Code is like humor. When you have to explain it, it's bad.",

        author:
            "Cory House",

        category:
            "programming",

        image:
            "cory house.jpg",

        born:
            "Modern Era",

        nationality:
            "American",

        profession:
            "Software Developer",

        knownFor:
            "Software Development",

        description:
            "Cory House is known for writing and speaking about software development, JavaScript and clean code."
    },


    {
        text:
            "First, solve the problem. Then, write the code.",

        author:
            "John Johnson",

        category:
            "programming",

        image:
            "jj.jpg",

        born:
            "Modern Era",

        nationality:
            "Unknown",

        profession:
            "Software Developer",

        knownFor:
            "Programming",

        description:
            "This quote emphasizes an important software engineering principle: understand and solve the problem before implementing the solution."
    }

];


/* =====================================================
                    ELEMENTS
===================================================== */

const quoteText =
    document.getElementById("quoteText");

const authorName =
    document.getElementById("authorName");

const authorImage =
    document.getElementById("authorImage");

const category =
    document.getElementById("category");

const quoteCard =
    document.getElementById("quoteCard");

const favoriteButton =
    document.getElementById("favoriteButton");

const newQuote =
    document.getElementById("newQuote");

const copyQuote =
    document.getElementById("copyQuote");

const shareQuote =
    document.getElementById("shareQuote");

const authorDetails =
    document.getElementById("authorDetails");

const favoriteCount =
    document.querySelector(".favorite-count");

const favoritesList =
    document.getElementById("favoritesList");

const historyList =
    document.getElementById("historyList");

const toast =
    document.getElementById("toast");

const toastMessage =
    document.getElementById("toastMessage");


/* =====================================================
                    MODAL ELEMENTS
===================================================== */

const authorModal =
    document.getElementById("authorModal");

const closeModal =
    document.getElementById("closeModal");

const modalAuthorImage =
    document.getElementById("modalAuthorImage");

const modalAuthorName =
    document.getElementById("modalAuthorName");

const modalCategory =
    document.getElementById("modalCategory");

const modalDescription =
    document.getElementById("modalDescription");

const modalBorn =
    document.getElementById("modalBorn");

const modalNationality =
    document.getElementById("modalNationality");

const modalProfession =
    document.getElementById("modalProfession");

const modalKnownFor =
    document.getElementById("modalKnownFor");

const modalQuote =
    document.getElementById("modalQuote");


/* =====================================================
                    VARIABLES
===================================================== */

let currentQuote = null;

let currentCategory = "all";


let favorites =
    JSON.parse(
        localStorage.getItem("quoteFavorites")
    ) || [];


let history =
    JSON.parse(
        localStorage.getItem("quoteHistory")
    ) || [];


/* =====================================================
                    CATEGORY ICONS
===================================================== */

const categoryIcons = {

    motivation: "🔥",

    success: "🏆",

    life: "🌱",

    love: "❤️",

    friendship: "🤝",

    wisdom: "🧠",

    funny: "😂",

    programming: "💻"

};


/* =====================================================
                    GET RANDOM QUOTE
===================================================== */

function getRandomQuote() {


    let available;


    if (currentCategory === "all") {

        available = quotes;

    } else {

        available =
            quotes.filter(
                quote =>
                    quote.category ===
                    currentCategory
            );

    }


    if (available.length === 0) {

        return quotes[0];

    }


    const random =
        Math.floor(
            Math.random() *
            available.length
        );


    return available[random];

}


/* =====================================================
                    DISPLAY QUOTE
===================================================== */

function displayQuote() {


    currentQuote =
        getRandomQuote();


    quoteText.textContent =
        `"${currentQuote.text}"`;


    authorName.textContent =
        currentQuote.author;


    authorImage.src =
        currentQuote.image;


    authorImage.alt =
        currentQuote.author;


    category.textContent =
        `${categoryIcons[currentQuote.category]}
         ${capitalize(currentQuote.category)}`;


    /* Animation */

    quoteCard.classList.remove(
        "change"
    );


    void quoteCard.offsetWidth;


    quoteCard.classList.add(
        "change"
    );


    updateFavoriteButton();


    addHistory(currentQuote);

}


/* =====================================================
                    CAPITALIZE
===================================================== */

function capitalize(text) {

    return text.charAt(0).toUpperCase()
        + text.slice(1);

}


/* =====================================================
                    NEW QUOTE
===================================================== */

newQuote.addEventListener(
    "click",
    displayQuote
);


/* =====================================================
                CATEGORY BUTTONS
===================================================== */

document
    .querySelectorAll("[data-category]")
    .forEach(button => {


        button.addEventListener(
            "click",
            () => {


                currentCategory =
                    button.dataset.category;


                displayQuote();


                showToast(
                    currentCategory === "all"
                    ? "Showing all quotes"
                    : `${capitalize(currentCategory)} journey selected`
                );


                /* Close mobile menu */

                document
                    .getElementById("navLinks")
                    .classList.remove("show");

            }
        );

    });


/* =====================================================
                    FAVORITES
===================================================== */

favoriteButton.addEventListener(
    "click",
    () => {


        if (!currentQuote)
            return;


        const exists =
            favorites.some(
                quote =>
                    quote.text ===
                    currentQuote.text
            );


        if (exists) {


            favorites =
                favorites.filter(
                    quote =>
                        quote.text !==
                        currentQuote.text
                );


            showToast(
                "Removed from favorites"
            );


        } else {


            favorites.push(
                currentQuote
            );


            showToast(
                "Added to favorites ❤️"
            );

        }


        saveFavorites();

        updateFavoriteButton();

        renderFavorites();

    }
);


/* =====================================================
                UPDATE FAVORITE BUTTON
===================================================== */

function updateFavoriteButton() {


    const exists =
        favorites.some(
            quote =>
                quote.text ===
                currentQuote?.text
        );


    if (exists) {


        favoriteButton.classList.add(
            "active"
        );


        favoriteButton.innerHTML =
            `<i class="ri-heart-fill"></i>`;


    } else {


        favoriteButton.classList.remove(
            "active"
        );


        favoriteButton.innerHTML =
            `<i class="ri-heart-line"></i>`;

    }


    favoriteCount.textContent =
        favorites.length;

}


/* =====================================================
                SAVE FAVORITES
===================================================== */

function saveFavorites() {

    localStorage.setItem(
        "quoteFavorites",
        JSON.stringify(favorites)
    );

}


/* =====================================================
                DISPLAY FAVORITES
===================================================== */

function renderFavorites() {


    if (favorites.length === 0) {


        favoritesList.innerHTML = `

            <div class="saved-item">

                <p>
                    ❤️ No favorite quotes yet.
                </p>

                <small>
                    Click the heart button
                    to save quotes.
                </small>

            </div>

        `;


        return;

    }


    favoritesList.innerHTML =
        favorites.map(
            quote => `

                <div class="saved-item">

                    <p>
                        "${quote.text}"
                    </p>

                    <small>

                        ${categoryIcons[
                            quote.category
                        ]}

                        ${quote.author}

                    </small>

                </div>

            `
        ).join("");

}


/* =====================================================
                    HISTORY
===================================================== */

function addHistory(quote) {


    history =
        history.filter(
            item =>
                item.text !==
                quote.text
        );


    history.unshift(
        quote
    );


    if (history.length > 10) {

        history.pop();

    }


    localStorage.setItem(
        "quoteHistory",
        JSON.stringify(history)
    );


    renderHistory();

}


/* =====================================================
                DISPLAY HISTORY
===================================================== */

function renderHistory() {


    if (history.length === 0) {


        historyList.innerHTML = `

            <div class="saved-item">

                <p>
                    📜 No quote history yet.
                </p>

            </div>

        `;


        return;

    }


    historyList.innerHTML =
        history.map(
            quote => `

                <div class="saved-item">

                    <p>
                        "${quote.text}"
                    </p>

                    <small>

                        ${categoryIcons[
                            quote.category
                        ]}

                        ${quote.author}

                    </small>

                </div>

            `
        ).join("");

}


/* =====================================================
                AUTHOR DETAILS BUTTON
===================================================== */

authorDetails.addEventListener(
    "click",
    openAuthorModal
);


/* =====================================================
                OPEN AUTHOR MODAL
===================================================== */

function openAuthorModal() {


    if (!currentQuote)
        return;


    modalAuthorImage.src =
        currentQuote.image;


    modalAuthorImage.alt =
        currentQuote.author;


    modalAuthorName.textContent =
        currentQuote.author;


    modalCategory.textContent =
        currentQuote.category
            .toUpperCase();


    modalDescription.textContent =
        currentQuote.description;


    modalBorn.textContent =
        currentQuote.born;


    modalNationality.textContent =
        currentQuote.nationality;


    modalProfession.textContent =
        currentQuote.profession;


    modalKnownFor.textContent =
        currentQuote.knownFor;


    modalQuote.textContent =
        `"${currentQuote.text}"`;


    authorModal.classList.add(
        "show"
    );

}


/* =====================================================
                CLOSE MODAL
===================================================== */

closeModal.addEventListener(
    "click",
    () => {

        authorModal.classList.remove(
            "show"
        );

    }
);


/* CLOSE WHEN CLICKING OUTSIDE */

authorModal.addEventListener(
    "click",
    event => {

        if (
            event.target ===
            authorModal
        ) {

            authorModal.classList.remove(
                "show"
            );

        }

    }
);


/* ESCAPE KEY */

document.addEventListener(
    "keydown",
    event => {

        if (
            event.key === "Escape"
        ) {

            authorModal.classList.remove(
                "show"
            );

        }

    }
);


/* =====================================================
                    COPY
===================================================== */

copyQuote.addEventListener(
    "click",
    async () => {


        if (!currentQuote)
            return;


        const text =

            `"${currentQuote.text}"
— ${currentQuote.author}`;


        try {


            await navigator
                .clipboard
                .writeText(text);


            showToast(
                "Quote copied! 📋"
            );


        } catch {


            showToast(
                "Copy failed"
            );

        }

    }
);


/* =====================================================
                    SHARE
===================================================== */

shareQuote.addEventListener(
    "click",
    async () => {


        if (!currentQuote)
            return;


        const text =

            `"${currentQuote.text}"
— ${currentQuote.author}`;


        if (
            navigator.share
        ) {


            try {


                await navigator.share({

                    title:
                        "QuoteJourney",

                    text:
                        text

                });


            } catch {

                console.log(
                    "Share cancelled"
                );

            }


        } else {


            await navigator
                .clipboard
                .writeText(text);


            showToast(
                "Quote copied for sharing!"
            );

        }

    }
);


/* =====================================================
                    TOAST
===================================================== */

function showToast(message) {


    toastMessage.textContent =
        message;


    toast.classList.add(
        "show"
    );


    setTimeout(
        () => {

            toast.classList.remove(
                "show"
            );

        },
        2500
    );

}


/* =====================================================
                    SEARCH
===================================================== */

const searchButton =
    document.getElementById(
        "searchButton"
    );


const searchPanel =
    document.getElementById(
        "searchPanel"
    );


const searchInput =
    document.getElementById(
        "searchInput"
    );


const closeSearch =
    document.getElementById(
        "closeSearch"
    );


searchButton.addEventListener(
    "click",
    () => {

        searchPanel.classList.add(
            "show"
        );

        searchInput.focus();

    }
);


closeSearch.addEventListener(
    "click",
    () => {

        searchPanel.classList.remove(
            "show"
        );

        searchInput.value = "";

    }
);


/* SEARCH */

searchInput.addEventListener(
    "input",
    () => {


        const value =
            searchInput.value
                .toLowerCase()
                .trim();


        if (!value)
            return;


        const result =
            quotes.find(
                quote =>

                    quote.text
                        .toLowerCase()
                        .includes(value)

                    ||

                    quote.author
                        .toLowerCase()
                        .includes(value)
            );


        if (result) {


            currentQuote =
                result;


            quoteText.textContent =
                `"${result.text}"`;


            authorName.textContent =
                result.author;


            authorImage.src =
                result.image;


            category.textContent =
                `${categoryIcons[result.category]}
                 ${capitalize(result.category)}`;


            updateFavoriteButton();

        }

    }
);


/* =====================================================
                DARK / LIGHT MODE
===================================================== */

const themeButton =
    document.getElementById(
        "themeButton"
    );


themeButton.addEventListener(
    "click",
    () => {


        document.body.classList.toggle(
            "light"
        );


        if (
            document.body.classList.contains(
                "light"
            )
        ) {


            themeButton.innerHTML =
                `<i class="ri-sun-line"></i>`;


        } else {


            themeButton.innerHTML =
                `<i class="ri-moon-line"></i>`;

        }

    }
);


/* =====================================================
                MOBILE MENU
===================================================== */

const mobileMenu =
    document.getElementById(
        "mobileMenu"
    );


const navLinks =
    document.getElementById(
        "navLinks"
    );


mobileMenu.addEventListener(
    "click",
    () => {

        navLinks.classList.toggle(
            "show"
        );

    }
);


/* =====================================================
                MOBILE JOURNEY
===================================================== */

const journeyButton =
    document.getElementById(
        "journeyButton"
    );


const journeyDropdown =
    document.querySelector(
        ".journey-dropdown"
    );


journeyButton.addEventListener(
    "click",
    () => {

        journeyDropdown.classList.toggle(
            "open"
        );

    }
);


/* =====================================================
                SPACE BAR
===================================================== */

document.addEventListener(
    "keydown",
    event => {


        if (
            event.code === "Space"

            &&

            document.activeElement.tagName
            !== "INPUT"

            &&

            !authorModal.classList.contains(
                "show"
            )
        ) {


            event.preventDefault();


            displayQuote();

        }

    }
);


/* =====================================================
                RANDOM BACKGROUND
===================================================== */

const backgrounds = [

    [
        "#06101d",
        "#103452"
    ],

    [
        "#12071f",
        "#35135a"
    ],

    [
        "#061d1b",
        "#0c4a43"
    ],

    [
        "#1c1004",
        "#4a2606"
    ],

    [
        "#07152e",
        "#193f68"
    ]

];


function randomBackground() {


    const selected =
        backgrounds[
            Math.floor(
                Math.random() *
                backgrounds.length
            )
        ];


    document.body.style.background = `

        radial-gradient(
            circle at 15% 15%,
            ${selected[1]},
            transparent 35%
        ),

        linear-gradient(
            135deg,
            ${selected[0]},
            #06101d
        )

    `;

}


/* =====================================================
                    INITIALIZE
===================================================== */

randomBackground();

displayQuote();

renderFavorites();

renderHistory();