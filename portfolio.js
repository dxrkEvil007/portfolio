const settings = window.portfolioSettings;
const hero = document.querySelector(".hero");
hero.classList.replace("cabin", settings.theme);
document.body.dataset.theme = settings.theme;
const visible = projects.filter(project => !settings.hidden.includes(project.cover));
const featured = settings.featured.map(id => visible.find(project => project.cover === id)).filter(Boolean);
function renderCollection(id, entries) {
  const grid = document.querySelector("#" + id + "-grid");
  document.querySelector("#" + id).hidden = !entries.length;
  entries.forEach(project => {
    const card = document.createElement("a");
    card.className = "card";
    card.href = "project.html?id=" + project.cover;
    card.innerHTML = '<span class="art"><img alt="" loading="lazy"></span>' +
      '<strong></strong><span class="caption"></span>';
    const image = card.querySelector("img");
    if (id === "featured") image.loading = "eager";
    image.className = project.cover;
    image.src = "images/" + (project.poster || project.cover + ".webp");
    card.querySelector("strong").textContent = project.title;
    card.querySelector(".caption").textContent = project.caption;
    grid.append(card);
  });
}

const visibleGames = visible.filter(project => games.includes(project));
const visibleScripts = visible.filter(project => scripts.includes(project));
renderCollection("featured", featured);
renderCollection("games", visibleGames);
renderCollection("fivem", visibleScripts);
document.querySelector('[href="#games"]').hidden = !visibleGames.length;
document.querySelector('[href="#fivem"]').hidden = !visibleScripts.length;
document.querySelector(".primary").href = featured.length ? "#featured" : visibleGames.length ? "#games" : "#fivem";

const toggle = document.querySelector("#more-scripts");
const extraScripts = Array.from(document.querySelectorAll("#fivem-grid .card")).slice(3);
toggle.hidden = !extraScripts.length;
extraScripts.forEach(card => card.hidden = true);
toggle.onclick = () => {
  const expanded = toggle.getAttribute("aria-expanded") === "false";
  toggle.setAttribute("aria-expanded", expanded);
  toggle.textContent = expanded ? "Show fewer ↑" : "View all scripts ↓";
  extraScripts.forEach(card => card.hidden = !expanded);
};

const topics = document.querySelector("#topics");
for (const [id, label] of [
  ["triad", "AI and minimax"], ["dome", "Multiplayer physics"],
  ["jump", "Touch input and object pooling"], ["ezam", "Blueprint traps and checkpoints"],
  ["zombie-maze", "Server-side session management"]
]) {
  const project = visible.find(item => item.cover === id);
  if (!project) continue;
  const button = document.createElement("a");
  button.textContent = label + " · " + project.title + " ↗";
  button.href = "project.html?id=" + project.cover;
  topics.append(button);
}
document.querySelector("#systems").hidden = !topics.children.length;
document.querySelector('[href="#systems"]').hidden = !topics.children.length;
