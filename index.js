let billAmount = document.getElementById('bill-amount')
let tipPercentage = document.getElementById('tip-percentage')
let tipResult = document.getElementById('tip-result')

function calculateTip() {
    let bill = Number(billAmount.value)
    let tip = Number(tipPercentage.value)

    let finalTip = (bill * tip) / 100

    tipResult.innerText = "Tip Amount: $" + finalTip.toFixed(2)
}

