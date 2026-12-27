import {
    DEFAULT_REPORT_IMAGE,
    escapeHtml,
    formatDate,
    matchesKeyword,
    pickImage,
} from "./lib/format.mjs";

const cardContainer = document.querySelectorAll(".card-container")[0]
const owaspContainer = document.querySelector("#owasp .owasp-container")
const search = document.querySelector(".search")
const input = document.querySelector("#search")
const nav = document.querySelector("header nav")
const navLinks = document.querySelector(".nav-links")
const navToggle = document.querySelector(".nav-toggle")
const reportContainer = document.querySelector(".vulns-list")
const pRegex = /<p[^>]*>([^<]*)<\/p>/i
const hackersList = document.querySelector("#hackers-list")

async function fetchFeedData() {
    const response = await fetch("https://api.rss2json.com/v1/api.json?rss_url=https%3A%2F%2Ffeeds.feedburner.com%2FTheHackersNews")
    if (response.status == 200) {
        const data = await response.json();
        data.items = data.items.slice(0, 8)
        data.items.forEach(element => {
            const date = formatDate(element.pubDate)
            const newsContent = escapeHtml(element.content)
            const title = escapeHtml(element.title);
            const readMore = escapeHtml(element.link);
            const imageUrl = escapeHtml(pickImage(element));

            cardContainer.innerHTML += `
            <div class="card">
                <img src="${imageUrl}" loading="lazy">
                <div class="card-info">
                    <h3>${title}</h3>
                    <p>${newsContent}</p>
                    <div class="date">${escapeHtml(date)}</div> 
                    <a href="${readMore}" target="_blank" class="read-more">read more</a>
                </div>
            </div>
            `
        });
    }
}
async function fetchOwaspData() {
    const response = await fetch("owasp_top_10_2021.json")
    if (response.status === 200) {
        const data = await response.json();
        let counter = 0;
        data.forEach(element => {
            counter++
            const title = escapeHtml(element.name);
            const id = escapeHtml(element.id);
            const examples = Array.isArray(element.examples)
                ? element.examples.map(escapeHtml).join(",")
                : escapeHtml(element.examples);
            const description = escapeHtml(element.description);
            owaspContainer.innerHTML += `
            <div class="card">
                <div class="card-info">
                    <h3>${counter}. ${title} <br>id: ${id}</h3>
                    <p>${description}</p>
                    <p>examples: <br>${examples}</p>
                </div>
            </div>
            `
        })

    }
}
async function fetchNistData(keyword = "") {
    reportContainer.innerHTML = ""
    const response = await fetch("https://api.rss2json.com/v1/api.json?rss_url=https%3A%2F%2Fmedium.com%2Ffeed%2Ftag%2Fbug-bounty")
    if (response.status == 200) {

        const data = await response.json();
        data.items.forEach(element => {
            if (!matchesKeyword(element, keyword)) {
                return;
            }
            const author = escapeHtml(element.author)
            const pMatch = element.description.match(pRegex)
            const newsContent = escapeHtml(pMatch ? pMatch[1] : "open to see");
            const imageUrl = escapeHtml(pickImage(element, DEFAULT_REPORT_IMAGE))
            const title = escapeHtml(element.title)
            const date = formatDate(element.pubDate)
            const readMore = escapeHtml(element.link)
            reportContainer.innerHTML += `
                    
            <div class="card">
                <img src="${imageUrl}" loading="lazy">
                <div class="card-info">
                <h2>author: ${author}</h2>
                    <h3>${title}</h3>
                    <p>${newsContent}</p>
                    <div class="date">${escapeHtml(date)}</div> 
                    <a href="${readMore}" target="_blank" class="read-more">read more</a>
                </div>
            </div>
            `
        })
    }
    if (reportContainer.innerHTML == "") {
        reportContainer.innerHTML = `
                    <div class="not-found">result not found</div>
                    `
    }

}
async function fetchHoF() {
    const response = await fetch("globalRanking.json");
    const data = await response.json()
    data["2026"].forEach((element, index) => {
        const teamName = escapeHtml(element.team_name)
        const points = escapeHtml(element.points)
        const teamId = escapeHtml(element.team_id)
        const rank = index + 1
        hackersList.innerHTML += `<tr>
            <td>${rank}</td>
            <td>${teamName}</td>
            <td>${points}</td>
            <td>${teamId}</td>

        </tr>`
    })



}

function callData() {
    fetchFeedData();
    fetchOwaspData();
    fetchNistData();
    fetchHoF();
}
function setMenuOpen(open) {
    nav.classList.toggle("nav-open", open)
    navToggle.setAttribute("aria-expanded", String(open))
}

navToggle.addEventListener("click", () => {
    setMenuOpen(!nav.classList.contains("nav-open"))
})

navLinks.addEventListener("click", (event) => {
    if (event.target.closest("a") && nav.classList.contains("nav-open")) {
        setMenuOpen(false)
    }
})

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && nav.classList.contains("nav-open")) {
        setMenuOpen(false)
        navToggle.focus()
    }
})

window.addEventListener("load", callData)
search.onclick = () => {
    const searchQuery = input.value;
    fetchNistData(searchQuery)
};