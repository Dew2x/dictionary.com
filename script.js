const url = "https://api.dictionaryapi.dev/api/v2/entries/en/";
const resultDiv = document.getElementById("result");
const searchBtn = document.getElementById("search-btn");
const inputField = document.getElementById("inp-word");

searchBtn.addEventListener("click", fetchApi);
// Also allow searching when the user presses Enter in the input field
inputField.addEventListener("keyup", (e) => {
    if (e.key === "Enter") {
        fetchApi();
    }
});

function fetchApi() {
    let inpWord = inputField.value.trim();

    if (inpWord === "") {
        resultDiv.innerHTML = `<p class="error">Please enter a word to search.</p>`;
        return;
    }

    // Clear previous results and show loading message
    resultDiv.innerHTML = `<p class="info">Searching for "${inpWord}"...</p>`;

    fetch(`${url}${inpWord}`)
        .then((response) => response.json())
        .then((data) => {
            // Check if the API returned an error (e.g., word not found)
            if (data.title || data.message) {
                resultDiv.innerHTML = `<p class="error">Couldn't find the word: "${inpWord}"</p>`;
                return;
            }
            
            // Assuming the word is found, process the first entry
            displayResult(data[0]);
        })
        .catch(() => {
            resultDiv.innerHTML = `<p class="error">An error occurred while fetching data. Please try again.</p>`;
        });
}

function displayResult(data) {
    const word = data.word;
    const phonetic = data.phonetic || '';
    const meanings = data.meanings;

    let html = `<div class="word-details">${word}<span>${phonetic}</span></div>`;
    
    // Iterate through all parts of speech (meanings)
    meanings.forEach(meaning => {
        const partOfSpeech = meaning.partOfSpeech;
        const definitions = meaning.definitions;

        html += `
            <h3>${partOfSpeech}</h3>
            <div class="details">
                <p>Definition(s):</p>
            </div>
            <ol class="definition-list">
        `;

        // Iterate through all definitions for this part of speech
        definitions.slice(0, 3).forEach(def => { // Show up to 3 definitions
            html += `<li>${def.definition}</li>`;
        });

        html += `</ol>`;

        // Add an example if available for the first definition
        if (definitions[0] && definitions[0].example) {
            html += `<p><strong>Example:</strong> ${definitions[0].example}</p>`;
        }
    });

    resultDiv.innerHTML = html;
}