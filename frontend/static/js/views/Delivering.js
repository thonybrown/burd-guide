import AbstractView from "../utils/AbstractDataFetcher.js";

export default class extends AbstractView {

    constructor() {
        super();
        this.setTitle("Delivering");
    }

    async getHTML() {
        return `
            <section class="description">
              <p>
                Once you’re packed and ready, it’s time to hit the road!
              </p>
            </section>
            
            <section class="warning">
              <h2><span class="emoji">⚠️</span> WARNING</h2>
              <p>
                If it is dark outside, make sure to double check if your front light is turned on. To turn it on, hold down the 🔼 button on the controller.
              </p>
            </section>
            
            <section id="app-scanning-for-delivering">
              <h2><span class="emoji">📱</span> APP SCANNING FOR DELIVERING</h2>
              <ul>
                <li>Press start your trip, and click on the paper plane icon [🛩️] to automatically have the address set in the <strong>Google Maps</strong>.</li>
                <li>Always deliver the packages within the given order.</li>
                <li>If you <strong>have delivered</strong> the package but <strong>forgot to scan it</strong>, you can scan it manually by pressing the [✓] button on the top right corner.</li>
                <li><em>(Todo, Explain usage of the app with screenshots)</em></li>
              </ul>
            </section>
            
            <section id="package-placement">
              <h2><span class="emoji">🚪</span> PACKAGE PLACEMENT</h2>
              <p>
                We never leave packages on the streets, unless it’s a private building. If the instructions say to leave it behind the door, then it is always behind the apartment door or a private building door.
              </p>
            </section>
            
            <section id="issues-with-the-address">
              <h2><span class="emoji">🏘️</span> ISSUES WITH THE ADDRESS</h2>
              <p>
                If the address is wrong, you should spend no more than 5 minutes extra to deliver the package to the actual address. If more time than that is necessary, choose the option that you cannot find the address.
              </p>
            </section>
            
            <section id="location-image">
              <h2><span class="emoji">📷</span> LOCATION IMAGE</h2>
              <p>
                After delivering a package, you have to take a picture of the <strong>location</strong> — either the apartment door or the building, but not the package. Make sure that the customer is not in the picture.
              </p>
              <p>
                Remember that the <strong>customer</strong> and the <strong>shop</strong> will be <strong>able to see the image</strong> you took. It is a proof for you as a delivery driver that you have been to that location.
              </p>
            </section>
            
            <section id="customer-tracking">
              <h2><span class="emoji">📱</span> CUSTOMER TRACKING</h2>
              <p>
                The customer will be able to track you on their web tracking site. There is a map where they will see you moving, but it is not always accurate as it takes time to update.
              </p>
              <p>
                They will also receive an SMS upon your arrival or if you’re close to arriving.
              </p>
            </section>
            
            <section id="handing-over-the-package">
              <h2><span class="emoji">🤗</span> HANDING OVER THE PACKAGE</h2>
              <p>
                As part of Burd’s mission, we want to make sure to always greet with a smile and say:
              </p>
              <ul>
                <li>“🙂 Hi, this is (your first name) from Burd, I have a package for (customer’s first name).”</li>
                <li>After handing over the package, say: “There you go! 👋 🙂 Have a great evening!”</li>
              </ul>
            </section>
            
            <section id="calling-the-customer">
              <h2><span class="emoji">📞</span> CALLING THE CUSTOMER</h2>
              <p>
                When you need to call the customer, you have to <strong>call them twice</strong> and <strong>let it ring 4 times</strong> each time.
              </p>
              <p>
                You can get the customer’s number via the app by clicking on the [📞] icon upon delivering.
              </p>
            </section>
            
            <section id="support-team">
              <h2><h2><span class="emoji">☎️</span> SUPPORT TEAM</h2>
              <p>
                If there are any problems or questions, like a bike breaking down or needing to end your trip while delivering, send an SMS or call <strong>54 54 37 20</strong>.
              </p>
            </section>

        `;

    }

}