const visible = projects.filter(item => !window.portfolioSettings.hidden.includes(item.cover));
const id = new URLSearchParams(location.search).get("id");
const project = visible.find(item => item.cover === id);
const video = document.querySelector("video");
const still = document.querySelector("#still");
const versions = document.querySelector("#versions");
document.body.dataset.theme = window.portfolioSettings.theme;

function selectMedia(source, button) {
  video.pause();
  if (project.videos?.length) {
    video.hidden = false;
    video.poster = "images/" + project.poster;
    video.src = "videos/" + source + ".mp4";
  } else {
    still.hidden = false;
    still.src = "images/" + source;
    still.alt = project.title;
  }
  for (const choice of versions.children) {
    choice.setAttribute("aria-pressed", choice === button);
  }
}

function displayProject() {
  document.title = project.title + " | Abdul Bashith";
  document.querySelector("article").hidden = false;
  document.querySelector("#title").textContent = project.title;
  document.querySelector("#tools").textContent = project.tools;
  document.querySelector("#summary").textContent = project.caption;
  document.querySelector("#status").textContent = project.status || "";
  document.querySelector("#description").textContent = project.description;
  const isScript = scripts.includes(project);
  document.querySelector("#credit").textContent = isScript ? credit : "";
  const back = document.querySelector("#back");
  back.href = isScript ? "index.html#fivem" : "index.html#games";
  back.textContent = isScript ? "← Back to FiveM scripts" : "← Back to games";
  const next = visible[(visible.indexOf(project) + 1) % visible.length];
  const link = document.querySelector("#next");
  link.hidden = next === project;
  link.href = "project.html?id=" + next.cover;
  link.textContent = "Next project · " + next.title + " →";

  const sources = project.videos?.length ? project.videos : [project.poster || project.cover + ".webp"];
  if (project.image) sources.push(project.image + ".webp");
  const labels = project.videos?.length ? ["Store Robbery V2", "Original showcase"] : ["Cover", "Gameplay"];
  if (sources.length > 1) {
    versions.hidden = false;
    sources.forEach((source, index) => {
      const button = document.createElement("button");
      button.textContent = labels[index];
      button.onclick = () => selectMedia(source, button);
      versions.append(button);
    });
  }
  selectMedia(sources[0], versions.firstElementChild);
}
if (project) displayProject();
else document.querySelector("#unavailable").hidden = false;
