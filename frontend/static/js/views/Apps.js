import AbstractView from "../utils/AbstractDataFetcher.js";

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
            
            <section id="burd-driver">
              <h2><span class="emoji">📱</span> BURD DRIVER</h2>
              <p>
                <strong>Burd Driver</strong> app is used for <strong>packing</strong> and <strong>delivering</strong>. We will be talking about the usage later in this guide, however if you wish to jump straight to the usage you can click on the links below.
              </p>
              <p>You can find the usage of the app here:</p>
              <ul>
                <li><a href="/packing?section=app-scanning-for-packing" data-link>For Packing</a></li>
                <li><a href="/delivering?section=app-scanning-for-delivering" data-link>For Delivering</a></li>
              </ul>
              
              <!-- App Download Buttons -->
                <div style="display: flex; gap: 10px; align-items: center;">
                  <!-- iOS App Store Button -->
                  <a href="https://apps.apple.com/dk/app/burd-driver/id1491749213" target="_blank">
                    <img src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg" 
                         alt="Download on the App Store" height="40">
                  </a>
                
                  <!-- Google Play Button -->
                  <a href="https://play.google.com/store/apps/details?id=com.burd.delivery" target="_blank">
                    <img src="https://play.google.com/intl/en_us/badges/static/images/badges/en_badge_web_generic.png" 
                         alt="Get it on Google Play" height="60">
                  </a>
                </div>

              
            </section>
            
            <section id="salto">
              <h2><span class="emoji">🔑</span> SALTO</h2>
              <p>
                Download the <strong>Salto KS</strong> app for digital lock access to our bike terminal. You will get the login details after introduction by messaging us that you would like to work.
              </p>
              <p><em>(Todo, explain the process more in depth)</em></p>
              
              <div style="display: flex; gap: 10px; align-items: center;">
                  <!-- iOS App Store Button -->
                  <a href="https://apps.apple.com/dk/app/salto-ks/id620313998" target="_blank">
                    <img src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg" 
                         alt="Download on the App Store" height="40">
                  </a>
                
                  <!-- Google Play Button -->
                  <a href="https://play.google.com/store/apps/details?id=nl.moboa.myclay" target="_blank">
                    <img src="https://play.google.com/intl/en_us/badges/static/images/badges/en_badge_web_generic.png" 
                         alt="Get it on Google Play" height="60">
                  </a>
                </div>
              
            </section>
            
            <section id="google-maps">
              <h2><span class="emoji">🗺️</span> GOOGLE MAPS</h2>
              <p>
                Use <strong>Google Maps</strong> for navigation. <strong>Apple Maps</strong> is <strong>not</strong> supported this time.
              </p>
              
              <div style="display: flex; gap: 10px; align-items: center;">
                  <!-- iOS App Store Button -->
                  <a href="https://apps.apple.com/dk/app/google-maps-transit-food/id585027354" target="_blank">
                    <img src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg" 
                         alt="Download on the App Store" height="40">
                  </a>
                
                  <!-- Google Play Button -->
                  <a href="https://play.google.com/store/apps/details?id=com.google.android.apps.maps" target="_blank">
                    <img src="https://play.google.com/intl/en_us/badges/static/images/badges/en_badge_web_generic.png" 
                         alt="Get it on Google Play" height="60">
                  </a>
                </div>
              
            </section>
        `;

    }

}