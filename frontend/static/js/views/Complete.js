import AbstractView from "../utils/AbstractDataFetcher.js";

export default class extends AbstractView {

    constructor() {
        super();
        this.setTitle("Well Done!");
    }

    async getHTML() {
        return `
            <section class="description">
              <p>
                Well done! You have completed our online guide! What steps should you take next?
              </p>
            </section>
            
            <section id="first-shift">
              <h2><span class="emoji">🚴</span> FIRST SHIFT</h2>
              <p>
                After you have done our <strong>introduction</strong> and went over this <strong>guide</strong>, you have to let us know that you would like to work by emailing 
                <a href="mailto:sami@burd.dk">sami@burd.dk</a>.
              </p>
              <p>
                You will be receiving details about your <strong>first shift</strong> and <strong>Salto digital key</strong>. Make sure that this is properly addressed and you have the key in your phone before you access the basement floor.
              </p>
              <p>
                You can find more details 
                <a href="/details" data-link>here</a>.
              </p>
            </section>
            
            <section id="after-your-first-shift">
              <h2><span class="emoji">📧</span> AFTER YOUR FIRST SHIFT</h2>
              <p>
                After giving it a try to see if the job is for you, we will send you an email about the fixed days you can choose to work with.
              </p>
            </section>
            
            <section id="guidebook">
              <h2><span class="emoji">📖</span> GUIDEBOOK</h2>
              <p>
                Don’t hesitate to return to the guide whenever you need a refresher on a certain topic or details, these will always be updated when something changes and will stay here forever.
              </p>
            </section>
            
            <section id="don't-sweat-the-details">
              <h2><span class="emoji">😓</span> DON’T SWEAT THE DETAILS</h2>
              <p>
                Do not worry much about the details, give them some 🍿 and let them sit at the back of your head. It is your attitude that helps you to grow the most and overall as a person.
              </p>
              <p>
                Remember, what matters the most here is experience — you will get good at it at your own pace. And our experienced fellow bikers are always there to help you out and share their experiences!
              </p>
            </section>
            
            <section id="best-of-luck">
              <h2><span class="emoji">🕊️</span> BEST OF LUCK</h2>
              <p>
                Best of luck on your first shift and keep smiling!
              </p>
              <p>
                As the creator of this guide, I will also root for you.
              </p>
              <p>
                And remember to treat others with respect, kindness and always be ready to help out just like you'd want in return. See if you can say hello to one of your fellow bikers.
              </p>
            </section>

        `;

    }

}