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
                👋 Hey there! We’re so happy to have you on board! We will guide you through everything you need to know.
              </p>
            </section>
            
            <section id="evening-burds">
              <h2><span class="emoji">🌇</span> EVENING BURDS</h2>
              <p>
                We deliver packages in the evenings with a goal of putting a smile on people's faces and helping them make their lives easier.
              </p>
            </section>
            
            <section id="soft-skills">
              <h2><span class="emoji">🎯</span> SOFT SKILLS</h2>
              <p>
                Whether it’s your first job or the latest in many, you’ll not only be delivering packages but also gaining valuable soft skills for your resume, such as problem-solving, people skills, and effective communication.
              </p>
            </section>
            
            <section id="physical-activity">
              <h2><span class="emoji">🏋️</span> PHYSICAL ACTIVITY</h2>
              <p>
                Depending on your shifts, this job can double as a workout. Keeping you fit, building stamina and strength, while also boosting your mood.
              </p>
              <p>
                <strong>For students</strong>, research has shown that physical activity can enhance memory retention and help reinforce newly learned material.
              </p>
            </section>
            
            <section id="who-is-it-for">
              <h2><span class="emoji">🕒</span> WHO IS IT FOR?</h2>
              <p>
                This job is perfect for students or for someone just looking to have a supplementary or a part-time job. You will also be employed on contract to comply with the 10–12 hours a week rule.
              </p>
            </section>
            
            <section id="charge-your-phone">
              <h2><span class="emoji">🔋</span> CHARGE YOUR PHONE</h2>
              <p>
                Keep your phone charged! The apps require camera and GPS, which can drain a lot of battery. We recommend to keep a spare cable with you just in case. They also sell cables in Kvickly on the second floor, in case you forgot to bring one.
              </p>
            </section>
            
            <section id="stay-hydrated">
              <h2><span class="emoji">💧</span> STAY HYDRATED</h2>
              <p>
                Delivering can be tough work sometimes, so keep a water bottle with you!
              </p>
        `;

    }

}