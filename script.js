


/* =====================================
   OM VEDIC SERVICES - WEBSITE FUNCTIONS
===================================== */

// WHATSAPP NUMBER
const whatsappNumber = "919986572778";


// BOOKING FORM
document.addEventListener("DOMContentLoaded", function () {

    const bookingForm = document.getElementById("bookingForm");

    if (bookingForm) {

        bookingForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const name = document.getElementById("name").value.trim();
            const phone = document.getElementById("phone").value.trim();
            const pooja = document.getElementById("pooja").value;
            const date = document.getElementById("date").value;
            const message = document.getElementById("message").value.trim();

            if (!name || !phone || !pooja || !date) {
                alert("Please fill in all required details.");
                return;
            }

            const text = `NAMASTE!

I would like to enquire about a pooja.

Name: ${name}
Phone Number: ${phone}
Pooja Required: ${pooja}
Preferred Date: ${date}
Location / Additional Details: ${message}

Please contact me regarding the booking.

Thank you!
OM POOJA SERVICES`;

            const whatsappURL =
                `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;

            // Opens WhatsApp in the same tab
            window.location.href = whatsappURL;

        });

    }


    // LANGUAGE TRANSLATIONS

    const translations = {

        en: {
            home: "Home",
            about: "About Us",
            services: "Our Services",
            materials: "Pooja Materials",
            contact: "Contact",
            book: "Book a Pooja",
            explore: "Explore Services",
            bookNow: "Book Now",
            aboutTitle: "About Us",
            serviceTitle: "Poojas & Religious Services",
            materialTitle: "Pooja Materials & Arrangements",
            contactTitle: "Book Your Pooja",
            tagline: "Bringing Divine Blessings Into Your Home"
        },

        ta: {
            home: "முகப்பு",
            about: "எங்களைப் பற்றி",
            services: "சேவைகள்",
            materials: "பூஜை பொருட்கள்",
            contact: "தொடர்பு",
            book: "பூஜையை முன்பதிவு செய்ய",
            explore: "சேவைகளைப் பார்க்க",
            bookNow: "முன்பதிவு செய்ய",
            aboutTitle: "எங்களைப் பற்றி",
            serviceTitle: "பூஜைகள் மற்றும் ஆன்மீக சேவைகள்",
            materialTitle: "பூஜை பொருட்கள் மற்றும் ஏற்பாடுகள்",
            contactTitle: "உங்கள் பூஜையை முன்பதிவு செய்யுங்கள்",
            tagline: "உங்கள் வீட்டிற்கு தெய்வீக ஆசீர்வாதங்களை கொண்டு வருகிறோம்"
        },

        kn: {
            home: "ಮುಖಪುಟ",
            about: "ನಮ್ಮ ಬಗ್ಗೆ",
            services: "ನಮ್ಮ ಸೇವೆಗಳು",
            materials: "ಪೂಜಾ ಸಾಮಗ್ರಿಗಳು",
            contact: "ಸಂಪರ್ಕಿಸಿ",
            book: "ಪೂಜೆ ಬುಕ್ ಮಾಡಿ",
            explore: "ಸೇವೆಗಳನ್ನು ನೋಡಿ",
            bookNow: "ಈಗ ಬುಕ್ ಮಾಡಿ",
            aboutTitle: "ನಮ್ಮ ಬಗ್ಗೆ",
            serviceTitle: "ಪೂಜೆಗಳು ಮತ್ತು ಧಾರ್ಮಿಕ ಸೇವೆಗಳು",
            materialTitle: "ಪೂಜಾ ಸಾಮಗ್ರಿಗಳು ಮತ್ತು ವ್ಯವಸ್ಥೆಗಳು",
            contactTitle: "ನಿಮ್ಮ ಪೂಜೆಯನ್ನು ಬುಕ್ ಮಾಡಿ",
            tagline: "ನಿಮ್ಮ ಮನೆಗೆ ದೈವಿಕ ಆಶೀರ್ವಾದಗಳನ್ನು ತರುತ್ತೇವೆ"
        },

        hi: {
            home: "होम",
            about: "हमारे बारे में",
            services: "हमारी सेवाएं",
            materials: "पूजा सामग्री",
            contact: "संपर्क करें",
            book: "पूजा बुक करें",
            explore: "सेवाएं देखें",
            bookNow: "अभी बुक करें",
            aboutTitle: "हमारे बारे में",
            serviceTitle: "पूजा और धार्मिक सेवाएं",
            materialTitle: "पूजा सामग्री और व्यवस्थाएं",
            contactTitle: "अपनी पूजा बुक करें",
            tagline: "आपके घर में दिव्य आशीर्वाद लाते हैं"
        },

        te: {
            home: "హోమ్",
            about: "మా గురించి",
            services: "మా సేవలు",
            materials: "పూజా సామగ్రి",
            contact: "సంప్రదించండి",
            book: "పూజ బుక్ చేయండి",
            explore: "సేవలను చూడండి",
            bookNow: "ఇప్పుడే బుక్ చేయండి",
            aboutTitle: "మా గురించి",
            serviceTitle: "పూజలు మరియు ఆధ్యాత్మిక సేవలు",
            materialTitle: "పూజా సామగ్రి మరియు ఏర్పాట్లు",
            contactTitle: "మీ పూజను బుక్ చేయండి",
            tagline: "మీ ఇంటికి దైవిక ఆశీర్వాదాలను తీసుకువస్తాము"
        }

    };


    // LANGUAGE SELECTOR

    const languageSelect = document.getElementById("languageSelect");

    if (languageSelect) {

        languageSelect.addEventListener("change", function () {

            const language = languageSelect.value;
            const selected = translations[language];

            if (!selected) return;

            // Translate navigation and buttons
            document.querySelectorAll("[data-i18n]").forEach(function (element) {

                const key = element.getAttribute("data-i18n");

                if (selected[key]) {
                    element.textContent = selected[key];
                }

            });

            // Translate section headings
            document.querySelector(".about h2").textContent =
                selected.aboutTitle;

            document.querySelector(".services h2").textContent =
                selected.serviceTitle;

            document.querySelector(".materials h2").textContent =
                selected.materialTitle;

            document.querySelector(".contact h2").textContent =
                selected.contactTitle;

            // Translate homepage tagline
            document.querySelector(".tagline").textContent =
                selected.tagline;

        });

    }

});
