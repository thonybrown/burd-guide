import AbstractView from "../utils/AbstractDataFetcher.js";

export default class extends AbstractView {

    constructor() {
        super();
        this.setTitle("Ending Your Shift");
    }

    async getHTML() {
        return `
            <section class="description">
              <p>
                You’ve made it through the deliveries! Now it’s time to wrap things up.
              </p>
            </section>
            
            <section id="leftover-packages">
              <h2><span class="emoji">📦</span> LEFTOVER PACKAGES</h2>
              <p>
                If you have any leftover packages from your shift that you couldn’t deliver, place them in the metal cage of the terminal, as shown in the gif:
              </p>
              <p><em>(Todo, show the gif of placing a parcel)</em></p>
            </section>
            
            <section id="parking">
              <h2><span class="emoji">🚲</span> PARKING</h2>
              <p>
                We always park our bikes going in reverse. It’s to leave more space and make it easier to access it on your next shift.
              </p>
              <p>
                As a team we also want to be considerate of others by leaving as much room as possible for them to park their bike after you. If there is no room, you can leave it outside the terminal.
              </p>
            </section>
            
            <section id="charging">
              <h2><span class="emoji">🪫</span> CHARGING</h2>
              <p>
                Don’t forget to unplug the battery connector from the battery and connect it with the charger. Once it starts charging, you should hear the fan noise and the power supply indicating red.
              </p>
            </section>
            
            <section id="lock-the-door">
              <h2><span class="emoji">🚪</span> LOCK THE DOOR</h2>
              <p>
                Also don’t forget to lock the door unless you see someone is coming.
              </p>
            </section>
            
            <section id="complete-the-form">
              <h2><span class="emoji">✅</span> COMPLETE THE FORM</h2>
              <p>
                After leaving the parking lot, it is required that you to complete the 15-second bike check form. This will reduce the amount of faulty bikes as the mechanic will get notified. You will get it sent with an SMS before your shift, but you can also click 
                <a href="https://burddelivery.typeform.com/Cargobike" target="_blank">here</a>.
              </p>
            </section>

        `;

    }

}