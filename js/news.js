const newsGrid = document.getElementById("newsGrid");
if (newsGrid){
  newsData.forEach(n => {
    newsGrid.innerHTML += `
      <div class="card">
        <div class="card-img">${n.emoji}</div>
        <div class="card-body">
          <span class="badge">${n.date}</span>
          <h3>${n.title}</h3>
          <p>${n.excerpt}</p>
        </div>
      </div>`;
  });
}