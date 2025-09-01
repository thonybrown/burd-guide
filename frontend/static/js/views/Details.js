import AbstractView from "../utils/AbstractDataFetcher.js";

export default class extends AbstractView {

    constructor() {
        super();
        this.setTitle("Details");
    }

    async getHTML() {
        return `
            <section class="description">
              <p>
                Here are some important details to know.
              </p>
            </section>
            
            <section id="burd-driver-portal">
              <h2><span class="emoji">💻</span> BURD DRIVER PORTAL</h2>
              <p>
                To check and request extra shifts, see your salary, and performance, please check this daily. Your login is the same as for the driver app (you will get this in an SMS on your first day):
              </p>
              <p>
                <a href="http://driver.burd.dk/" target="_blank">driver.burd.dk</a>
              </p>
            </section>
            
            <section id="email">
              <h2><span class="emoji">📧</span> EMAIL</h2>
              <p>
                In the daytime, if you need help or have a question, send an email to: <strong><a href="mailto:bud@burd.dk">bud@burd.dk</a></strong>
              </p>
            </section>
            
            <section id="support-team">
              <h2><h2><span class="emoji">☎️</span> SUPPORT TEAM</h2>
              <p>
                When you are on a shift and need to talk to the support about a delivery you are experiencing problems with, you need to call or send an SMS to: <strong>54 54 37 20</strong>
              </p>
            </section>
            
            <section id="gate-code">
              <h2><span class="emoji">🚪</span> GATE CODE</h2>
              <p>
                To access the entrance or parking terminal gate on the basement floor, you need to enter this code: <strong>4450</strong>
              </p>
            </section>
        `;

    }

}