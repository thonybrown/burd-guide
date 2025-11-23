    import ContentDataFetcher from "./utils/ContentDataFetcher.js";
    import SearchRenderer from "./searchengine/SearchRenderer.js";
    import DataRenderer from "./DataRenderer.js";

    //Avoid reloading the actual page when navigating by using HistoryAPI
    //const pageWindow = document.getElementsByClassName("page-wrapper")[0];

    const menu = document.getElementById("left");
    const app = document.getElementById("app");
    const hamburger = document.querySelector(".hamburger");


    function openMenu() {
        menu.classList.add("active");
        hamburger.classList.add("active");
    }

    function closeMenu() {
        menu.classList.remove("active");
        hamburger.classList.remove("active");
    }

    function toggleMenu() {
        const isActive = menu.classList.contains("active");
        if (isActive) {
            closeMenu();
        } else {
            openMenu();
        }
    }

    // Attach only once
    hamburger.addEventListener("click", toggleMenu);

    const navigateURL = async url => {
        const targetPath = new URL(url, location.origin).pathname;
        const currentPath = location.pathname;
        const pageWindow = document.getElementById("bottom");

        if (targetPath !== currentPath) {
            const loader = document.createElement("span")
            loader.className = "loader";
            history.pushState(null, null, url);
            closeMenu();
            app.replaceChildren(loader);
            await router(); // assuming router() returns a Promise
            pageWindow.scrollTo(0, 0);
        }
    };


    //Im using async function here for the routes in case i need to request for a route
    const router = async () => {

        //Routes list
        const routes = [
            {path: '/welcome', view: () => DataRenderer, jsonURL: "/static/js/pages/welcome.json"},
            {path: '/apps', view: () => DataRenderer, jsonURL: "/static/js/pages/apps.json"},
            {path: '/details', view: () => DataRenderer, jsonURL: "/static/js/pages/details.json"},
            {path: '/pay', view: () => DataRenderer, jsonURL: "/static/js/pages/pay.json"},
            {path: '/shifts', view: () => DataRenderer, jsonURL: "/static/js/pages/shifts.json"},
            {path: '/bike', view: () => DataRenderer, jsonURL: "/static/js/pages/bike.json"},
            {path: '/starting', view: () => DataRenderer, jsonURL: "/static/js/pages/startingyourshift.json"},
            {path: '/packing', view: () => DataRenderer, jsonURL: "/static/js/pages/packing.json"},
            {path: '/delivering', view: () => DataRenderer, jsonURL: "/static/js/pages/delivering.json"},
            {path: '/ending', view: () => DataRenderer, jsonURL: "/static/js/pages/endingyourshift.json"},
            {path: '/complete', view: () => DataRenderer, jsonURL: "/static/js/pages/complete.json"}
        ];


        //Go over each of the object jsonURL in routes and combine them into one, using ContentDataFetcher - Logic goes here

        const searchEngine = new SearchRenderer("search-input");

        for (const r of routes) {
            const request = new Request(r.jsonURL);

            try {
                const response = await fetch(request);
                if (!response.ok) {
                    console.error("Failed to load JSON:", response.statusText);
                    null;
                }
                //Retrive data as json
                const data = await response.json();

                const sections = data.sections;

                const page = data.page;
                const pageURL = data.url;
                let title = "";
                let text = "";
                let sectionId = "";

                sections.forEach(section => {
                    title = section.title;
                    text = section.body;
                    sectionId = section.id;

                    searchEngine.getData().push({
                        page: page,
                        url: pageURL,
                        title: title,
                        text: text,
                        section: sectionId
                    });
                });
            } catch (error) {
                console.error("Error fetching or parsing JSON:", error);
            }
        }

        console.log("SearchEngine data loaded...")
        console.log(searchEngine.getData());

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
            console.log("No match found");
            match = {
                route: routes[0],
                isMatch: true,
            };
        }

        const currentView = match.route.view();
        const jsonURL = match.route.jsonURL;

        //Instancing the new view at the match routes.
        const view = new currentView(jsonURL);

        //This will inject the selected route HTML elements to the index.html #app id.
        //await view.getHTML();

        await view.getHTML();

        // Set the active nav-top link
        const setActiveNavLink = () => {
            //Checks for current path location and also to treat "/" as "/welcome"
            let currentPath = location.pathname === "/" ? "/welcome" : location.pathname;

            //Goes through each nav-top a to check the match and set it either active or inactive
            document.querySelectorAll(".nav-body a").forEach(link => {
                if (link.getAttribute("href") === currentPath) {
                    console.log(link.getAttribute("href"));
                    link.classList.add("active");
                } else {
                    link.classList.remove("active");
                }
            });
        };


        //Gets the section value of the specific query of the page
        const getQueryData = () => {
            const query = new URLSearchParams(window.location.search);
            return query.get("section")
        }

        //Gets the location of a marked id section
        const sectionScrollLocation = (section) => {
            const appElement = document.getElementById("bottom");
            const sectionElement = appElement.querySelector(`#${section}`);

            if (!sectionElement) {
                console.warn("Section not found:", section);
                return;  // If the section is not found, do not attempt to scroll
            }

            const header = document.querySelector('.nav-top');
            let headerHeight = 0;

            if (header) {
                headerHeight = header.offsetHeight;
            }

            let bufferFactor = 0.50;

            const buffer = headerHeight * bufferFactor;

            const sectionTop = sectionElement.getBoundingClientRect().top + window.scrollY;

            sectionElement.focus();
            console.log("Scrolling to", sectionTop);
            appElement.scrollTo({top: sectionTop - (headerHeight + buffer), behavior: 'smooth'});


            //Highlght animation
            const shake = [
                {transform: 'translate(1px, 1px) rotate(0deg)'},
                {transform: 'translate(-1px, -2px) rotate(-1deg)'},
                {transform: 'translate(-3px, 0px) rotate(1deg)'},
                {transform: 'translate(3px, 2px) rotate(0deg)'},
                {transform: 'translate(1px, -1px) rotate(1deg)'},
                {transform: 'translate(-1px, 2px) rotate(-1deg)'},
                {transform: 'translate(-3px, 1px) rotate(0deg)'},
                {transform: 'translate(3px, 1px) rotate(-1deg)'},
                {transform: 'translate(-1px, -1px) rotate(1deg)'},
                {transform: 'translate(1px, 2px) rotate(0deg)'},
                {transform: 'translate(1px, -2px) rotate(-1deg)'}
            ];
            const shakeDuration = {
                duration: 300,
                iterations: 2,
            };


            sectionElement.animate(shake, shakeDuration);
        }

        //Defines the current path and treates "/" path as "/welcome"
        const currentPath = location.pathname === "/" ? "/welcome" : location.pathname;
        //Here it is going to find the index of the current path.
        const index = routes.findIndex(r => r.path === currentPath);

        //Returns the amount of total available routes
        const totalPages = routes.length;

        window.routePagination = (direction) => {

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


        function fireConfettiOnElement(element) {
            const rect = element.getBoundingClientRect();

            const x = (rect.left + rect.right) / 2 / window.innerWidth;

            confetti({
                particleCount: 100,
                spread: 70,
                origin: {x, y: 0.99}
            });
        }

        const pageIndicator = () => {
            document.getElementById("page-indicator").textContent = `${index + 1}/${totalPages}`;
            const backButton = document.getElementById("back-button");
            const nextButton = document.getElementById("next-button");

            if (index + 1 === totalPages) {

                nextButton.classList.add("inactive");
                nextButton.disabled = true;

                fireConfettiOnElement(document.getElementById('right'))

            } else {
                nextButton.classList.remove("inactive");
                nextButton.disabled = false;
            }

            if (index + 1 === 1) {
                backButton.classList.add("inactive");
                backButton.disabled = true;
            } else {
                backButton.disabled = false;
                backButton.classList.remove("inactive");
            }
        }


        setActiveNavLink();
        pageIndicator();

        const section = getQueryData();

        if (section) {
            setTimeout(() => {
                sectionScrollLocation(section);
            }, 0);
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