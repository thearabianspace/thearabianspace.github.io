
(function () {
    const id = "G-PTK4RGNYHK";
    const key = "aswf_analytics_consent";
    let started = false;

    function getChoice() {
        try { return localStorage.getItem(key); }
        catch(e) { return null; }
    }

    function saveChoice(value) {
        try { localStorage.setItem(key, value); }
        catch(e) {}
    }

    function startAnalytics() {
        if (started) return;
        started = true;

        window.dataLayer = window.dataLayer || [];
        window.gtag = function () {
            window.dataLayer.push(arguments);
        };

        gtag("consent", "default", {
            analytics_storage: "denied",
            ad_storage: "denied",
            ad_user_data: "denied",
            ad_personalization: "denied"
        });

        gtag("consent", "update", {
            analytics_storage: "granted"
        });

        gtag("js", new Date());

        gtag("config", id, {
            allow_google_signals: false,
            allow_ad_personalization_signals: false
        });

        const script = document.createElement("script");
        script.async = true;
        script.src =
            "https://www.googletagmanager.com/gtag/js?id=" + id;
        document.head.appendChild(script);

        document.addEventListener("click", function (e) {
            const link = e.target.closest?.("a");
            if (!link) return;

            if (link.closest(".newsletter-signup")) {
                gtag("event", "newsletter_subscribe_click", {
                    method: link.href.startsWith("mailto:")
                        ? "email" : "web"
                });
            }
        });
    }

    const box = document.createElement("aside");
    box.id = "aswf-analytics-notice";
    box.dir = "rtl";

    box.style.cssText = `
        position:fixed;bottom:16px;
        left:16px;right:16px;z-index:9999;
        max-width:580px;margin:auto;padding:18px;
        background:#fff;color:#153b51;
        border:1px solid #dce8ee;border-radius:12px;
        box-shadow:0 5px 24px #0002;
        font:14px/1.8 Tahoma,Arial,sans-serif;
    `;

    box.innerHTML = `
        <strong>خصوصية وإحصائيات الموقع</strong>
        <p>نستخدم Google Analytics بصورة اختيارية
        لفهم التفاعل مع المحتوى العلمي وتحسين الموقع.
        عدادات الزيارات العامة تعمل بصورة مستقلة.</p>
        <button id="aswf-accept">السماح بالإحصائيات</button>
        <button id="aswf-reject">رفض</button>
        <a href="https://policies.google.com/privacy"
           target="_blank" rel="noopener">سياسة خصوصية Google</a>
    `;

    document.body.appendChild(box);

    box.querySelectorAll("button").forEach(button => {
        button.style.cssText =
            "padding:8px 12px;margin:4px;cursor:pointer;" +
            "border:1px solid #176a89;border-radius:6px;" +
            "background:white;color:#153b51;font:inherit;";
    });

    box.querySelector("#aswf-accept").onclick = function () {
        saveChoice("yes");
        box.hidden = true;
        startAnalytics();
    };

    box.querySelector("#aswf-reject").onclick = function () {
        saveChoice("no");

        if (started) {
            window["ga-disable-" + id] = true;

            document.cookie.split(";").forEach(item => {
                const name = item.split("=")[0].trim();

                if (/^_ga($|_)/.test(name)) {
                    document.cookie = name +
                        "=; Max-Age=0; path=/";
                    document.cookie = name +
                        "=; Max-Age=0; path=/; domain=" +
                        location.hostname;
                }
            });

            location.reload();
        }

        box.hidden = true;
    };

    const settings = document.createElement("button");
    settings.textContent = "إعدادات الإحصائيات";
    settings.style.cssText =
        "display:block;margin:12px auto;padding:6px;" +
        "border:0;background:transparent;color:#176a89;" +
        "cursor:pointer;text-decoration:underline;";

    settings.onclick = function () {
        box.hidden = false;
    };

    (document.querySelector("footer") || document.body)
        .appendChild(settings);

    const choice = getChoice();
    if (choice === "yes") startAnalytics();
    box.hidden = choice !== null;
})();
