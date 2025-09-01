import AbstractView from "./AbstractDataFetcher.js";
import {marked} from "https://cdn.jsdelivr.net/npm/marked/lib/marked.esm.js";

export default class extends AbstractView {


    constructor(jsonURL) {
        super();
        this.jsonURL = jsonURL;
    }


    async fetchData() {


        const request = new Request(this.jsonURL);

        //Requests for json data using fetch function
        const response = await fetch(request);

        if (!response.ok) {
            console.error("Failed to load JSON:", response.statusText);
            //Return null if failed
            return null;
        }

        //Retrieve data as json
        return await response.json();
    }

    loadData(object) {

        //Creating an instance for grapheme segment. By setting the granularity option to deal with emoji graphemes
        const segment = new Intl.Segmenter("segment", {granularity: "grapheme"});

        //Will be used for the text content later on for json values.
        function getGraphemeCluster(text) {

            //Iterates through the given parameter string to look for grapheme clusters.
            // And calls the iterator method to have access to some functions later on
            const iterator = segment.segment(text)[Symbol.iterator]();

            //Gets the emoji from the given
            const cluster = iterator.next();

            //If cluster doesnt have any value, return empty string, otherwise return the cluster value.
            return cluster.done ? "" : cluster.value.segment;
        }

        const sections = object.sections;
        const description = object.description;
        let html = "";

        html +=
            `
            <section class="description">
                <p>${description}</p>
            </section>
            `
        sections.forEach(section => {
            const sectionId = section.id;
            const title = section.title;
            const type = section.type;

            const firstEmoji = getGraphemeCluster(title);
            const restOfTitle = title.slice(firstEmoji.length);

            let paragraphs = "";
            let contentType = "";

            switch (type) {
                case "carousel":

                    let currentIndex = 0;
                    const carousel = document.getElementById('carousel');

                    const items = section.items;
                    // Dynamically create slides and add to DOM
                    items.forEach((item, index) => {
                        const slide = document.createElement('div');
                        slide.classList.add('carousel-slide');
                        slide.setAttribute('data-index', index);

                        slide.innerHTML = `
                            <img src="${item.image}" alt="${item.title}" />
                            <h2>${item.title}</h2>
                            <p>${item.text}</p>
                        `;

                        carousel.appendChild(slide);
                    });

                    // Show first slide initially
                    function showSlide(index) {
                    const slides = document.querySelectorAll('.carousel-slide');
                        if (index < slides.length) {
                            slides[index].classList.add('seen');
                        }
                    }

                    document.getElementById('next').addEventListener('click', () => {
                        showSlide(currentIndex);
                        currentIndex++;
                    });

                    break;
                default:
                    const body = section.body;
                    //Separates the text content from JSON commas with each having their own <p> tag for better text formatting.

                    body.forEach(body => {
                        paragraphs += "<p>" + marked(body) + "</p>";
                    });

                    contentType =  paragraphs;
            }
            html +=
                `
                    <section id="${sectionId}" tabindex="-1">
                        <h2><span class="emoji">${firstEmoji}</span>${restOfTitle}</h2>
                        ${contentType}
                    </section>
                `
        });
        return html;
    }

    async getHTML() {
        const data = await this.fetchData();
        if (data?.page) this.setTitle(data.page);
        return this.loadData(data);
    }

}