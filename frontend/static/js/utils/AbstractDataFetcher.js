export default class {

    setTitle(title) {
        document.title = title;
        document.getElementById("page-title").textContent = title;
    }

    getTitle () {
        return document.title;
    }

    async fetchData() {
        return "";
    }

    async getHTML() {
        return "";
    }
}