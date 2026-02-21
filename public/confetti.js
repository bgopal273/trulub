function confettiBurst() {
  const colors = ["#FF69B4", "#FFB6C1", "#FFC0CB", "#FF1493", "#C71585", "#FF00FF"];
  const heartCount = 40;
  for (let i = 0; i < heartCount; i++) {
    const heart = document.createElement("div");
    heart.innerHTML = `<svg width="28" height="24" viewBox="0 0 28 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M14 22s-8.5-6.7-11.5-10.2C-1.5 7.5 2.5 2 7.5 4.5c2.5 1.3 3.5 3.5 3.5 3.5S12.5 5.8 15 4.5C20-0.5 29 7.5 14 22z" fill="${colors[Math.floor(Math.random()*colors.length)]}"/></svg>`;
    heart.style.position = "fixed";
    heart.style.left = Math.random() * (window.innerWidth - 30) + "px";
    heart.style.top = "-30px";
    heart.style.pointerEvents = "none";
    heart.style.zIndex = "9999";
    heart.style.opacity = "1";
    heart.style.transition = "transform 0.3s";
    document.body.appendChild(heart);
    const duration = Math.random() * 2 + 2;
    const xMove = (Math.random() - 0.5) * 200;
    let startTime = null;
    function animate(currentTime) {
      if (!startTime) startTime = currentTime;
      const elapsed = (currentTime - startTime) / 1000;
      const progress = elapsed / duration;
      if (progress < 1) {
        heart.style.top = (progress * window.innerHeight) + "px";
        heart.style.left = (parseFloat(heart.style.left) + (xMove / duration / 60)) + "px";
        heart.style.opacity = 1 - progress;
        heart.style.transform = `scale(${1 + 0.2 * Math.sin(progress * Math.PI)}) rotate(${Math.sin(progress * 6) * 10}deg)`;
        requestAnimationFrame(animate);
      } else {
        heart.remove();
      }
    }
    requestAnimationFrame(animate);
  }
}
