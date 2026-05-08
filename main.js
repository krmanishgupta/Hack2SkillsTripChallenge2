document.addEventListener('DOMContentLoaded', () => {
    // 1. Hero Slider Logic
    const slides = document.querySelectorAll('.slide');
    let currentSlide = 0;

    function nextSlide() {
        slides[currentSlide].classList.remove('active');
        currentSlide = (currentSlide + 1) % slides.length;
        slides[currentSlide].classList.add('active');
    }

    setInterval(nextSlide, 5000);

    // 2. Date Validation
    const startDateInput = document.getElementById('start-date');
    const endDateInput = document.getElementById('end-date');

    // Set min date to today for both
    const today = new Date().toISOString().split('T')[0];
    startDateInput.setAttribute('min', today);
    endDateInput.setAttribute('min', today);

    startDateInput.addEventListener('change', () => {
        // End date must be after or on start date
        endDateInput.setAttribute('min', startDateInput.value);
        if (endDateInput.value && endDateInput.value < startDateInput.value) {
            endDateInput.value = startDateInput.value;
        }
    });

    // 3. Form Submission & AI Engine
    const tripForm = document.getElementById('trip-form');
    const itinerarySection = document.getElementById('itinerary-display');
    const itineraryContent = document.getElementById('itinerary-content');
    const weatherInfo = document.getElementById('weather-info');

    tripForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const formData = new FormData(tripForm);
        const data = {
            origin: formData.get('origin'),
            destination: formData.get('destination'),
            startDate: formData.get('start_date'),
            endDate: formData.get('end_date'),
            preferences: formData.getAll('preferences')
        };

        // Show loading state
        const submitBtn = tripForm.querySelector('.btn-submit');
        const originalText = submitBtn.innerText;
        submitBtn.innerText = 'Generating Your Dream Trip...';
        submitBtn.disabled = true;

        // Simulate AI Processing
        setTimeout(() => {
            generateItinerary(data);
            submitBtn.innerText = originalText;
            submitBtn.disabled = false;
            
            // Scroll to results
            itinerarySection.classList.remove('hidden');
            itinerarySection.scrollIntoView({ behavior: 'smooth' });
        }, 2000);
    });

    function generateItinerary(data) {
        const { destination, startDate, endDate, preferences } = data;
        const start = new Date(startDate);
        const end = new Date(endDate);
        const days = Math.ceil((end - start) / (1000 * 60 * 60 * 24)) + 1;

        let html = `
            <div class="glass-card">
                <h3>Your AI-Powered Trip to ${destination}</h3>
                <p class="subtitle">${days} Day ${preferences.join(' & ')} Adventure</p>
                <div class="timeline">
        `;

        for (let i = 1; i <= days; i++) {
            html += `
                <div class="timeline-item">
                    <div class="day-badge">Day ${i}</div>
                    <div class="day-content">
                        <h4>${getRandomActivity(preferences)}</h4>
                        <p>${getRandomDescription(destination)}</p>
                    </div>
                </div>
            `;
        }

        html += `
                </div>
            </div>
        `;

        itineraryContent.innerHTML = html;
        
        // Update Weather Mock
        weatherInfo.innerHTML = `
            <div class="weather-widget">
                <span class="temp">${Math.floor(Math.random() * 15) + 15}°C</span>
                <span class="desc">${['Sunny', 'Partly Cloudy', 'Clear Skies'][Math.floor(Math.random() * 3)]}</span>
                <p>Perfect for your outdoor activities in ${destination}!</p>
            </div>
        `;

        // Update Map Placeholder
        const mapPlaceholder = document.getElementById('map-placeholder');
        mapPlaceholder.innerHTML = `
            <div style="width:100%; height:100%; background: #cbd5e1; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:10px;">
                <span style="font-size: 2rem;">📍</span>
                <span style="font-weight:700; color: #475569;">${destination} City Center</span>
                <span style="font-size: 0.8rem; color: #64748b;">(Dynamic AI Map Loading...)</span>
            </div>
        `;
    }

    function getRandomActivity(prefs) {
        const activities = {
            luxury: ["Private Yacht Sunset Cruise", "Fine Dining at Michelin Star Restaurant", "Spa Retreat", "Helicopter City Tour"],
            budget: ["Local Street Food Walk", "Public Park Exploration", "Free Museum Entry Day", "Hiking Scenic Trails"],
            adventure: ["White Water Rafting", "Bungee Jumping", "Mountain Trekking", "Ziplining through Forest"],
            family: ["Theme Park Visit", "Interactive Science Center", "Beach Day with Sandcastle Competition", "Zoo Safari"],
            foodie: ["Traditional Cooking Class", "Wine Tasting Session", "Visit to Local Spice Market", "Gourmet Food Tour"]
        };

        let pool = [];
        if (prefs.length === 0) {
            pool = ["Sightseeing", "Local Market Visit", "Museum Tour", "Cafe Hopping"];
        } else {
            prefs.forEach(p => pool = pool.concat(activities[p]));
        }

        return pool[Math.floor(Math.random() * pool.length)];
    }

    function getRandomDescription(dest) {
        const descriptions = [
            `Discover the hidden gems of ${dest} with our curated local guide.`,
            `Experience the vibrant culture and history that makes ${dest} unique.`,
            `Relax and soak in the breathtaking views of the ${dest} skyline.`,
            `Join fellow travelers for an unforgettable experience in the heart of ${dest}.`
        ];
        return descriptions[Math.floor(Math.random() * descriptions.length)];
    }
});
