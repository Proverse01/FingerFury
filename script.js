const quotes = [
     "The quick brown fox jumps over the lazy dog",
    "Practice makes perfect so keep on typing every day",
    "JavaScript is the language of the web and it is powerful",
    "Success is not final failure is not fatal it is the courage to continue",
    "The secret of getting ahead is getting started one step at a time"
]
let currentQuote = []
let timerInterval = null
let timeLeft = 60
let isTyping = false

const quoteDisplay = document.getElementById('quote-display')
const quoteInput = document.getElementById('quote-input')
const timerEl = document.getElementById('timer')
const wpmEl = document.getElementById('wpm')
const accuracyEl = document.getElementById('accuracy')
const restartBtn = document.getElementById('restart-btn')
function getRandomQuote(){
    const randomIndex = Math.floor(Math.random() * quotes.length)
    return quotes[randomIndex]
}
function displayQuote(){
    const quote = getRandomQuote()
    currentQuote = quote.split('')

    quoteDisplay.innerHTML = currentQuote
    .map((letter, index) => {
        return `<span id="letter-${index}">${letter}</span>`
    })
    .join('')
}
displayQuote()
function startTimer() {
    if (isTyping) return

    isTyping = true

    timerInterval = setInterval(() => {
        timeLeft--
        timerEl.textContent = timeLeft

        if (timeLeft === 0) {
            clearInterval(timerInterval)
            quoteInput.disabled = true
        }
    }, 1000)
}
function calculateWPM() {
    const wordsTyped = quoteInput.value.trim().split(' ').length
    const minutesElapsed = (60 - timeLeft) / 60
    
    if (minutesElapsed === 0) return 0
    
    return Math.round(wordsTyped / minutesElapsed)
}
function calculateAccuracy() {
    const typed = quoteInput.value.split('')
    
    if (typed.length === 0) return 100

    let correct = 0

    typed.forEach((letter, index) => {
        if (letter === currentQuote[index]) {
            correct++
        }
    })

    return Math.round((correct / typed.length) * 100)
}
quoteInput.addEventListener('input', () => {
    startTimer()

    const typedValue = quoteInput.value.split('')

    currentQuote.forEach((letter, index) => {
        const letterEl = document.getElementById(`letter-${index}`)

        if (typedValue[index] == null) {
            letterEl.classList.remove('correct', 'incorrect', 'current')
        } else if (typedValue[index] === letter) {
            letterEl.classList.remove('incorrect', 'current')
            letterEl.classList.add('correct')
        } else {
            letterEl.classList.remove('correct', 'current')
            letterEl.classList.add('incorrect')
        }
    })

    wpmEl.textContent = calculateWPM()
    accuracyEl.textContent = calculateAccuracy()

    if (quoteInput.value.length === currentQuote.length) {
    showResult()
}
})
function showResult() {
    clearInterval(timerInterval)
    quoteInput.disabled = true

    const accuracy = calculateAccuracy()
    const wpm = calculateWPM()
    const timeTaken = 60 - timeLeft
    saveHighScore(wpm, timeTaken, accuracy)  

    const resultBox = document.getElementById('result')
    const resultTitle = document.getElementById('result-title')
    const resultMessage = document.getElementById('result-message')

    document.getElementById('result-time').textContent = timeTaken
    document.getElementById('result-wpm').textContent = wpm
    document.getElementById('result-accuracy').textContent = accuracy

    if (accuracy === 100) {
        resultTitle.textContent = ' Burning Fingers🔥!'
        resultTitle.style.color = '#00e676'
        resultMessage.textContent = '👌Blazing accuracy! You didn\'t miss a single letter!'
    } else if (accuracy >= 95) {
        resultTitle.textContent = '⚡ Furious Fingers!'
        resultTitle.style.color = '#00e676'
        resultMessage.textContent = 'Perfect fury! Your fingers are on fire!'
    } else if (accuracy >= 80) {
        resultTitle.textContent = '👏 Fury Unleashed!'
        resultTitle.style.color = '#00d4ff'
        resultMessage.textContent = 'Great speed! Sharpen those fingers and go again!'
    } else if (accuracy >= 75) {
        resultTitle.textContent = '🫤 probably not Bad, get those fingers to work!'
        resultTitle.style.color = '#f7b731'
        resultMessage.textContent = '😏Decent fury! Slow down and strike with precision!'
    } else {
        resultTitle.textContent = '👀'
        resultTitle.style.color = '#ff3d71'
        resultMessage.textContent = 'You should definitely give it another try, you\'re better than this. C\'mon.'
    }

    resultBox.style.display = 'block'
}  
function restartGame() {
    timeLeft = 60
    isTyping = false
    clearInterval(timerInterval)

    quoteInput.value = ''
    quoteInput.disabled = false
    quoteInput.focus()

    timerEl.textContent = '60'
    wpmEl.textContent = '0'
    accuracyEl.textContent = '100'

    document.getElementById('result').style.display = 'none'

    displayQuote()
}

restartBtn.addEventListener('click', restartGame)
function loadHighScore() {
    const hs = JSON.parse(localStorage.getItem('fingerFuryHS'))

    if (hs) {
        document.getElementById('hs-wpm').textContent = hs.wpm
        document.getElementById('hs-time').textContent = hs.time
        document.getElementById('hs-accuracy').textContent = hs.accuracy
    }
}

function saveHighScore(wpm, time, accuracy) {
    const existing = JSON.parse(localStorage.getItem('fingerFuryHS'))

    // only save if new wpm is better than existing
    if (!existing || wpm > existing.wpm) {
        const newHS = { wpm, time, accuracy }
        localStorage.setItem('fingerFuryHS', JSON.stringify(newHS))
        loadHighScore()
    }
    loadHighScore()  
}