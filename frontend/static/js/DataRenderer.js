import DataFetcher from './DataFetcher.js';
import Utils from './utils/Utils.js';

export default class DataRenderer {

    constructor(jsonURL) {
        this.jsonFetcher = new DataFetcher(jsonURL);
    }

    setTitle(title) {
        document.title = title;
        document.getElementById("page-title").textContent = title;
    }

    renderStrategies = {

        default: (section) => {
            const sectionEl = document.createElement('section');
            sectionEl.id = section.id; sectionEl.setAttribute('tabindex', -1);

            sectionEl.innerHTML = `
            
            ${Utils.title(section.title)}
            ${Utils.text(section.body.join('\n\n'))}
            
            `;
            return sectionEl;
        },

        carousel: (section) => {
            let currentSlideIndex = 0;
            const totalSlideIndex = section.items.length;

            const sectionEl = document.createElement('section');
            sectionEl.innerHTML = Utils.title(section.title);
            sectionEl.id = section.id;
            sectionEl.setAttribute("tabindex",-1)

            // Carousel container
            const slide = document.createElement('div');
            slide.classList.add('slide');

            // Track (all slides inside here)
            const track = document.createElement('div');
            track.classList.add('carousel-track');

            // Slides
            section.items.forEach((item) => {
                const slideItem = document.createElement('div');
                slideItem.classList.add('carousel-slide');

                slideItem.innerHTML = '';

                const textDiv = document.createElement('div');
                textDiv.className = 'slide-text';
                textDiv.innerHTML = Utils.text(item.body.join('\n\n'));
                slideItem.appendChild(textDiv);

                if (item.image) {
                    const imageDiv = document.createElement('div');
                    imageDiv.className = 'slide-image';

                    const img = document.createElement('img');
                    img.src = item.image;

                    imageDiv.appendChild(img);
                    slideItem.appendChild(imageDiv);
                }

                track.appendChild(slideItem);
            });

            // Progress bar
            const slideProgress = document.createElement('div');
            slideProgress.classList.add('slide-progress');
            section.items.forEach((_, index) => {
                const span = document.createElement('span');
                span.classList.toggle('seen', index === 0);
                slideProgress.appendChild(span);
            });

            // Buttons
            const backButton = document.createElement('button');
            backButton.classList.add('back-button');
            backButton.innerText = '<';

            const nextButton = document.createElement('button');
            nextButton.classList.add('next-button');
            nextButton.innerText = '>';

            // Navigation handler
            const updateSlidePosition = () => {
                const offset = -100 * currentSlideIndex;
                track.style.transform = `translateX(${offset}%)`;

                // Update progress bar
                const spans = slideProgress.querySelectorAll('span');
                spans.forEach((s, i) => {
                    s.classList.toggle('seen', i <= currentSlideIndex);
                });

                // Button states
                backButton.disabled = currentSlideIndex === 0;
                nextButton.disabled = currentSlideIndex === totalSlideIndex - 1;
            };

            nextButton.onclick = () => {
                if (currentSlideIndex < totalSlideIndex - 1) {
                    currentSlideIndex += 1;
                    updateSlidePosition();
                }
            };

            backButton.onclick = () => {
                if (currentSlideIndex > 0) {
                    currentSlideIndex -= 1;
                    updateSlidePosition();
                }
            };

            // Initial styles and DOM setup
            slide.appendChild(track);
            sectionEl.appendChild(slide);
            sectionEl.appendChild(slideProgress);
            sectionEl.appendChild(backButton);
            sectionEl.appendChild(nextButton);

            // Initialize position
            updateSlidePosition();

            return sectionEl;
        }

    };

    sleep(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }


    async getHTML(targetSelector = '#app') {
        const data = await this.jsonFetcher.fetchData();
        if (!data) return;
        this.setTitle(data.page);

        const container = document.querySelector(targetSelector);
        container.innerHTML = '';
        const descriptionEl = document.createElement('section');
        descriptionEl.classList.add('description');
        container.appendChild(descriptionEl);

        //Animation
        const cursor = document.createElement('span');
        cursor.id = 'cursor';
        cursor.textContent = '_';

        const description = data.description;
        descriptionEl.textContent = ''; // start empty
        descriptionEl.appendChild(cursor);


        const writer = async () => {
            for (let i = 0; i < description.length; i++) {
                const typewriterEl = document.createElement('span');
                typewriterEl.classList.add('typewriter');
                typewriterEl.textContent = description.charAt(i);
                descriptionEl.insertBefore(typewriterEl, cursor);
                await this.sleep(15);
            }
        };
        writer();

        data.sections.forEach(section => {
            const type = section.type || 'default';
            const renderFn = this.renderStrategies[type] || this.renderStrategies.default;
            const sectionEl = renderFn(section);
            container.appendChild(sectionEl);
        });

        return container;
    }
}
