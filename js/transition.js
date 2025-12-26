function redirectWithAnimation(url) {
  document.body.classList.add("fade-out");

  setTimeout(() => {
    window.location.href = url;
  }, 400); // must match fadeOut duration
}
