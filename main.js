const div = document.querySelector('.div');

const API = "https://dummyjson.com/quotes";
let quotes = []

async function getQuotes() {
    try {
    const response = await fetch(API)
    const data = await response.json()
    quotes = data.quotes
    renderQuotes()

    } catch (error) {
    console.error("error");
            
    }
}

function renderQuotes() {
    quotes.forEach(()=>{
        div.innerHTML = '';
        const randomIndex = Math.floor(Math.random() * quotes.length);
        const randomQuote = quotes[randomIndex];

        const h3 = document.createElement('h3');
        const p = document.createElement('p');
        const button = document.createElement('button');

        button.classList.add('btn');


        h3.textContent = randomQuote.quote;
        p.textContent = randomQuote.author;
        button.textContent = "Change quote";

        button.onclick = ()=>{
            renderQuotes();
        }

        div.append(h3, p, button)
    })
}

getQuotes();