
// =====================================
// BOLCLINIC - VOICE RECOGNITION
// =====================================

// Get elements from the HTML page
const languageSelect = document.getElementById("language");
const requestInput = document.getElementById("requestInput");
const searchButton = document.getElementById("searchButton");
const transcriptText = document.getElementById("transcriptText");
const voiceStatus = document.getElementById("voiceStatus");
const micButton = document.getElementById("micButton");

// Browser speech recognition support
const SpeechRecognition =
    window.SpeechRecognition ||
    window.webkitSpeechRecognition;

// Create speech recognition object
let recognition = null;
let isListening = false;
let finalTranscript = "";

// Show messages on the screen
function updateStatus(message) {
    voiceStatus.textContent = message;
}

// Show recognized speech
function showTranscript(text) {
    transcriptText.textContent = text;
    requestInput.value = text;
}

// Create an error banner
const errorBanner = document.createElement("p");
errorBanner.style.color = "#b45309";
errorBanner.style.background = "#fff7ed";
errorBanner.style.padding = "10px";
errorBanner.style.borderRadius = "8px";
errorBanner.style.marginTop = "12px";
errorBanner.style.display = "none";

document.querySelector(".voice-card").appendChild(errorBanner);

function showError(message) {
    errorBanner.textContent = message;
    errorBanner.style.display = "block";
}

function hideError() {
    errorBanner.textContent = "";
    errorBanner.style.display = "none";
}

// Check browser support
if (!SpeechRecognition) {
    updateStatus("Voice recognition is not supported in this browser.");
    micButton.disabled = true;
    micButton.textContent = "Voice not supported";
    showError("Please use a compatible browser such as Google Chrome, or type your request.");
} else {

    // Create recognition instance
    recognition = new SpeechRecognition();

    // Recognize one request at a time
    recognition.continuous = true;

    // Show words while the user speaks
    recognition.interimResults = true;

    // Language selection
    recognition.lang = languageSelect.value;

    // Start listening
    micButton.addEventListener("click", function () {

    if (isListening) {
        isListening = false;
        recognition.stop();

        micButton.textContent = "🎤 Start Speaking";
        updateStatus("Listening stopped. Please review your request.");
        return;
    }

    hideError();
    finalTranscript = "";

    showTranscript("Listening... Speak your full request.");

    recognition.lang = languageSelect.value;updateStatus("Listening in: " + recognition.lang);

    try {
        recognition.start();
    } catch (error) {
        showError("Please wait a moment and try again.");
    }
});
    // When listening starts
    recognition.onstart = function () {

        isListening = true;

        micButton.textContent = "⏹ Stop Listening";

        updateStatus("Listening... Please speak now.");

        hideError();
    };

    // When speech is recognized
    recognition.onresult = function (event) {

        let interimTranscript = "";
        let lowConfidence = false;

        for (
            let i = event.resultIndex;
            i < event.results.length;
            i++
        ) {

            const result = event.results[i];
            const transcript = result[0].transcript;
            console.log("Selected language:", recognition.lang);
console.log("Recognized words:", transcript);

            if (result.isFinal) {

                finalTranscript += transcript;

                if (
                    typeof result[0].confidence === "number" &&
                    result[0].confidence < 0.55
                ) {
                    lowConfidence = true;
                }

            } else {

                interimTranscript += transcript;

            }
        }

        // Display live and final speech
        const displayedText =
            finalTranscript + interimTranscript;

        if (displayedText.trim()) {
            showTranscript(displayedText);
        }

        if (lowConfidence) {
            showError(
                "Your speech may not have been recognized clearly. Please check the text and repeat if needed."
            );
        }
    };

    // When listening ends
    recognition.onend = function () {

    if (isListening) {
        updateStatus("Still listening... Continue speaking.");

        setTimeout(function () {
            if (isListening) {
                try {
                    recognition.start();
                } catch (error) {
                    updateStatus("Please press Start Speaking again.");
                    isListening = false;
                    micButton.textContent = "🎤 Start Speaking";
                }
            }
        }, 300);

        return;
    }

    micButton.textContent = "🎤 Start Speaking";

    if (finalTranscript.trim()) {
        showTranscript(finalTranscript.trim());
        updateStatus("Your request has been captured. Please review it.");
    } else {
        updateStatus("No clear speech detected. Please try again.");
        showError("Please repeat your request or type it.");
    }
};

    // Handle microphone and recognition errors
    recognition.onerror = function (event) {

        isListening = false;

        micButton.textContent = "🎤 Start Speaking";

        if (event.error === "not-allowed") {

            updateStatus("Microphone permission is required.");

            showError(
                "Please allow microphone access in Chrome settings."
            );

        } else if (event.error === "no-speech") {

            updateStatus("No speech detected.");

            showError("Please speak clearly and try again.");

        } else if (event.error === "audio-capture") {

            updateStatus("Microphone not found.");

            showError("Check that your laptop microphone is connected.");

        } else {

            updateStatus("Voice recognition encountered a problem.");

            showError(
                "Please try again or type your appointment request."
            );

        }
    };
}

// Language selection
languageSelect.addEventListener("change", function () {

    const language = languageSelect.value;

    if (recognition && isListening) {
        recognition.stop();
    }

    if (language === "en-IN") {

        updateStatus("Your English voice assistant is ready.");

    } else if (language === "hi-IN") {

        updateStatus("आपका हिंदी वॉइस असिस्टेंट तैयार है।");

    } else if (language === "te-IN") {

        updateStatus("మీ తెలుగు వాయిస్ అసిస్టెంట్ సిద్ధంగా ఉంది.");

    }

});

// Manual text search
searchButton.addEventListener("click", function () {
    const request = requestInput.value.trim();

    if (!request) {
        alert("Please enter your appointment request.");
        return;
    }

    if (recognition && isListening) {
        recognition.stop();
    }

    finalTranscript = request;
    showTranscript(request);
    hideError();

    const text = request.toLowerCase();

    let specialty = "General Physician";

    if (
        text.includes("skin") ||
        text.includes("dermatologist") ||
        text.includes("acne")
    ) {
        specialty = "Dermatologist";
    } else if (
        text.includes("heart") ||
        text.includes("cardiologist")
    ) {
        specialty = "Cardiologist";
    } else if (
        text.includes("general physician") ||
        text.includes("fever") ||
        text.includes("doctor")
    ) {
        specialty = "General Physician";
    }

    const doctors = document.querySelectorAll(".doctor-card");

    let matched = 0;

    doctors.forEach(function (doctor) {
        const details = doctor.textContent.toLowerCase();

        if (details.includes(specialty.toLowerCase())) {
            doctor.style.display = "block";
            matched++;
        } else {
            doctor.style.display = "none";
        }
    });

    if (matched > 0) {
        updateStatus(
            "We found " + matched +
            " matching doctor option(s). Please review the sample listings."
        );
    } else {
        updateStatus("No matching doctor found. Please try another request.");
    }
});

// BOLCLINIC - SAVED DEMO BOOKINGS

const bookingList = document.getElementById("bookingList");
const bookButtons = document.querySelectorAll(".book-button");

let bookings = [];

try {
    bookings = JSON.parse(
        localStorage.getItem("bolclinicBookings")
    ) || [];
} catch (error) {
    bookings = [];
}

function displayBookings() {
    bookingList.innerHTML = "";

    if (bookings.length === 0) {
        bookingList.textContent = "No demo bookings yet.";
        return;
    }

    bookings.forEach(function(item) {
        const card = document.createElement("div");

        card.style.background = "#e8ecf7";
        card.style.padding = "15px";
        card.style.margin = "10px 0";
        card.style.borderRadius = "10px";

        const title = document.createElement("h3");
        title.textContent = "Appointment Request";

        const doctor = document.createElement("p");
        doctor.textContent = "Doctor: " + item.doctor;
const fee = document.createElement("p");
fee.textContent = "Consultation Fee: " + (item.fee || "Not listed");

const status = document.createElement("p");
status.textContent = "Status: " + (item.status || "Demo booking created");

        card.appendChild(title);
        card.appendChild(doctor);
        card.appendChild(fee);
        card.appendChild(status);


const cancelButton = document.createElement("button");
cancelButton.textContent = "Cancel Request";

cancelButton.style.padding = "8px 14px";
cancelButton.style.border = "none";
cancelButton.style.borderRadius = "6px";
cancelButton.style.cursor = "pointer";

cancelButton.addEventListener("click", function() {
    bookings.splice(bookings.indexOf(item), 1);

    localStorage.setItem(
        "bolclinicBookings",
        JSON.stringify(bookings)
    );

    displayBookings();
});

card.appendChild(cancelButton);
bookingList.appendChild(card);
 });
}
displayBookings();

// BOOK APPOINTMENT BUTTON FUNCTIONALITY


bookButtons.forEach(function(button) {
    button.addEventListener("click", function() {

        const doctorCard = button.closest(".doctor-card");
        const doctorName = button.dataset.doctor || "Selected doctor";

        const feeMatch = doctorCard
            ? doctorCard.innerText.match(/₹\s?\d+/)
            : null;

        const fee = feeMatch ? feeMatch[0] : "Not listed";

        bookings.push({
            doctor: doctorName,
            fee: fee,
            status: "Demo booking created"
        });

        localStorage.setItem(
            "bolclinicBookings",
            JSON.stringify(bookings)
        );

        displayBookings();

        alert("Your appointment request has been saved!");
    });
});

