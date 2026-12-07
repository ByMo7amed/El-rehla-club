const faqList = document.getElementById("faqList");
if (faqList){
  faqData.forEach((item, i) => {
    faqList.innerHTML += `
      <div class="faq-item">
        <div class="faq-q">${item.q} <span class="icon">+</span></div>
        <div class="faq-a">${item.a}</div>
      </div>`;
  });

  document.querySelectorAll(".faq-q").forEach(q => {
    q.addEventListener("click", () => {
      q.parentElement.classList.toggle("open");
    });
  });
}