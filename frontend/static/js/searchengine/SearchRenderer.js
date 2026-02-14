import SearchEngine from "./SearchEngine.js";
import Utils from "../utils/Utils.js";

export default class SearchRenderer {

    constructor(inputElementId) {
        //The engine for it to
        this.searchEngine = new SearchEngine();

        //Registers an input from an element id search-input
        this.input = document.getElementById(inputElementId);

        //Init function to register the events
        this.init();
    }

    // Method to initialize the input and click listeners
    init() {
        const input = this.input;
        let results = [];

        //If text is being inserted to the input
        this.input.addEventListener("input", event => {
            if (input.value.trim().length === 0) this.clearResults();
            //Placeholder for testing
            this.renderResults(this.searchEngine.search(input.value))

            const clickedElement = event.target;
            if (clickedElement.tagName === 'A') {
                // If it's an anchor tag, allow the default behavior (open the link)
                return;
            }


        });


        //Override enter key functionality
        this.input.addEventListener('keydown', e => {

            if (input.value.trim().length === 0) return;

            if (e.key === 'Enter') {
                e.preventDefault();
                input.blur();
            }
        })

        //If the input field is being clicked
        this.input.addEventListener('mousedown', (e) => {
            if (input.value.trim().length === 0) return;

            if(!document.getElementById("search-results")) {
                this.renderResults(this.searchEngine.search(input.value))
                console.log("Rendering a result");
            }

            const clickedElement = e.target;
            if (clickedElement.tagName === 'A') {
                // If it's an anchor tag, allow the default behavior (open the link)
                return;
            }

            // If input is not focused, focus it and wait for next event
            if (document.activeElement !== input) {
                input.focus();
                //input.select();
                //e.preventDefault();
            }
            //Next event

        });

        //If outside the input field is clicked
        /*document.addEventListener('mousedown', e => {

            if (!input.contains(e.target)) {
                input.blur();
                this.clearResults();
            }

            const clickedElement = e.target;
            if (clickedElement.tagName === 'A') {
                // If it's an anchor tag, allow the default behavior (open the link)
                return;
            }

        })*/

    }

    // Method to provide the data array to the search engine
    setData(haystack) {
        this.searchEngine.setData(haystack);
    }

    getData() {
        return this.searchEngine.getData();
    }

    // Method to display the search results in the UI
    renderResults(data) {
        const input = this.input;
        if (input.value.trim().length === 0) return;

        //Before anything, it clears the search suggestions
        this.clearResults();

        //Display elements, id/class for search-block and search-results
        const searchBlock = document.getElementById("search-block");
        const searchResults = document.createElement('div');
        searchResults.className = 'search-results';
        searchResults.setAttribute('id', 'search-results');

        let html = '';

        const {results, ranges, pages, ids, pageURL} = data;

        //Results dont have classes or ids
        results.forEach((result, index) => {

            const inputString = uFuzzy.highlight(result, ranges[index]);

            // Use the regex to split by commas
            const parts = inputString.split(/(?<=\S),(?=\S)/);
            let [title, text] = parts;

            let page = pages[index];
            let sectionId = ids[index]
            let url = pageURL[index]
            const queryURL = '/' + url + '?section=' + sectionId;

            html +=
                `
                <div class="content">
                    <a href="${queryURL}" id="${sectionId}"> 
                    <h2 class="page-name">@ ➡ ${page}</h2>
                       ${Utils.title(title)}
                       <div class="content-text">${Utils.text(text)}</div>
                    </a>
                </div>   
`
        });

        searchResults.innerHTML = html;
        searchBlock.appendChild(searchResults);

    }

        // Method to remove the suggestion list from the UI
    clearResults() {
        const existingResult = document.getElementById("search-results");
        if (existingResult)
                 existingResult.remove();
    }
}