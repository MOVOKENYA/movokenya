const form = document.getElementById("uploadForm");
const videosDiv = document.getElementById("videos");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const formData = new FormData(form);

  await fetch("/upload", {
    method: "POST",
    body: formData
  });

  loadVideos();
});

async function loadVideos() {
  const res = await fetch("/videos");
  const videos = await res.json();

  videosDiv.innerHTML = "";

  videos.forEach(video => {
    videosDiv.innerHTML += `
      <video controls>
        <source src="${video.url}" type="video/mp4">
      </video>
    `;
  });
}

loadVideos();let inactivityTimer;

function resetTimer(){

  clearTimeout(inactivityTimer);

  inactivityTimer = setTimeout(() => {
      lockVideo();
  }, 15 * 60 * 1000);

}

document.addEventListener("mousemove", resetTimer);
document.addEventListener("click", resetTimer);
document.addEventListener("keydown", resetTimer);

function lockVideo(){
   document.getElementById("overlay").style.display = "flex";
   document.getElementById("premiumVideo").pause();
}