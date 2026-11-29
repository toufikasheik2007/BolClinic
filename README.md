# BolClinic — Voice-First Outpatient Clinic Booking

## 1. Project Overview

BolClinic is a voice-first outpatient clinic booking prototype designed to make finding doctors and requesting appointments easier.

Users can enter or speak their healthcare appointment requests and explore available sample doctors.

The prototype focuses on accessibility and regional-language interaction for users in India.

## 2. Problem Statement

Booking follow-up or walk-in appointments at neighborhood clinics can involve phone calls, waiting times and complicated online portals.

This can create difficulties for working adults, parents and students.

## 3. Proposed Solution

BolClinic provides a simple interface where users can:

- Select a preferred language.
- Enter an appointment request using text.
- Try browser-based voice recognition.
- Find a doctor using basic keyword matching.
- Create demo appointment requests.
- View saved appointment requests.
- Cancel demo requests.

## 4. Target Users

- Working adults
- Parents managing appointments for family members
- Students
- Users who prefer voice-based interaction
- Users in Tier-1 and Tier-2 Indian cities

## 5. Technology Stack

- HTML5
- CSS3
- JavaScript
- Web Speech API
- Browser Local Storage
- Visual Studio Code
- Live Server
- Docker
- Nginx
- GitHub

## 6. Project Structure

```text
BolClinic/
├── index.html
├── style.css
├── script.js
├── docker-compose.yml
├── .env.example
└── README.md
```

## 7. How to Run Locally

1. Download or clone this repository.
2. Open the BolClinic folder in Visual Studio Code.
3. Install the Live Server extension.
4. Right-click index.html.
5. Select Open with Live Server.
6. Open the displayed local website in Chrome.
7. Allow microphone permission to test voice recognition.

## 8. How to Run with Docker

Install Docker Desktop, open a terminal inside the project folder and run:

```bash
docker compose up -d
```

Open:

http://localhost:8080

To stop the container:

```bash
docker compose down
```

## 9. Current Limitations

- Doctor details and consultation fees are illustrative sample data.
- Appointment requests are stored locally in the browser.
- No real clinic appointment is reserved.
- No real SMS or WhatsApp notifications are implemented.
- Voice recognition depends on browser and device support.
- Regional-language transcription may vary and may return Romanized text.
- Doctor matching currently uses basic keyword matching.

## 10. Privacy and Safety

This is an educational demonstration prototype. Do not enter real patient information or use it for actual medical appointments.

## 11. Future Improvements

- Multilingual speech processing
- Real clinic and doctor integrations
- Verified appointment availability
- Secure backend and database
- Appointment reminders
- Patient and clinic dashboards

## 12. Project Status

Student hackathon prototype — BolClinic.