function initHeader() {
  let header = document.getElementById("header");
  header.innerHTML = getHeaderTemplate();
}

function goToLibrary() {
  window.location.href = "/quizly/pages/library.html";
}

function goToLogin() {
  window.location.href = "/quizly/pages/login.html";
}
