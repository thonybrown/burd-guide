export default class SearchEngine {

    constructor (haystack = [], options = {alpha: "a-zæøå", intraMode: 1}) {
        this.data = haystack;
        this.ufuzzy = new uFuzzy(options);
        this.filter = [];
        this.info = [];
        this.sort = [];
    }

    setData(haystack) {
        this.data = haystack;
    }

    getData() {
        return this.data;
    }

    //uFuzzy logic goes here, how it ranks, how it searches and all that. How it uses the info from the set data.
    search(needle) {

        const uf = this.ufuzzy;
        const data = this.data;

        const haystack = data.map(data =>
            `${data.title},${data.text}`
        );

        //Pre-Filter
        this.filter = uf.filter(haystack, needle);

        //Filter can be null when the needle is not searchable, meaning if it doesnt have alpha-numeric chars
        if (this.filter && this.filter.length > 0) {

            const limit = 100;
            let results = [];
            let ranges = [];
            let pages = [];
            let ids = [];
            let pageURL = [];

            //Sort only when <= 1000 times
            if (this.filter.length <= limit) {

                this.info = uf.info(this.filter, haystack, needle);
                this.sort = uf.sort(this.info, haystack, needle);

                // Log matched & ordered items
                this.sort.forEach(sort => {
                    results.push(haystack[this.info.idx[sort]]);
                    ranges.push(this.info.ranges[sort]);
                    pages.push(data[this.info.idx[sort]].page);
                    ids.push(data[this.info.idx[sort]].section);
                    pageURL.push(data[this.info.idx[sort]].url);
                });

                return {results, ranges, pages, ids, pageURL};
            }

            // Otherwise too many results to sort
            this.filter.forEach(filter => {
                results.push(haystack[filter]);
                results.push([]);
            });
            return {results, ranges, pages, ids, pageURL};
        }
        return {results: [], ranges: [], pages: [], ids: [], pageURL: []};
    }
}