const body = document.querySelector("body");

body.addEventListener("mousemove", (e) => {
  const x = e.clientX;
  const y = e.clientY;
  const span = document.createElement("span");
  span.style.left = x + "px";
  span.style.top = y + "px";
  body.appendChild(span);
  setTimeout(() => {
    span.remove();
  }, 1000);
});
