
(function () {
    "use strict";

    function slug(value) {
        return String(value)
            .toLowerCase()
            .replace(/[^a-z0-9._-]+/g, "-")
            .replace(/^-+|-+$/g, "")
            .slice(0, 150);
    }

    const page = slug(location.pathname) || "homepage";

    function count(name, title) {
        if (window.goatcounter &&
            typeof window.goatcounter.count === "function") {

            window.goatcounter.count({
                path: name,
                title: title,
                event: true,
                no_session: true
            });
        }
    }

    document.addEventListener("click", function (e) {

        const a = e.target instanceof Element
            ? e.target.closest("a[href]") : null;

        if (!a) return;

        const url = new URL(a.href, location.href);
        const file = slug(url.pathname.split("/").pop());

        // Newsletter subscription
        if (a.closest(".newsletter-signup")) {
            const method = url.protocol === "mailto:"
                ? "email" : "web";

            count(
                "newsletter-subscribe-" + method,
                "Newsletter subscription click: " + method
            );
            return;
        }

        // PDF reading and downloads
        if (/\.pdf$/i.test(url.pathname)) {
            const action = a.hasAttribute("download")
                ? "download" : "open";

            count(
                "pdf-" + action + "-" + file,
                "PDF " + action + ": " + file
            );
            return;
        }

        // Interactive scientific models
        if (/interactive/i.test(url.pathname)) {
            count(
                "interactive-model-" + page,
                "Interactive scientific model: " + page
            );
            return;
        }

        // External video links
        if (
            /drive\.google\.com|youtube\.com|youtu\.be/.test(url.hostname) ||
            /\.(mp4|webm|mov)$/i.test(url.pathname)
        ) {
            count(
                "video-link-" + page,
                "External video link: " + page
            );
            return;
        }

        // Scientific DOI references
        if (url.hostname === "doi.org" ||
            url.hostname === "dx.doi.org") {

            count(
                "doi-" + slug(url.pathname),
                "Scientific DOI reference: " + slug(url.pathname)
            );
            return;
        }

        // Other external article resources
        if (
            a.closest(".prose") &&
            /^https?:$/.test(url.protocol) &&
            url.hostname !== location.hostname
        ) {
            count(
                "resource-" + page + "-" + slug(url.hostname),
                "External scientific resource: " + url.hostname
            );
        }
    }, true);

    // Native video playback
    const played = new WeakSet();

    document.addEventListener("play", function (e) {
        if (e.target.tagName !== "VIDEO") return;
        if (played.has(e.target)) return;

        played.add(e.target);

        count(
            "video-play-" + page,
            "Video playback: " + page
        );
    }, true);

})();
