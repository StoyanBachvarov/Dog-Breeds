// Dog Breeds Data - Held in JavaScript Array
const dogBreeds = [
    {
        id: 1,
        name: 'Golden Retriever',
        description: 'Friendly, intelligent, and devoted companions known for their loyalty and gentle nature.',
        size: 'Large',
        energy: 'High',
        lifespan: '10-12 years',
        image: 'images/Golden Retriever.webp',
        featured: true
    },
    {
        id: 2,
        name: 'German Shepherd',
        description: 'Confident, courageous, and smart dogs that excel as working and service dogs.',
        size: 'Large',
        energy: 'High',
        lifespan: '9-13 years',
        image: 'images/German Shepherd.webp',
        featured: true
    },
    {
        id: 3,
        name: 'Labrador Retriever',
        description: 'Outgoing, even-tempered, and gentle dogs that are perfect family companions.',
        size: 'Large',
        energy: 'High',
        lifespan: '10-12 years',
        image: 'images/Labrador Retriever.jpg',
        featured: true
    },
    {
        id: 4,
        name: 'Beagle',
        description: 'Merry, friendly, and curious little dogs with big personalities.',
        size: 'Small',
        energy: 'Medium',
        lifespan: '12-15 years',
        image: 'images/Beagle.webp',
        featured: false
    },
    {
        id: 5,
        name: 'Poodle',
        description: 'Proud, active, and highly intelligent dogs known for their hypoallergenic coats.',
        size: 'Small to Large',
        energy: 'Medium-High',
        lifespan: '12-15 years',
        image: 'images/Poodle.jpg',
        featured: false
    },
    {
        id: 6,
        name: 'Bulldog',
        description: 'Docile, willful, and friendly dogs with distinctive wrinkled faces and stubborn charm.',
        size: 'Medium',
        energy: 'Low',
        lifespan: '8-10 years',
        image: 'images/Bulldog.jpg',
        featured: false
    },
    {
        id: 7,
        name: 'French Bulldog',
        description: 'Affectionate, playful, and charming companions that love human attention.',
        size: 'Small',
        energy: 'Low-Medium',
        lifespan: '10-12 years',
        image: 'images/French Bulldog.webp',
        featured: false
    },
    {
        id: 8,
        name: 'Siberian Husky',
        description: 'Energetic, friendly, and mischievous dogs with striking blue eyes and friendly demeanor.',
        size: 'Medium-Large',
        energy: 'Very High',
        lifespan: '12-14 years',
        image: 'images/Husky.webp',
        featured: false
    },
    {
        id: 9,
        name: 'Dachshund',
        description: 'Clever, courageous, and lively dogs with distinctive long bodies and short legs.',
        size: 'Small',
        energy: 'Medium',
        lifespan: '12-16 years',
        image: 'images/Dachshund.webp',
        featured: false
    },
    {
        id: 10,
        name: 'Cocker Spaniel',
        description: 'Gentle, affectionate, and eager-to-please dogs that thrive on human companionship.',
        size: 'Medium',
        energy: 'Medium-High',
        lifespan: '12-15 years',
        image: 'images/Cocker Spaniel.webp',
        featured: false
    },
    {
        id: 11,
        name: 'Shih Tzu',
        description: 'Affectionate, independent, and loving dogs that were bred as companion dogs.',
        size: 'Small',
        energy: 'Low-Medium',
        lifespan: '10-18 years',
        image: 'images/Shih Tzu.webp',
        featured: false
    },
    {
        id: 12,
        name: 'Boxer',
        description: 'Playful, energetic, and devoted dogs known for their muscular build and friendly nature.',
        size: 'Large',
        energy: 'High',
        lifespan: '8-10 years',
        image: 'images/Boxer.webp',
        featured: false
    }
];

// Initialize page when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    renderFeaturedBreeds();
    renderAllBreeds();
    initializeContactForm();
});

/**
 * Render featured breeds in the carousel
 */
function renderFeaturedBreeds() {
    const carousel = document.querySelector('#breedsCarousel .carousel-inner');
    const featured = dogBreeds.filter(breed => breed.featured);

    featured.forEach((breed, index) => {
        const isActive = index === 0 ? 'active' : '';
        const carouselItem = document.createElement('div');
        carouselItem.className = `carousel-item ${isActive}`;
        carouselItem.innerHTML = `
            <div class="carousel-content-wrapper">
                <div class="carousel-image-container">
                    <img src="${breed.image}" alt="${breed.name}" class="carousel-breed-image">
                </div>
                <div class="carousel-text-container">
                    <div class="carousel-text-content">
                        <h2 class="carousel-breed-name">${breed.name}</h2>
                        <p class="carousel-breed-description">${breed.description}</p>
                        <div class="carousel-breed-info">
                            <div class="carousel-info-item">
                                <i class="fas fa-ruler"></i>
                                <div>
                                    <span class="info-label">Size</span>
                                    <span class="info-value">${breed.size}</span>
                                </div>
                            </div>
                            <div class="carousel-info-item">
                                <i class="fas fa-bolt"></i>
                                <div>
                                    <span class="info-label">Energy Level</span>
                                    <span class="info-value">${breed.energy}</span>
                                </div>
                            </div>
                            <div class="carousel-info-item">
                                <i class="fas fa-heart"></i>
                                <div>
                                    <span class="info-label">Lifespan</span>
                                    <span class="info-value">${breed.lifespan}</span>
                                </div>
                            </div>
                        </div>
                        <button class="btn btn-primary mt-4" onclick="scrollToBreed(${breed.id})">
                            <i class="fas fa-arrow-down me-2"></i>View All Details
                        </button>
                    </div>
                </div>
            </div>
        `;
        carousel.appendChild(carouselItem);
    });
}

/**
 * Create a breed card component
 */
function createBreedCard(breed) {
    return `
        <div class="col-lg-4 col-md-6 col-sm-12">
            <div class="breed-card" id="breed-${breed.id}">
                <div class="breed-card-image">
                    <img src="${breed.image}" alt="${breed.name}" onerror="this.src='data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 200 200%22%3E%3Crect fill=%22%23f0f0f0%22 width=%22200%22 height=%22200%22/%3E%3Ctext x=%2250%25%22 y=%2250%25%22 text-anchor=%22middle%22 dy=%22.3em%22 font-family=%22Arial%22 font-size=%2214%22 fill=%22%23999%22%3E${breed.name}%3C/text%3E%3C/svg%3E'">
                </div>
                <div class="breed-card-body">
                    <h5 class="breed-card-title">${breed.name}</h5>
                    <p class="breed-card-description">${breed.description}</p>
                    <div class="breed-info">
                        <span class="breed-info-tag"><i class="fas fa-weight me-1"></i> ${breed.size}</span>
                        <span class="breed-info-tag"><i class="fas fa-bolt me-1"></i> ${breed.energy}</span>
                    </div>
                    <div class="breed-info">
                        <span class="breed-info-tag"><i class="fas fa-heart me-1"></i> ${breed.lifespan}</span>
                    </div>
                    <button class="btn btn-primary mt-auto" onclick="showBreedDetails(${breed.id})">
                        <i class="fas fa-info-circle me-2"></i>Learn More
                    </button>
                </div>
            </div>
        </div>
    `;
}

/**
 * Render all breed cards dynamically
 */
function renderAllBreeds() {
    const container = document.getElementById('breedsContainer');
    container.innerHTML = '';

    dogBreeds.forEach(breed => {
        const cardHTML = createBreedCard(breed);
        container.innerHTML += cardHTML;
    });
}

/**
 * Show breed details (can be expanded to show modal or detailed view)
 */
function showBreedDetails(breedId) {
    const breed = dogBreeds.find(b => b.id === breedId);
    if (breed) {
        alert(`${breed.name}\n\n${breed.description}\n\nSize: ${breed.size}\nEnergy Level: ${breed.energy}\nLifespan: ${breed.lifespan}`);
    }
}

/**
 * Scroll to breed card and highlight it
 */
function scrollToBreed(breedId) {
    const breedElement = document.getElementById(`breed-${breedId}`);
    if (breedElement) {
        breedElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
        // Add highlight effect
        breedElement.style.boxShadow = '0 0 0 3px rgba(102, 126, 234, 0.8)';
        setTimeout(() => {
            breedElement.style.boxShadow = '';
        }, 2000);
    }
}

/**
 * Initialize contact form functionality
 */
function initializeContactForm() {
    const form = document.getElementById('contactForm');
    const formMessage = document.getElementById('formMessage');

    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();

            // Get form data
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const subject = document.getElementById('subject').value.trim();
            const message = document.getElementById('message').value.trim();

            // Validate form
            if (!name || !email || !subject || !message) {
                showFormMessage('Please fill in all fields.', 'error');
                return;
            }

            // Validate email format
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                showFormMessage('Please enter a valid email address.', 'error');
                return;
            }

            // Simulate form submission
            const submitButton = form.querySelector('.btn-submit');
            const originalText = submitButton.innerHTML;
            submitButton.disabled = true;
            submitButton.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Sending...';

            // Simulate sending (replace with actual API call if needed)
            setTimeout(() => {
                showFormMessage('Thank you! Your message has been sent successfully. We\'ll get back to you soon!', 'success');
                form.reset();
                submitButton.disabled = false;
                submitButton.innerHTML = originalText;

                // Clear message after 5 seconds
                setTimeout(() => {
                    formMessage.style.display = 'none';
                }, 5000);
            }, 1500);
        });
    }
}

/**
 * Show form message
 */
function showFormMessage(message, type) {
    const formMessage = document.getElementById('formMessage');
    formMessage.textContent = message;
    formMessage.className = `alert ${type === 'success' ? 'success' : 'error'}`;
    formMessage.style.display = 'block';

    // Auto-hide error messages after 5 seconds
    if (type === 'error') {
        setTimeout(() => {
            formMessage.style.display = 'none';
        }, 5000);
    }
}
