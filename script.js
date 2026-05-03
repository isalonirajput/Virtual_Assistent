let btn = document.querySelector("#btn")
let content = document.querySelector("#content")
let voice = document.querySelector("#voice")

function speak(text) {
    window.speechSynthesis.cancel()
    let text_speak = new SpeechSynthesisUtterance(text)
    text_speak.rate = 1
    text_speak.pitch = 1
    text_speak.volume = 1
    text_speak.lang = "en-GB"
    let voices = window.speechSynthesis.getVoices()
    let preferred = voices.find(v => v.lang === "en-GB" || v.lang === "en-US")
    if (preferred) text_speak.voice = preferred
    window.speechSynthesis.speak(text_speak)
}

window.speechSynthesis.onvoiceschanged = () => { window.speechSynthesis.getVoices() }

let SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition

if (!SpeechRecognition) {
    content.innerText = "Sorry, your browser does not support voice recognition."
    btn.disabled = true
} else {
    let recognition = new SpeechRecognition()
    recognition.lang = "en-US"
    recognition.interimResults = false
    recognition.maxAlternatives = 1

    recognition.onresult = (event) => {
        let transcript = event.results[event.resultIndex][0].transcript
        content.innerText = transcript

        // "shifra" / "shipra" remove karke clean command banao
        let cleaned = transcript.toLowerCase()
            .replace(/\bshifra\b/gi, "")
            .replace(/\bshipra\b/gi, "")
            .replace(/\bsifra\b/gi, "")
            .trim()

        takeCommand(cleaned)
    }

    recognition.onerror = (event) => {
        voice.style.display = "none"
        btn.style.display = "flex"
        content.innerText = event.error === "not-allowed"
            ? "Microphone access denied. Please allow mic."
            : "Click here to talk to me"
    }

    recognition.onend = () => {
        voice.style.display = "none"
        btn.style.display = "flex"
    }

    btn.addEventListener("click", () => {
        recognition.start()
        voice.style.display = "block"
        btn.style.display = "none"
        content.innerText = "Listening..."
    })

    function takeCommand(msg) {
        voice.style.display = "none"
        btn.style.display = "flex"

        // ✅ GREETING
        if (msg.includes("hello") || msg.includes("hey") || msg.includes("hi")) {
            speak("Hello! What can I help you with?")
        }

        // ✅ WHO ARE YOU
        else if (msg.includes("who are you")) {
            speak("I am Shifra, your virtual assistant, created by Ayush Sir.")
        }

        // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
        // ✅ YOUTUBE — sab tarah ke commands
        // "open youtube", "youtube open", "play youtube",
        // "go to youtube", "launch youtube", "start youtube"
        // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
        else if (msg.includes("youtube")) {
            // Search on YouTube — "play despacito on youtube" / "search youtube for songs"
            let searchMatch = msg.match(/(?:play|search|find|look up|search for)\s+(.+?)\s+(?:on youtube|in youtube|youtube)/i)
                           || msg.match(/youtube\s+(?:for|search for|play)\s+(.+)/i)
            if (searchMatch && searchMatch[1]) {
                let query = searchMatch[1].trim()
                speak("Searching YouTube for " + query)
                window.open("https://www.youtube.com/results?search_query=" + encodeURIComponent(query), "_blank")
            } else {
                speak("Opening YouTube...")
                window.open("https://youtube.com/", "_blank")
            }
        }

        // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
        // ✅ GOOGLE — open karo ya search karo
        // "open google", "search google for html",
        // "what is html", "how to make a website"
        // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
        else if (
            msg.includes("open google") ||
            msg.includes("go to google") ||
            msg.includes("launch google") ||
            msg === "google"
        ) {
            speak("Opening Google...")
            window.open("https://google.com/", "_blank")
        }
        else if (
            msg.includes("search") ||
            msg.startsWith("what is") ||
            msg.startsWith("what are") ||
            msg.startsWith("how to") ||
            msg.startsWith("how do") ||
            msg.startsWith("who is") ||
            msg.startsWith("where is") ||
            msg.startsWith("when is") ||
            msg.startsWith("why is") ||
            msg.startsWith("tell me about") ||
            msg.startsWith("find") ||
            msg.startsWith("show me") ||
            msg.includes("on google") ||
            msg.includes("search for")
        ) {
            // Clean "search for", "search google for", "tell me about" etc.
            let query = msg
                .replace(/search google for/gi, "")
                .replace(/search for/gi, "")
                .replace(/search/gi, "")
                .replace(/on google/gi, "")
                .replace(/tell me about/gi, "")
                .replace(/show me/gi, "")
                .trim()
            speak("Searching Google for " + query)
            window.open("https://www.google.com/search?q=" + encodeURIComponent(query), "_blank")
        }

        // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
        // ✅ WHATSAPP
        // "open whatsapp", "go to whatsapp"
        // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
        else if (msg.includes("whatsapp")) {
            speak("Opening WhatsApp...")
            // Mobile pe app khulega, desktop pe web
            let isMobile = /Android|iPhone|iPad/i.test(navigator.userAgent)
            if (isMobile) {
                window.open("whatsapp://", "_blank")
            } else {
                window.open("https://web.whatsapp.com/", "_blank")
            }
        }

        // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
        // ✅ OTHER WEBSITES
        // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
        else if (msg.includes("facebook")) {
            speak("Opening Facebook...")
            window.open("https://facebook.com/", "_blank")
        }
        else if (msg.includes("instagram")) {
            speak("Opening Instagram...")
            window.open("https://instagram.com/", "_blank")
        }
        else if (msg.includes("twitter") || msg.includes("x.com")) {
            speak("Opening Twitter...")
            window.open("https://twitter.com/", "_blank")
        }
        else if (msg.includes("gmail")) {
            speak("Opening Gmail...")
            window.open("https://mail.google.com/", "_blank")
        }
        else if (msg.includes("maps")) {
            speak("Opening Google Maps...")
            window.open("https://maps.google.com/", "_blank")
        }
        else if (msg.includes("calculator")) {
            speak("Opening Calculator...")
            window.open("calculator://")
        }

        // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
        // ✅ TIME / DATE / DAY
        // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
        else if (msg.includes("time")) {
            let time = new Date().toLocaleString(undefined, { hour: "numeric", minute: "numeric" })
            speak("The current time is " + time)
        }
        else if (msg.includes("date") || msg.includes("today")) {
            let date = new Date().toLocaleString(undefined, { day: "numeric", month: "long", year: "numeric" })
            speak("Today's date is " + date)
        }
        else if (msg.includes("day")) {
            let days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"]
            speak("Today is " + days[new Date().getDay()])
        }

        // ✅ SMALL TALK
        else if (msg.includes("joke")) {
            speak("Why don't scientists trust atoms? Because they make up everything!")
        }
        else if (msg.includes("thank you") || msg.includes("thanks")) {
            speak("You are welcome! Happy to help.")
        }
        else if (msg.includes("bye") || msg.includes("goodbye")) {
            speak("Goodbye! Have a great day!")
        }

        // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
        // ✅ DEFAULT — Google search
        // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
        else {
            let query = msg.trim()
            if (query.length > 0) {
                speak("This is what I found on the internet regarding " + query)
                window.open("https://www.google.com/search?q=" + encodeURIComponent(query), "_blank")
            } else {
                speak("Sorry, I did not catch that. Please try again.")
                content.innerText = "Click here to talk to me"
            }
        }
    }
}