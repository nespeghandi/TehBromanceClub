document.addEventListener("DOMContentLoaded", async () => {
    const menu = document.getElementById("site-menu");
    if (!menu) return;

    try {
        const response = await fetch("menu.html");
        if (!response.ok) throw new Error("Could not load menu");

        menu.innerHTML = await response.text();
    } catch (error) {
        console.error("Menu loading failed:", error);
    }
});
