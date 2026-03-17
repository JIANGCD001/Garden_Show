// Simple JS to include HTML fragments
function includeHTML() {
  var elements = document.querySelectorAll('[data-include]');
  elements.forEach(function(el) {
    var file = el.getAttribute('data-include');
    fetch(file)
      .then(resp => {
        if (resp.ok) return resp.text();
        throw new Error('Page not found');
      })
      .then(html => {
        el.innerHTML = html;
        // Recursively call to allow nested includes
        includeHTML();
      })
      .catch(err => {
        el.innerHTML = "Could not load " + file;
      });
  });
}
window.addEventListener('DOMContentLoaded', includeHTML);