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

        const currentTitle = titles[location.pathname] || "🌇 WELCOME";
        const titleEl = document.getElementById("page-title");
        if (titleEl) {
            titleEl.textContent = currentTitle;
        }

        const linksContainer = document.getElementById("linksnav");
        linksContainer.scrollTo(0,0)

        setActiveNavLink();
    };

    //This here is listening to the popstate listener.
    //It makes it so you can navigate thru the HistoryAPI with the back/nxt buttons
    window.addEventListener('popstate', router);

    document.addEventListener('DOMContentLoaded', () => {
        //Allows to use navigateURL function instead of using the default reloading page when clicking on the links
        //Here I used a deligated event listener "click" if i plan to add more content, it would make the links work
        document.body.addEventListener('click', ev => {
            router();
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