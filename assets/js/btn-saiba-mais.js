document.getElementById("btn-saibaMais").addEventListener("click", () => {
  const aside = document.getElementById("sobre");

  if (aside.style.display === "none" || aside.style.display === "") {
    aside.style.display = "block"; // mostra
  } else {
    aside.style.display = "none"; // esconde se já estiver visível
  }
});
