const tg = window.Telegram.WebApp;

tg.ready();
tg.expand();

const sellTab = document.getElementById("sell-tab");
const buyTab = document.getElementById("buy-tab");

const sellContent = document.getElementById("sell-content");
const buyContent = document.getElementById("buy-content");


sellTab.addEventListener("click", () => {

    sellTab.classList.add("active");
    buyTab.classList.remove("active");

    sellContent.classList.add("active");
    buyContent.classList.remove("active");

});


buyTab.addEventListener("click", () => {

    buyTab.classList.add("active");
    sellTab.classList.remove("active");

    buyContent.classList.add("active");
    sellContent.classList.remove("active");

});
