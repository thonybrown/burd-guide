import AbstractView from "../utils/AbstractDataFetcher.js";

export default class extends AbstractView {

    constructor() {
        super();
        this.setTitle("Shifts");
    }

    async getHTML() {
        return `
            <section class="description">
              <p>
                Let’s talk about when you’ll be working.
              </p>
            </section>
            
            <section id="schedule">
              <h2><span class="emoji">📅</span> SCHEDULE</h2>
              <p>
                You're expected to work at least 1 shift per week, with a maximum of 4. Extra shifts can be requested through the 
                <a href="https://driver.burd.dk/mynextshifts" target="_blank">Driver Portal</a>.
              </p>
              <p>
                You get to choose your shifts, but once set, they’re fixed—so be sure to stick to your schedule and remember the meeting times.
              </p>
            </section>
            
            <section id="meeting-times">
              <h2><span class="emoji">🕒</span> MEETING TIMES</h2>
              <ul>
                <li>Mondays: 18:40</li>
                <li>Tuesday - Friday: 18:30</li>
                <li>Sundays: 17:30</li>
              </ul>
            </section>
            
            <section id="ending-time">
              <h2><span class="emoji">🌙</span> ENDING TIME</h2>
              <p>
                We are allowed to deliver until 22:30.
              </p>
            </section>
            
            <section id="sick-days">
              <h2><span class="emoji">🤒</span> SICK DAYS</h2>
              <p>
                If you’re feeling unwell, it is important to let us know before 12:00 on the day that you can’t work by emailing 
                <a href="mailto:bud@burd.dk">bud@burd.dk</a>. Don’t forget to notify us again when you’re ready to get back on the road!
              </p>
            </section>
            
            <section id="insurance">
              <h2><span class="emoji">⚖️</span> INSURANCE</h2>
              <p>
                All accidents during work will be covered by the insurance.
              </p>
            </section>

        `;

    }

}