const treatments = [
    {
        id: 1,
        name: "Plastic Surgery",
        description: "Personalized surgical aesthetic solutions.",
        details: "Individual surgical consultations focused on facial and body aesthetics. Each treatment plan considers anatomy, personal goals, potential risks and recovery.",
        image: "images/surgery.png"
    },
    {
        id: 2,
        name: "Dermatology",
        description: "Advanced care for healthy skin.",
        details: "Personalized skin consultations and treatments addressing acne, pigmentation, skin texture and other dermatological concerns.",
        image: "images/dermatology.png"
    },
    {
        id: 3,
        name: "Injectables",
        description: "Non-surgical aesthetic treatments.",
        details: "Non-surgical aesthetic procedures, including dermal fillers and botulinum toxin treatments. Each treatment is planned according to individual anatomy, goals and medical suitability.",
        image: "images/injectables.png"
    },
    {
        id: 4,
        name: "Electrolysis",
        description: "Precision permanent hair removal.",
        details: "Permanent hair removal using a fine probe to target individual hair follicles. Treatment plans are tailored to the selected body area and individual hair growth patterns.",
        image: "images/electrolysis.png"
    },
    {
        id: 5,
        name: "Laser Treatments",
        description: "Advanced laser-based skin treatments.",
        details: "Laser-based procedures addressing unwanted hair, pigmentation and uneven skin texture. Treatment options are selected according to skin type and individual needs.",
        image: "images/laser.png"
    },
    {
        id: 6,
        name: "Face & Body Care",
        description: "Personalized face and body treatments.",
        details: "Personalized facial and body treatments focused on skin hydration, texture and overall skin health, combining modern technology with professional care.",
        image: "images/care.png"
    }
];
const treatmentsGrid = document.getElementById("treatmentsGrid");

treatments.forEach(treatment => {
    treatmentsGrid.innerHTML += `
        <article class="treatment-card">
            <img src="${treatment.image}" alt="${treatment.name}">

            <div class="treatment-content">
                <span class="treatment-number">0${treatment.id}</span>

                <h3>${treatment.name}</h3>

                <p>${treatment.description}</p>

             <button class="treatment-btn" data-id="${treatment.id}">
                    Learn more →
                </button>
            </div>
        </article>
    `;
});
const treatmentModal = document.getElementById("treatmentModal");
const modalImage = document.getElementById("modalImage");
const modalTitle = document.getElementById("modalTitle");
const modalDescription = document.getElementById("modalDescription");
const closeModal = document.getElementById("closeModal");

const treatmentButtons = document.querySelectorAll(".treatment-btn");
treatmentButtons.forEach(button => {
    button.addEventListener("click", () => {

        const id = Number(button.dataset.id);

        const selectedTreatment = treatments.find(
            treatment => treatment.id === id
        );

        modalImage.src = selectedTreatment.image;
        modalImage.alt = selectedTreatment.name;
        modalTitle.textContent = selectedTreatment.name;
        modalDescription.textContent = selectedTreatment.details || selectedTreatment.description;

        treatmentModal.showModal();
    });
});
closeModal.addEventListener("click", () => {
    treatmentModal.close();
});

const specialists = [
    {
        id: 1,
        name: "Dr. Akira Mori",
        role: "Plastic Surgeon",
        bio: "Focuses on facial and body aesthetics, combining surgical precision with an individualized approach to patient care.",
        image: "images/akira.png"
    },
    {
        id: 2,
        name: "Dr. Yuna Takahashi",
        role: "Dermatologist",
        bio: "Specializes in skin health, dermatological treatments and personalized skincare solutions.",
        image: "images/yuna.png"
    },
    {
        id: 3,
        name: "Dr. Ren Nakamura",
        role: "Aesthetic Medicine Specialist",
        bio: "Focuses on non-surgical aesthetic treatments, facial harmony and individualized treatment planning.",
        image: "images/ren.png"
    },
    {
        id: 4,
        name: "Mei Tanaka",
        role: "Laser & Electrolysis Specialist",
        bio: "Specializes in laser technology, electrolysis and personalized hair removal treatments.",
        image: "images/mei.png"
    }
];

const treatmentSpecialists = {
    "Plastic Surgery Consultation": [1],
    "Rhinoplasty": [1],
    "Blepharoplasty": [1],
    "Dermatology Consultation": [2],
    "Lip Fillers": [3],
    "Botulinum Toxin Treatment": [3],
    "Electrolysis – 30 min": [4],
    "Laser Hair Removal": [4],
    "Laser Skin Resurfacing": [2, 4],
    "Hydrating Facial": [2, 3],
    "Body Contouring": [3],
    "Advanced Facial Treatment": [2, 3]
};

const specialistsGrid = document.getElementById("specialistsGrid");

specialistsGrid.innerHTML = specialists.map(specialist => `
    <article class="specialist-card">
        <img src="${specialist.image}" alt="${specialist.name}">

        <div class="specialist-content">
            <span class="specialist-number">
                0${specialist.id} / SPECIALIST
            </span>

            <h3>${specialist.name}</h3>
            <p>${specialist.role}</p>

            <button class="specialist-btn" data-id="${specialist.id}">
                View profile →
            </button>
        </div>
    </article>
`).join("");
const specialistModal = document.getElementById("specialistModal");
const specialistImage = document.getElementById("specialistImage");
const specialistName = document.getElementById("specialistName");
const specialistRole = document.getElementById("specialistRole");
const specialistBio = document.getElementById("specialistBio");
const closeSpecialistModal = document.getElementById("closeSpecialistModal");

const specialistButtons = document.querySelectorAll(".specialist-btn");

specialistButtons.forEach(button => {
    button.addEventListener("click", () => {

        const id = Number(button.dataset.id);

        const selectedSpecialist = specialists.find(
            specialist => specialist.id === id
        );

        specialistImage.src = selectedSpecialist.image;
        specialistImage.alt = selectedSpecialist.name;
        specialistName.textContent = selectedSpecialist.name;
        specialistRole.textContent = selectedSpecialist.role;
        specialistBio.textContent = selectedSpecialist.bio || "";

        specialistModal.showModal();
    });
});

closeSpecialistModal.addEventListener("click", () => {
    specialistModal.close();
});

const prices = [
    {
        id: 1,
        name: "Plastic Surgery Consultation",
        category: "surgery",
        price: 100
    },
    {
        id: 2,
        name: "Rhinoplasty",
        category: "surgery",
        price: 3500
    },
    {
        id: 3,
        name: "Blepharoplasty",
        category: "surgery",
        price: 1500
    },
    {
        id: 4,
        name: "Dermatology Consultation",
        category: "skin",
        price: 80
    },
    {
        id: 5,
        name: "Lip Fillers",
        category: "skin",
        price: 250
    },
    {
        id: 6,
        name: "Botulinum Toxin Treatment",
        category: "skin",
        price: 180
    },
    {
        id: 7,
        name: "Electrolysis – 30 min",
        category: "laser",
        price: 45
    },
    {
        id: 8,
        name: "Laser Hair Removal",
        category: "laser",
        price: 90
    },
    {
        id: 9,
        name: "Laser Skin Resurfacing",
        category: "laser",
        price: 350
    },
    {
        id: 10,
        name: "Hydrating Facial",
        category: "care",
        price: 95
    },
    {
        id: 11,
        name: "Body Contouring",
        category: "care",
        price: 150
    },
    {
        id: 12,
        name: "Advanced Facial Treatment",
        category: "care",
        price: 120
    }
];

const pricesList = document.getElementById("pricesList");

function renderPrices(items) {
    pricesList.innerHTML = items.map(item => `
        <article class="price-row">

            <h3>${item.name}</h3>

            <span class="price-value">
                From €${item.price}
            </span>

            <button class="price-book" data-id="${item.id}">
                Book now →
            </button>

        </article>
    `).join("");
}

renderPrices(prices);

const priceFilters = document.querySelectorAll(".price-filter");

priceFilters.forEach(button => {
    button.addEventListener("click", () => {

        priceFilters.forEach(filter => {
            filter.classList.remove("active");
        });

        button.classList.add("active");

        const category = button.dataset.category;

        if (category === "all") {
            renderPrices(prices);
        } else {
            const filteredPrices = prices.filter(
                item => item.category === category
            );

            renderPrices(filteredPrices);
        }
    });
});

const bookingModal = document.getElementById("bookingModal");
const bookingBtn = document.getElementById("bookingBtn");
const closeBooking = document.getElementById("closeBooking");

bookingBtn.addEventListener("click", () => {
    bookingModal.showModal();
});

closeBooking.addEventListener("click", () => {
    bookingModal.close();
});
const bookingSteps = document.getElementById("bookingSteps");
const bookingProgress = document.getElementById("bookingProgress");
const bookingBack = document.getElementById("bookingBack");
const bookingNext = document.getElementById("bookingNext");

let currentStep = 1;

const bookingData = {
    treatment: "",
    specialist: "",
    date: "",
    time: "",
    name: "",
    email: "",
    phone: ""
};

function renderBookingStep() {
    bookingProgress.textContent = `STEP 0${currentStep} / 04`;
    bookingNext.textContent = currentStep === 4
        ? "Confirm request →"
        : "Continue →";
    if (currentStep === 1) {
        bookingSteps.innerHTML = `
            <h3>Select your treatment.</h3>

            <select id="bookingTreatment">
                <option value="">Choose a treatment</option>

                ${prices.map(item => `
                    <option value="${item.name}">
                        ${item.name} — €${item.price}
                    </option>
                `).join("")}

            </select>
        `;

        document.getElementById("bookingTreatment").value =
            bookingData.treatment;


        bookingBack.style.visibility = "hidden";
    }
    if (currentStep === 2) {
        const allowedIds =
            treatmentSpecialists[bookingData.treatment] || [];

        const availableSpecialists = specialists.filter(
            specialist => allowedIds.includes(specialist.id)
        );
        bookingSteps.innerHTML = `
        <h3>Select your specialist.</h3>

        <select id="bookingSpecialist">
            <option value="">Choose a specialist</option>

           ${availableSpecialists.map(specialist => `
                <option value="${specialist.name}">
                    ${specialist.name} — ${specialist.role}
                </option>
            `).join("")}

        </select>
    `;


        document.getElementById("bookingSpecialist").value =
            bookingData.specialist;

        bookingBack.style.visibility = "visible";
    }
    if (currentStep === 3) {
        bookingSteps.innerHTML = `
        <h3>Select your date and time.</h3>

        <label for="bookingDate">Preferred date</label>
        <input type="date" id="bookingDate">

        <label for="bookingTime">Preferred time</label>
        <select id="bookingTime">
            <option value="">Choose a time</option>
            <option value="09:00">09:00</option>
            <option value="10:00">10:00</option>
            <option value="11:00">11:00</option>
            <option value="12:00">12:00</option>
            <option value="14:00">14:00</option>
            <option value="15:00">15:00</option>
            <option value="16:00">16:00</option>
            <option value="17:00">17:00</option>
        </select>
    `;

        document.getElementById("bookingDate").value =
            bookingData.date;
        const today = new Date();

        const minDate = new Date(
            today.getTime() - today.getTimezoneOffset() * 60000
        ).toISOString().split("T")[0];

        document.getElementById("bookingDate").min = minDate;
        document.getElementById("bookingTime").value =
            bookingData.time;
    }
    if (currentStep === 4) {
        bookingSteps.innerHTML = `
        <h3>Enter your contact details.</h3>

        <label for="bookingName">Full name</label>
        <input type="text" id="bookingName"
            placeholder="Your full name" required>

        <label for="bookingEmail">Email address</label>
        <input type="email" id="bookingEmail"
            placeholder="Your email address" required>

        <label for="bookingPhone">Phone number</label>
        <input type="tel" id="bookingPhone"
            placeholder="Your phone number" required>
    `;
    }
}

renderBookingStep();
bookingNext.addEventListener("click", () => {
    if (currentStep === 1) {
        const treatment = document.getElementById("bookingTreatment");

        if (treatment.value === "") {
            alert("Please select a treatment.");
            return;
        }

        if (bookingData.treatment !== treatment.value) {
            bookingData.specialist = "";
        }

        bookingData.treatment = treatment.value;
    }

    else if (currentStep === 2) {
        const specialist = document.getElementById("bookingSpecialist");

        if (specialist.value === "") {
            alert("Please select a specialist.");
            return;
        }

        bookingData.specialist = specialist.value;
    }

    else if (currentStep === 3) {
        const date = document.getElementById("bookingDate");
        const time = document.getElementById("bookingTime");

        if (date.value === "" || time.value === "") {
            alert("Please select a date and time.");
            return;
        }

        if (date.value < date.min) {
            alert("Please select a valid future date.");
            return;
        }

        bookingData.date = date.value;
        bookingData.time = time.value;
    }
    else if (currentStep === 4) {
        const name = document.getElementById("bookingName");
        const email = document.getElementById("bookingEmail");
        const phone = document.getElementById("bookingPhone");

        if (!name.value.trim() || !email.value.trim() || !phone.value.trim()) {
            alert("Please complete all fields.");
            return;
        }

        if (!email.checkValidity()) {
            alert("Please enter a valid email address.");
            return;
        }

        bookingSteps.innerHTML = `
        <h3>Thank you for your request.</h3>
        <p>Your demo consultation request is complete.</p>
        <p>No actual appointment has been booked.</p>
    `;

        bookingNext.style.transition = "none";
        bookingBack.style.transition = "none";

        bookingNext.style.visibility = "hidden";
        bookingBack.style.visibility = "hidden";
        return;
    }
    else {
        return;
    }

    currentStep++;
    renderBookingStep();
});

bookingBack.addEventListener("click", () => {
    if (currentStep > 1) {
        currentStep--;
        renderBookingStep();
    }
});

bookingModal.addEventListener("close", () => {
    currentStep = 1;

    bookingData.treatment = "";
    bookingData.specialist = "";
    bookingData.date = "";
    bookingData.time = "";

    bookingNext.style.visibility = "visible";
    bookingNext.textContent = "Continue →";

    renderBookingStep();
});

pricesList.addEventListener("click", event => {
    const button = event.target.closest(".price-book");

    if (!button) return;

    const id = Number(button.dataset.id);

    const selectedPrice = prices.find(
        item => item.id === id
    );

    if (!selectedPrice) return;

    currentStep = 1;
    bookingData.treatment = selectedPrice.name;

    renderBookingStep();
    bookingModal.showModal();
});

document.getElementById("specialistBookingBtn")
    .addEventListener("click", () => {

        bookingData.specialist =
            document.getElementById("specialistName").textContent;

        document.getElementById("specialistModal").close();

        currentStep = 1;

        renderBookingStep();
        bookingModal.showModal();
    });

const footerBookingBtn = document.getElementById("footerBookingBtn");

footerBookingBtn.addEventListener("click", () => {
    document.getElementById("bookingBtn").click();
});

document.getElementById("exploreBtn").addEventListener("click", () => {
    document.getElementById("Treatments").scrollIntoView({
        behavior: "smooth"
    });
});

const revealElements = document.querySelectorAll(
    ".treatments, .specialists, .prices, .about, .faq, .location, .footer"
);

const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("active");
            revealObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.05
});

revealElements.forEach(element => {
    element.classList.add("reveal");
    revealObserver.observe(element);
});

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("active");

    menuToggle.classList.toggle("active", isOpen);
    menuToggle.setAttribute("aria-expanded", isOpen);
});

navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        menuToggle.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
    });
});

document.getElementById("modalBookingBtn")
    .addEventListener("click", () => {

        document.getElementById("treatmentModal").close();

        document.getElementById("bookingBtn").click();
    });