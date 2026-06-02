const text = [
  "Information Systems Student",
  "Digital Content Creator",
  "Technology Enthusiast",
];

let count = 0;
let index = 0;

function typeEffect() {
  let current = text[count];

  document.getElementById("typing").innerHTML = current.slice(0, index++);

  if (index > current.length) {
    count++;

    index = 0;

    if (count >= text.length) {
      count = 0;
    }

    setTimeout(typeEffect, 1000);
  } else {
    setTimeout(typeEffect, 100);
  }
}

typeEffect();

document.getElementById("emailBtn").addEventListener("click", function () {
  window.location.href = "mailto:andrryynn21@gmail.com";
});
function showSchool(type) {
  if (type === "smk") {
    alert(
      "SMKN 1 Kragilan\n\nJurusan Rekayasa Perangkat Lunak (RPL)\n\nDi sekolah ini saya mulai mempelajari dasar-dasar pemrograman, jaringan komputer, dan teknologi informasi.",
    );
  }

  if (type === "unpam") {
    alert(
      "Universitas Pamulang Kampus Serang\n\nFakultas Ilmu Komputer\nProgram Studi Sistem Informasi\n\nSaat ini saya sedang mengembangkan kemampuan di bidang teknologi informasi, sistem informasi, dan pengembangan website.",
    );
  }
}
const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {
  if (window.scrollY > 300) {
    topBtn.style.display = "block";
  } else {
    topBtn.style.display = "none";
  }
});

topBtn.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});
document.getElementById("copyright").innerHTML =
  `© ${new Date().getFullYear()} Reno Andrian`;
