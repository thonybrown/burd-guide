import {marked} from "https://cdn.jsdelivr.net/npm/marked/lib/marked.esm.js";
marked.setOptions({
    gfm: true,
    pedantic: false,
    combinePatterns: 10,
    cacheTextNodes: true,
    diacritics: false
});

/*renderer.image = function(href, title, text) {
    if (title) {
        var size = title.split('x');
        if (size[1]) {
            size = 'width=' + size[0] + ' height=' + size[1];
        } else {
            size = 'width=' + size[0];
        }
    } else {
        size = '';
    }
    return ('<img src="' + href + '" alt="' + text + '" ' + size + '>');
};*/

const markdownCache = new Map();

export default class Utils {
    static segment = new Intl.Segmenter("segment", { granularity: "grapheme" });

    static getGraphemeCluster(text) {
        const iterator = this.segment.segment(text)[Symbol.iterator]();
        const cluster = iterator.next();
        return cluster.done ? "" : cluster.value.segment;
    }

    static title(string) {
        const emoji = this.getGraphemeCluster(string);
        const title = string.slice(emoji.length);
        const emojiSpan = emoji ? `<span class="emoji">${emoji}</span>` : '';

        const titleEl = document.createElement('h2');
        titleEl.innerHTML = `${emojiSpan}${title}`;

        return titleEl;
    }

    static text(string) {
        if (!string || string.trim() === "") return "";

        if (markdownCache.has(string)) return markdownCache.get(string);

        const html = marked(string);

        const bodyEl = document.createElement('div');
        bodyEl.innerHTML = html;

        markdownCache.set(string, bodyEl);

        return bodyEl;
    }
}
