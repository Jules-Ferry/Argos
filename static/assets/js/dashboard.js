const sidebar = document.getElementById("sidebar")

sidebar.querySelector("img").addEventListener("click", () => {
    sidebar.classList.toggle("expanded")
})