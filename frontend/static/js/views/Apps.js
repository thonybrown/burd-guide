import AbstractView from "./AbstractView.js";

export default class extends AbstractView {

    constructor() {
        super();
        this.setTitle("Welcome");
    }

    async getHTML() {
        return `
            <section class="description">
              <p>
                Here are the necessary apps that we use for our everyday work.
              </p>
            </section>
            
            <section>
              <h2><span class="emoji">📱</span> BURD DRIVER</h2>
              <p>
                Our Burd Driver app is used for <strong>packing</strong> and <strong>delivering</strong>. We will be talking about the usage later in this guide, however if you wish to jump straight to the usage you can click on the links below.
              </p>
              <p>You can find the usage of the app here:</p>
              <ul>
                <li><a href="https://www.notion.so/6-PACKING-1cd484624800806c8927ea1e8b3a458a?pvs=21" target="_blank">For Packing</a></li>
                <li><a href="https://www.notion.so/7-DELIVERING-1cd4846248008056bcbcff26479cff96?pvs=21" target="_blank">For Delivering</a></li>
              </ul>
            </section>
            
            <section>
              <h2><span class="emoji">🔑</span> SALTO</h2>
              <p>
                Download the <strong>Salto</strong> app for digital lock access to our bike terminal. You will get the login details after introduction by messaging us that you would like to work.
              </p>
              <p><em>(Todo, explain the process more in depth)</em></p>
            </section>
            
            <section>
              <h2><span class="emoji">🗺️</span> GOOGLE MAPS</h2>
              <p>
                Use <strong>Google Maps</strong> for navigation. <strong>Apple Maps</strong> is <strong>not</strong> supported this time.
              </p>
            </section>
        `;

    }

}