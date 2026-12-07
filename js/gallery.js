const galleryGrid = document.getElementById("galleryGrid");
if (galleryGrid){
  galleryData.forEach(g => {
    galleryGrid.innerHTML += `
      <div class="gallery-item" title="${g.caption}">${g.emoji}</div>`;
  });
}