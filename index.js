import {dates} from '/utils/dates'

const tickerArr = []
const generateReportBtn = document.querySelector('.generate-report-btn')

generateReportBtn.addEventListener('click', fetchStockData)

document.getElementById('ticket-input-form').addEventListener('submit', (e) =>{
    e.preventDefault()
    const tickerInput = document.getElementById('ticker-input').value.toUpperCase().trim()
    if(tickerInput.value.length > 2){
        generateReportBtn.disabled = false
        const newTickerStr = tickerInput.value
        tickerArr.push(newTickerStr.toUpperCase())
        tickerInput.value = ''
        renderTickers()
}else{
    const label = document.getElementsByTagName('label')[0]
    label.style.color = 'red'
    label.textContent = 'You must add at least one ticker . A ticker is a 3 letter or more code for a stock .E.g: AAPL for Apple Inc.'
})