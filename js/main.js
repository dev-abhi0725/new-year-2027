
document.addEventListener("DOMContentLoaded", () => {
    console.log("New Year 2027 website initialized!");
});
gsap.registerPlugin(SplitText);

gsap.from(".welcome-title", {
    y: 80,
    opacity: 0,
    duration: 1.5,
    ease: "power4.out"
});
