import AbstractView from "../utils/AbstractDataFetcher.js";

export default class extends AbstractView {

    constructor() {
        super();
        this.setTitle("Packing");
    }

    async getHTML() {
        return `
            <section class="description">
              <p>
                Packing is a crucial part of the delivery process. Here's how to do it correctly.
              </p>
            </section>
            
            <section id="meeting-spot">
              <h2><span class="emoji">📍</span> MEETING SPOT</h2>
              <p>
                You first have to appear at the meeting spot, which is on the second floor of the parking basement. It is important that you arrive on time, meeting times can be seen 
                <a href="/shifts?section=meeting-times" data-link>here</a>.
              </p>
            </section>
            
            <section id="keep-a-marker-with-you">
              <h2><span class="emoji">🖊️</span> KEEP A MARKER WITH YOU</h2>
              <p>
                This is optional, however, you will see everybody using it to mark their packages with stop numbers.
              </p>
              <p>
                Here is what one of our bikers say: 🧍‍♂️ “A marker is a must, it makes the delivering process so much easier”.
              </p>
            </section>
            
            <section id="app-scanning-for-packing">
              <h2><span class="emoji">📱</span> APP SCANNING FOR PACKING</h2>
              <ul>
                <li>Walk to the entrance area to get an internet connection and wait for the cage number to appear. <em>(Todo: Where to find the spot to get internet connection)</em></li>
                <li>Always choose the “FAST” scanner button from your cage number screen. You only have to do it once.</li>
                <li>Avoid scanned packages resetting by pressing “Done with scanning” right after you have scanned all the packages.</li>
                <li><em>(Todo, I will be working on explaining the usage of the app with screenshots)</em></li>
              </ul>
            </section>
            
            <section id="package-placement">
              <h2><span class="emoji">📦</span> PACKAGE PLACEMENT</h2>
              <p><em>(Todo)</em></p>
            </section>
            
            <section id="support-team">
              <h2><h2><span class="emoji">☎️</span> SUPPORT TEAM</h2>
              <p>
                If you are missing one of your packages or the package is damaged, the correct way is to call our support team at <strong>54 54 37 20</strong> so that they can remove the stop from your route.
              </p>
            </section>
        `;

    }

}