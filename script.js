// Club Penguin Wargrounds API connector
const API_BASE = "https://cpa-bot-ue9p.onrender.com";

async function apiGet(endpoint) {
  try {
    const response = await fetch(`${API_BASE}${endpoint}`);
    if (!response.ok) throw new Error(`API request failed: ${response.status}`);
    return await response.json();
  } catch (error) {
    console.error("Club Penguin Wargrounds API connection failed:", error);
    return null;
  }
}

window.CPW = {
  API_BASE,
  getMap: () => apiGet("/api/map"),
  getArmies: () => apiGet("/api/armies"),
  getRankings: () => apiGet("/api/rankings"),
  getNews: () => apiGet("/api/news"),
  getEvents: () => apiGet("/api/events")
};

console.log("Club Penguin Wargrounds API connector loaded.");
