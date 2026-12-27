// Dark-mode toggle
document.getElementById("theme-toggle").addEventListener("click", function () {
  var root = document.documentElement;
  var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
  root.setAttribute("data-theme", next);
  localStorage.setItem("theme", next);
});

// Abstract toggles on publication entries
document.querySelectorAll('[data-toggle="abs"]').forEach(function (btn) {
  btn.addEventListener("click", function () {
    var box = btn.closest(".pub-body").querySelector(".pub-abstract");
    box.hidden = !box.hidden;
    btn.classList.toggle("open", !box.hidden);
  });
});
