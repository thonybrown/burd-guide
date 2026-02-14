export default class DataFetcher {
    constructor(jsonURL) {
        this.jsonURL = jsonURL;
        this.data = null;
    }

    async fetchData() {

        if (this.data) return this.data;

        try {

            const res = await fetch(this.jsonURL);

            if (!res.ok) throw new Error('Failed to fetch data');

            this.data = await res.json();

            return this.data;

        } catch (err) {

            console.error('JSON fetch error:', err);

            return null;
        }
    }
}
