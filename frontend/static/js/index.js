import Welcome from "./views/Welcome.js";
import Apps from "./views/Apps.js";
import Details from "./views/Details.js";
import Salary from "./views/Salary.js";
import Shifts from "./views/Shifts.js";
import StartingYourShift from "./views/StartingYourShift.js";
import Packing from "./views/Packing.js";
import Delivering from "./views/Delivering.js";
import EndingYourShift from "./views/EndingYourShift.js";
import Complete from "./views/Complete.js";

//Avoid reloading the actual page when navigating by using HistoryAPI
    const navigateURL = url => {
        const targetPath = new URL(url, location.origin).pathname;
        const currentPath = location.pathname;

        if (targetPath !== currentPath) {
            history.pushState(null, null, url);
            router();
            window.scrollTo(0, 0);
        }
    }


    //Im using async function here for the routes in case i need to request the server for a route
    // before it is rendered on the client side.
    const router = async () => {

        //Routes list
        const routes = [

            //If the user goes on the path, it is going to run a function.
            { path: '/welcome', view: () => Welcome },
            { path: '/apps', view: () => Apps},
            { path: '/details', view: () => Details},
            { path: '/salary', view: () => Salary},
            { path: '/shifts', view: () => Shifts},
            { path: '/starting', view: () => StartingYourShift},
            { path: '/packing', view: () => Packing},
            { path: '/delivering', view: () => Delivering},
            { path: '/ending', view: () => EndingYourShift},
            { path: '/complete', view: () => Complete},
        ]

        //Test for routes match
        const routesMatch = routes.map(route => {
            return {
                route: route,
                isMatch: location.pathname === route.path
            };
        });

        //Looking for a match

        let match = routesMatch.find(routesMatch => routesMatch.isMatch);

        //If there is no match
        if (!match) {
            //Its going to default to the first index of the route("/" page")
            match = {
                route: routes[0],
                isMatch: true,
            };
        }

        //Instancing the new view at the match routes.
        const view = new (match.route.view())();

        //This will inject the selected route HTML elements to the index.html #app id.
        document.querySelector("#app").innerHTML = await view.getHTML();


        // ✅ ADD THIS RIGHT AFTER YOU RENDER
        const titles = {
            "/welcome": "🌇 WELCOME",
            "/apps": "📱 APPS & USAGE",
            "/details": "🗒️ DETAILS",
            "/salary": "💰 SALARY",
            "/shifts": "📆 SHIFTS",
            "/starting": "⚡️ STARTING YOUR SHIFT",
            "/packing": "📦 PACKING",
            "/delivering": "🚚 DELIVERING",
            "/ending": "🏁 ENDING YOUR SHIFT",
            "/complete": "🏅 WHAT'S NEXT?",
        };

        // Set the active nav link
        const setActiveNavLink = () => {
            //Checks for current path location and also to treat "/" as "/welcome"
            let currentPath = location.pathname === "/" ? "/welcome" : location.pathname;

            //Goes through each nav a to check the match and set it either active or inactive
            document.querySelectorAll("nav a").forEach(link => {
                if (link.getAttribute("href") === currentPath) {
                    link.classList.add("active");
                } else {
                    link.classList.remove("active");
                }
            });
        };


        //Gets the section value of the specific query of the page
        const getQueryData =() => {
            const query = new  URLSearchParams(window.location.search);
            return query.get("section")
        }

        //Gets the location of a marked id section

        const sectionScrollLocation = (section) => {
            const sectionElement = document.getElementById(section);

            if (!sectionElement) {
                console.log("Section not found:", section);
                return;  // If the section is not found, do not attempt to scroll
            }


            //Scroll to section
            const offset = -100;
            const sectionLocation = sectionElement.getBoundingClientRect();
            console.log("Scrolling to", sectionLocation.x, sectionLocation.y);
            window.scrollTo({ top: sectionLocation.top + window.pageYOffset + offset, behavior: 'smooth' });

            //Highlght animation
            const shake = [
                { transform: 'translate(1px, 1px) rotate(0deg)' },
                { transform: 'translate(-1px, -2px) rotate(-1deg)' },
                { transform: 'translate(-3px, 0px) rotate(1deg)' },
                { transform: 'translate(3px, 2px) rotate(0deg)' },
                { transform: 'translate(1px, -1px) rotate(1deg)' },
                { transform: 'translate(-1px, 2px) rotate(-1deg)' },
                { transform: 'translate(-3px, 1px) rotate(0deg)' },
                { transform: 'translate(3px, 1px) rotate(-1deg)' },
                { transform: 'translate(-1px, -1px) rotate(1deg)' },
                { transform: 'translate(1px, 2px) rotate(0deg)' },
                { transform: 'translate(1px, -2px) rotate(-1deg)' }
            ];
            const shakeDuration = {
                duration: 300,
                iterations: 2,
            };


            sectionElement.animate(shake, shakeDuration);
        }


        const currentTitle = titles[location.pathname] || "🌇 WELCOME";
        const titleEl = document.getElementById("page-title");
        if (titleEl) {
            titleEl.textContent = currentTitle;
        }

        const linksContainer = document.getElementById("linksnav");
        linksContainer.scrollTo(0,0)

        //Defines the current path and treates "/" path as "/welcome"
        const currentPath = location.pathname === "/" ? "/welcome" : location.pathname;
        //Here it is going to find the index of the current path.
        const index = routes.findIndex(r => r.path === currentPath);

        //Returns the amount of total available routes
        const totalPages = routes.length;

        window.routePagination =  (direction) => {

            // Fail-safe
            if (index === -1) return;

            //Is going to set the index based on what button you pressed with the given direction -1 or +1
            const newIndex = index + direction;

            //Makes sure that the list of the pages are not out of bounds
            if (newIndex >= 0 && newIndex < routes.length) {

                //Here it uses the already defined URL handler for this SPA to navigate through the pages and render it.
                navigateURL(routes[newIndex].path);
            }
        };

        const pageIndicator = () => {

            document.getElementById("page-indicator").textContent = `${index+1}/${totalPages}`;
            const backButton = document.getElementById("back-button");
            const nextButton = document.getElementById("next-button");

            if (index+1 === totalPages) {
                console.log("Ended!")

                nextButton.classList.add("inactive");
                nextButton.disabled = true;

                confetti({
                    particleCount: 100,
                    spread: 70,
                    origin: { y: 0.99 },
                });

            }
            else {
                nextButton.classList.remove("inactive");
                nextButton.disabled = false;
            }

            if (index+1 === 1) {
                console.log("Startd!")
                backButton.classList.add("inactive");
                backButton.disabled = true;
            }
            else {
                backButton.disabled = false;
                backButton.classList.remove("inactive");
            }
        }


        setActiveNavLink();
        pageIndicator();

        const section = getQueryData();
        console.log("Section:", section);
        if (section) {
            sectionScrollLocation(section);
        }

    };

    //This here is listening to the popstate listener.
    //It makes it so you can navigate thru the HistoryAPI with the back/nxt buttons
    window.addEventListener('popstate', router);

    document.addEventListener('DOMContentLoaded', () => {
        //Allows to use navigateURL function instead of using the default reloading page when clicking on the links
        //Here I used a deligated event listener "click" if i plan to add more content, it would make the links work
        document.body.addEventListener('click', ev => {
            //Check if the element has [data-link] property, as the link targets itself
            if (ev.target.matches("[data-link]")) {
                //Will cancel the reload page devent
                ev.preventDefault();
                //It will use the navigate URL instead pointing to the route of the link
                navigateURL(ev.target.href);
            }
        });

        router();

    });