import AbstractView from "../utils/AbstractDataFetcher.js";

export default class extends AbstractView {

    constructor() {
        super();
        this.setTitle("Salary");
    }

    async getHTML() {
        return `
            <section class="description">
              <p>
                Let’s first talk about when and how you’ll be paid.
              </p>
            </section>
            
            <section id="salary">
              <h2><span class="emoji">💰</span> SALARY</h2>
              <p>
                The way we calculate the pay is 140kr/h, however you earn based on the number of packages you deliver.
              </p>
              <p>
                The <strong>faster</strong> you work, the <strong>more</strong> packages you will get, and the <strong>more</strong> you make!
              </p>
              <p>
                You can check your salary from the <a href="https://driver.burd.dk/salary" target="_blank">Burd Driver Portal</a>.
              </p>
            </section>
            
            <section id="beginners">
              <h2><span class="emoji">🆕</span> BEGINNERS</h2>
              <p>
                As a beginner, for the first months you will likely earn less, but don’t worry, as soon as you start working faster you will be able to earn more than 140kr/h. Depending on your pace, it can take up to 1-2 months.
              </p>
            </section>
            
            <section id="paid-for-packing">
              <h2><span class="emoji">📦</span> PAID FOR PACKING</h2>
              <p>
                You will also get paid for packing at the meeting spot. You are being paid <strong>14 seconds</strong> per package, and the more packages you have, the more you will get paid for.
              </p>
            </section>
            
            <section id="extra-pay">
              <h2><span class="emoji">🥖</span> EXTRA PAY</h2>
              <p>
                You will earn extra when working on <strong>Sundays</strong> or <strong>holidays</strong>. On holidays, it’s usually 15kr/h extra.
              </p>
            </section>
            
            <section id="compensation">
              <h2><span class="emoji">🤝</span> COMPENSATION</h2>
              <p>
                If you had issues on your route, you can <a href="https://burddelivery.typeform.com/to/hUMPl1bO" target="_blank">Request Compensation</a> via the <a href="https://driver.burd.dk/salary" target="_blank">Burd Driver Portal</a>. Issues can, for instance, be road work or address issues.
              </p>
            </section>
        `;

    }

}