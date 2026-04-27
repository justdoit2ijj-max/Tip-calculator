const bill = document.getElementById('bill');
const customTip = document.querySelector('.custom-btn');
const noOfPeople = document.getElementById('NoOfPeople');
const tip = document.getElementById('TipAmount');
const amountPerPerson = document.getElementById('AmountPerPerson');
const reset = document.getElementById('reset');
const btns = document.querySelectorAll('.btn:not(.custom-btn)');
let currentTipPercentage = 0;
function Calculate(tipinpercentage) {
    let Bill = Number(bill.value);
    let NoOfPeople = Number(noOfPeople.value);
    let Tip = Bill * (tipinpercentage / 100);
    tip.value = Tip.toFixed(2);
    if (NoOfPeople > 0) {
        let AmountPerPerson = (Bill + Tip) / NoOfPeople;
        amountPerPerson.value = AmountPerPerson.toFixed(2);
    } else {
        amountPerPerson.value = "Error";
    }
}
reset.addEventListener('click', () => {
    bill.value = "";
    customTip.value = "";
    noOfPeople.value = "";
    tip.value = "";
    amountPerPerson.value = "";
    currentTipPercentage = 0;
})
btns.forEach(btn => {
    btn.style.backgroundColor = "";
    btn.style.color = "";
})
btns.forEach(btn => {
    btn.addEventListener('click', () => {
        btns.forEach(b => {
            b.style.backgroundColor = "";
            b.style.color = "";
        });

        btn.style.backgroundColor = "hsl(172, 67%, 45%)";
        btn.style.color = "hsl(183, 100%, 15%)";
        let currentTipPercentage = parseInt(btn.textContent);
        Calculate(currentTipPercentage)
    });
});
bill.addEventListener('input', () => {
    if (currentTipPercentage > 0) {
        Calculate(currentTipPercentage);
    }
});
noOfPeople.addEventListener('input', () => {
    if (currentTipPercentage > 0) {
        Calculate(currentTipPercentage);
    }
});
customTip.addEventListener('input', () => {
    currentTipPercentage = Number(customTip.value);
    if (currentTipPercentage > 0) {
        Calculate(currentTipPercentage);
    }
});