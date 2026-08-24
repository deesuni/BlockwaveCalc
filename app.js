const tg = window.Telegram.WebApp;


/* ========================= */
/* TELEGRAM                  */
/* ========================= */

tg.ready();
tg.expand();


/* ========================= */
/* THEME                     */
/* ========================= */

function updateTheme() {

    if (tg.colorScheme === "dark") {
        document.body.dataset.theme = "dark";
    } else {
        document.body.dataset.theme = "light";
    }

}

updateTheme();


/* ========================= */
/* TAB ELEMENTS              */
/* ========================= */

const sellTab = document.getElementById("sell-tab");
const buyTab = document.getElementById("buy-tab");

const sellContent = document.getElementById("sell-content");
const buyContent = document.getElementById("buy-content");


/* ========================= */
/* SELL TAB                  */
/* ========================= */

sellTab.addEventListener("click", () => {

    sellTab.classList.add("active");
    buyTab.classList.remove("active");

    sellContent.classList.add("active");
    buyContent.classList.remove("active");

});


/* ========================= */
/* BUY TAB                   */
/* ========================= */

buyTab.addEventListener("click", () => {

    buyTab.classList.add("active");
    sellTab.classList.remove("active");

    buyContent.classList.add("active");
    sellContent.classList.remove("active");

});


/* ========================= */
/* CARD 1 INPUTS             */
/* ========================= */

const buyPrompt =
    document.getElementById("buyprompt");

const invPrompt =
    document.getElementById("invprompt");


const assetAmount =
    document.getElementById("asset-amount");


/* ========================= */
/* CARD 2 INPUT              */
/* ========================= */

const gainPrompt =
    document.getElementById("gainprompt");

const sellPoint =
    document.getElementById("sell-point");

const totalReturned =
    document.getElementById("total-returned");

const gainPercentage =
    document.getElementById("gain-percentage");


/* ========================= */
/* CARD 3 INPUT              */
/* ========================= */

const sellPrompt =
    document.getElementById("sellprompt");

const card3Gain =
    document.getElementById("card3-gain");

const card3TotalReturned =
    document.getElementById("card3-total-returned");

const card3GainPercentage =
    document.getElementById("card3-gain-percentage");


/* ========================= */
/* CARD 1 CALCULATION        */
/* ========================= */

function calculateAssetAmount() {

    const buyPrice =
        parseFloat(buyPrompt.value);

    const investment =
        parseFloat(invPrompt.value);


    if (
        Number.isNaN(buyPrice) ||
        Number.isNaN(investment)
    ) {
        assetAmount.textContent = "0";
        return;
    }


    if (buyPrice === 0) {
        assetAmount.textContent = "0";
        return;
    }


    const amount =
        investment / buyPrice;


    assetAmount.textContent =
        amount.toLocaleString(
            undefined,
            {
                maximumFractionDigits: 8
            }
        );

}


/* ========================= */
/* CARD 2 CALCULATION        */
/* ========================= */

function calculateCard2() {

    const buyPrice =
        parseFloat(buyPrompt.value);

    const investment =
        parseFloat(invPrompt.value);

    const gain =
        parseFloat(gainPrompt.value);


    if (
        Number.isNaN(buyPrice) ||
        Number.isNaN(investment) ||
        Number.isNaN(gain)
    ) {

        sellPoint.textContent = "0";
        totalReturned.textContent = "0";
        gainPercentage.textContent = "0.00%";

        return;
    }


    if (
        buyPrice === 0 ||
        investment === 0
    ) {

        sellPoint.textContent = "0";
        totalReturned.textContent = "0";
        gainPercentage.textContent = "0.00%";

        return;
    }


    /*
     * Asset amount
     *
     * invprompt / buyprompt
     */

    const assetAmountValue =
        investment / buyPrice;


    /*
     * Sell point
     *
     * (invprompt + gainprompt)
     * /
     * (invprompt / buyprompt)
     */

    const sellPointValue =
        (investment + gain) /
        assetAmountValue;


    /*
     * Total returned amount
     */

    const totalReturnedValue =
        investment + gain;


    /*
     * Gain percentage
     */

    const percentage =
        (gain / investment) * 100;


    sellPoint.textContent =
        sellPointValue.toLocaleString(
            undefined,
            {
                maximumFractionDigits: 8
            }
        );


    totalReturned.textContent =
        totalReturnedValue.toLocaleString(
            undefined,
            {
                maximumFractionDigits: 8
            }
        );


    gainPercentage.textContent =
        percentage.toLocaleString(
            undefined,
            {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2
            }
        ) + "%";

}


/* ========================= */
/* CARD 3 CALCULATION        */
/* ========================= */

function calculateCard3() {

    const buyPrice =
        parseFloat(buyPrompt.value);

    const investment =
        parseFloat(invPrompt.value);

    const sellPrice =
        parseFloat(sellPrompt.value);


    if (
        Number.isNaN(buyPrice) ||
        Number.isNaN(investment) ||
        Number.isNaN(sellPrice)
    ) {

        card3Gain.textContent = "0";
        card3TotalReturned.textContent = "0";
        card3GainPercentage.textContent = "0.00%";

        return;
    }


    if (
        buyPrice === 0 ||
        investment === 0
    ) {

        card3Gain.textContent = "0";
        card3TotalReturned.textContent = "0";
        card3GainPercentage.textContent = "0.00%";

        return;
    }


    /*
     * Asset amount
     *
     * invprompt / buyprompt
     */

    const assetAmountValue =
        investment / buyPrice;


    /*
     * Gain
     *
     * sellprompt * (invprompt / buyprompt)
     * - invprompt
     */

    const gain =
        (sellPrice * assetAmountValue) -
        investment;


    /*
     * Total returned amount
     *
     * invprompt + Gain
     */

    const totalReturned =
        investment + gain;


    /*
     * Gain percentage
     *
     * Gain / Investment * 100
     */

    const percentage =
        (gain / investment) * 100;


    card3Gain.textContent =
        gain.toLocaleString(
            undefined,
            {
                maximumFractionDigits: 8
            }
        );


    card3TotalReturned.textContent =
        totalReturned.toLocaleString(
            undefined,
            {
                maximumFractionDigits: 8
            }
        );


    card3GainPercentage.textContent =
        percentage.toLocaleString(
            undefined,
            {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2
            }
        ) + "%";

}

/* ========================= */
/* CARD A INPUTS             */
/* ========================= */

const sellPrompt2 =
    document.getElementById("sellprompt2");

const invPrompt2 =
    document.getElementById("invprompt2");

const gainPrompt2 =
    document.getElementById("gainprompt2");

const buyAt =
    document.getElementById("buy-at");
    
/* ========================= */
/* CARD A CALCULATION        */
/* ========================= */

function calculateCardA() {

    const sellPrice =
        parseFloat(sellPrompt2.value);

    const investment =
        parseFloat(invPrompt2.value);

    const gain =
        parseFloat(gainPrompt2.value);


    if (
        Number.isNaN(sellPrice) ||
        Number.isNaN(investment) ||
        Number.isNaN(gain)
    ) {

        buyAt.textContent = "0";
        return;
    }


    if (
        sellPrice === 0 ||
        investment === 0
    ) {

        buyAt.textContent = "0";
        return;
    }


    /*
     * Buy at
     *
     * invprompt2 /
     * ((gainprompt2 + invprompt2) / sellprompt2)
     */

    const result =
        investment /
        ((gain + investment) / sellPrice);


    buyAt.textContent =
        result.toLocaleString(
            undefined,
            {
                maximumFractionDigits: 8
            }
        );

}

sellPrompt2.addEventListener(
    "input",
    updateCalculations
);

invPrompt2.addEventListener(
    "input",
    updateCalculations
);

gainPrompt2.addEventListener(
    "input",
    updateCalculations
);

/* ========================= */
/* UPDATE ALL CALCULATIONS   */
/* ========================= */

function updateCalculations() {

    calculateAssetAmount();
    calculateCard2();
    calculateCard3();
    calculateCardA();

}


buyPrompt.addEventListener(
    "input",
    updateCalculations
);

invPrompt.addEventListener(
    "input",
    updateCalculations
);

gainPrompt.addEventListener(
    "input",
    updateCalculations
);

sellPrompt.addEventListener(
    "input",
    updateCalculations
);


/* ========================= */
/* CLEAR BUTTONS              */
/* ========================= */

const clearButtons =
    document.querySelectorAll(".clear-button");


clearButtons.forEach((button) => {

    button.addEventListener("click", () => {

        const targetId =
            button.dataset.target;

        const target =
            document.getElementById(targetId);


        if (!target) {
            return;
        }


        target.value = "";


        updateCalculations();


        target.focus();

    });

});
