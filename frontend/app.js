const API = "http://localhost:3000";

// Cargar películas
fetch(`${API}/movies`)
  .then(res => res.json())
  .then(data => {
    const list = document.getElementById("movies");
    data.forEach(m => {
      const li = document.createElement("li");
      li.textContent = m.title;
      list.appendChild(li);
    });
  });

// Obtener recomendaciones
function getRecommendations() {
  fetch(`${API}/recommendations/Juan`)
    .then(res => res.json())
    .then(data => {
      const list = document.getElementById("recs");
      list.innerHTML = "";
      data.forEach(m => {
        const li = document.createElement("li");
        li.textContent = m.title;
        list.appendChild(li);
      });
    });
}