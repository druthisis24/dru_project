async function getRecommendation() {
  const mood = document.getElementById("mood").value;

  const res = await fetch(`/recommend/${mood}`);
  const data = await res.json();

  let html = `<h2>Activities</h2><ul>`;
  data.activities.forEach(a => {
    html += `<li>${a}</li>`;
  });
  html += `</ul>`;

  html += `<h2>Music</h2><ul>`;
  data.songs.forEach(song => {
    html += `<li>
      <a href="${song.url}" target="_blank">
        ▶️ ${song.name}
      </a>
    </li>`;
  });
  html += `</ul>`;

  document.getElementById("result").innerHTML = html;
}