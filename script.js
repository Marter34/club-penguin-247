// ======================================
// CLUB PENGUIN WARGROUNDS API CONNECTION
// ======================================

// CHANGE THIS ONE LINE if your Render link is different.
// It is the only place the website needs your API link.
const API_BASE = "https://cpa-bot-ue9p.onrender.com";

const CPW = {
    data: {
        map: null,
        armies: null,
        rankings: null,
        news: null,
        events: null
    },

    endpoints: {
        map: "/api/map",
        armies: "/api/armies",
        rankings: "/api/rankings",
        news: "/api/news",
        events: "/api/events"
    },

    async request(endpoint) {
        try {
            const response = await fetch(API_BASE + endpoint);

            if (!response.ok) {
                throw new Error(`HTTP ${response.status}`);
            }

            return await response.json();
        } catch (error) {
            console.error("CPW API Error:", error);
            return null;
        }
    },

    async load(name) {
        if (!this.endpoints[name]) {
            console.error("Unknown API endpoint:", name);
            return null;
        }

        const result = await this.request(this.endpoints[name]);

        if (result !== null) {
            this.data[name] = result;

            window.dispatchEvent(
                new CustomEvent("cpw:" + name, {
                    detail: result
                })
            );
        }

        return result;
    },

    async loadAll() {
        const names = Object.keys(this.endpoints);

        await Promise.all(
            names.map(name => this.load(name))
        );

        window.dispatchEvent(
            new CustomEvent("cpw:ready", {
                detail: this.data
            })
        );

        return this.data;
    },

    get(name) {
        return this.data[name] ?? null;
    },

    refresh() {
        return this.loadAll();
    }
};

// Make the API available to every page.
window.CPW = CPW;

// Automatically load all API information.
document.addEventListener("DOMContentLoaded", () => {
    CPW.loadAll();
});

// Refresh information every 60 seconds.
setInterval(() => {
    CPW.refresh();
}, 60000);
