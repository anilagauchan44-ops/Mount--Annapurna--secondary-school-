// --- Mobile Navigation Toggle ---
const hamburger = document.getElementById('hamburger');
const navbar = document.getElementById('navbar');

hamburger.addEventListener('click', () => {
    navbar.classList.toggle('active');
    const icon = hamburger.querySelector('i');
    if (navbar.classList.contains('active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-xmark');
    } else {
        icon.classList.remove('fa-xmark');
        icon.classList.add('fa-bars');
    }
});

// Close mobile menu when clicking a navigation link
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navbar.classList.remove('active');
        const icon = hamburger.querySelector('i');
        icon.classList.remove('fa-xmark');
        icon.classList.add('fa-bars');
    });
});

// --- Active Nav Link Highlighting on Scroll ---
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= (sectionTop - 150)) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// --- Gallery Modal Preview ---
const modal = document.getElementById('imageModal');
const modalCaption = document.getElementById('modalCaption');

function openModal(element) {
    const captionText = element.querySelector('.gallery-overlay span').innerText;
    modal.style.display = 'flex';
    modalCaption.innerText = captionText;
}

function closeModal() {
    modal.style.display = 'none';
}

// Close modal when clicking outside content
window.addEventListener('click', (e) => {
    if (e.target === modal) {
        closeModal();
    }
});

// --- Admission Form Validation ---
const inquiryForm = document.getElementById('inquiryForm');

if (inquiryForm) {
    inquiryForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        let isValid = true;

        // Field references
        const fullName = document.getElementById('fullName');
        const phone = document.getElementById('phone');
        const email = document.getElementById('email');
        const grade = document.getElementById('grade');
        const message = document.getElementById('message');

        // Error message references
        const nameError = document.getElementById('nameError');
        const phoneError = document.getElementById('phoneError');
        const emailError = document.getElementById('emailError');
        const gradeError = document.getElementById('gradeError');
        const msgError = document.getElementById('msgError');
        const formSuccess = document.getElementById('formSuccess');

        // Reset previous errors
        [fullName, phone, email, grade, message].forEach(input => input.classList.remove('error'));
        [nameError, phoneError, emailError, gradeError, msgError].forEach(err => err.innerText = '');
        formSuccess.style.display = 'none';

        // Full Name Validation
        if (fullName.value.trim() === '') {
            fullName.classList.add('error');
            nameError.innerText = 'Full name is required.';
            isValid = false;
        }

        // Phone Validation
        const phoneRegex = /^[0-9\-\+\s]{7,15}$/;
        if (phone.value.trim() === '') {
            phone.classList.add('error');
            phoneError.innerText = 'Phone number is required.';
            isValid = false;
        } else if (!phoneRegex.test(phone.value.trim())) {
            phone.classList.add('error');
            phoneError.innerText = 'Please enter a valid phone number.';
            isValid = false;
        }

        // Email Validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (email.value.trim() === '') {
            email.classList.add('error');
            emailError.innerText = 'Email address is required.';
            isValid = false;
        } else if (!emailRegex.test(email.value.trim())) {
            email.classList.add('error');
            emailError.innerText = 'Please enter a valid email address.';
            isValid = false;
        }

        // Grade Validation
        if (grade.value === '') {
            grade.classList.add('error');
            gradeError.innerText = 'Please select a grade level.';
            isValid = false;
        }

        // Message Validation
        if (message.value.trim() === '') {
            message.classList.add('error');
            msgError.innerText = 'Message cannot be empty.';
            isValid = false;
        }

        // If form is valid
        if (isValid) {
            formSuccess.style.display = 'block';
            inquiryForm.reset();
            setTimeout(() => {
                formSuccess.style.display = 'none';
            }, 6000);
        }
    });
}

// --- Back to Top Button ---
const backToTopBtn = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        backToTopBtn.style.display = 'flex';
    } else {
        backToTopBtn.style.display = 'none';
    }
});

backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});
