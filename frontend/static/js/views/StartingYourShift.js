import AbstractView from "../utils/AbstractDataFetcher.js";

export default class extends AbstractView {

    constructor() {
        super();
        this.setTitle("Starting your Shift");
    }

    async getHTML() {
        return `
            <section class="description">
              <p>
                Before you start your day, here are a few things you should check.
              </p>
            </section>
            
            <section id="uniform">
              <h2><span class="emoji">👕</span> UNIFORM</h2>
              <p>
                We <strong>expect</strong> that you wear a vest. We also recommend wearing sneakers, and dark comfortable clothing that you don’t mind dirtying.
              </p>
            </section>
            
            <section id="getting-started">
              <h2><span class="emoji">🔋</span> GETTING STARTED</h2>
              <p>
                Unplug the battery charging cable. Then pull the bike out from the terminal and plug in the battery connector. After that, hold down Ⓜ️ button on the controller to power up the bike.
              </p>
            </section>
            
            <section id="quick-check-on-the-bike">
              <h2><span class="emoji">🚲</span> QUICK CHECK ON THE BIKE</h2>
              <p>Before you start moving to the meeting place, you want to have a quick peek at the bike if everything is working:</p>
              <ul>
                <li>Check if there is resistance when pedaling, if not then the chain is off and will be fixed by the mechanic in a couple of days.</li>
                <li>Make sure that the phone holder is not loose and working properly.</li>
                <li>Check if the bike has a USB port on the bottom edge of the display in case your phone needs one, as some of the bikes may not have it.</li>
              </ul>
            </section>
            
            <section id="lock-the-door">
              <h2><span class="emoji">🚪</span> LOCK THE DOOR</h2>
              <p>
                Also don’t forget to close the door unless you see someone is coming. And off you go!
              </p>
            </section>

        `;

    }

}