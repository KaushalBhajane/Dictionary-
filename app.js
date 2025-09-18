let searchBtn = document.querySelector('.search-btn');
let inputBox = document.querySelector('.input-box');
let wordDetails = document.querySelector('.word-details');
let errorDetails = document.querySelector('.error-details');

async function checkMeaning(word) {
    const url = `https://api.dictionaryapi.dev/api/v2/entries/en/${word}`;
    try {
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("Word not found");
        }

        const data = await response.json();

        // Clear previous result
        wordDetails.innerHTML = "";
        errorDetails.innerText = "";

        // ✅ Access the first meaning → first definition
        const word = data[0].word;
        const firstMeaning = data[0].meanings[0].definitions[0].definition;
        const partOfSpeech = data[0].meanings[0].partOfSpeech;
        // Display inside the div
        wordDetails.innerHTML = `<p>Word : ${word}</p>
                                 <p>Part of Speech : ${partOfSpeech}</p>
                                 <p>Meaning : ${firstMeaning}</p>`;
        

    } catch (error) {
        console.error(error);
        wordDetails.innerHTML = "";
        errorDetails.textContent = "❌ No definition found. Please try another word.";
    }
}
 

searchBtn.addEventListener('click', () => {
    const word = inputBox.value.trim();
    if(word) {
        checkMeaning(word);
    }
    else {
        alert('Please enter word');
    }
})