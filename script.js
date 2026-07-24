// ==========================================
// CINTOH BEAUTY PARLOR & BARBER SHOP
// SCRIPT.JS
// ==========================================

console.log("Welcome to Cintoh Beauty Parlor & Barber Shop!");

// ==========================================
// SCROLL REVEAL
// ==========================================

const reveals = document.querySelectorAll(".reveal");

function revealSections() {

    reveals.forEach(section => {

        const top = section.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;

        if (top < windowHeight - 120) {
            section.classList.add("active");
        }

    });

}

window.addEventListener("scroll", revealSections);
window.addEventListener("load", revealSections);

// ==========================================
// PREMIUM LIGHTBOX GALLERY
// ==========================================

const galleryImages = document.querySelectorAll(".gallery-image");
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightbox-image");
const closeBtn = document.querySelector(".close-lightbox");
const nextBtn = document.querySelector(".next");
const prevBtn = document.querySelector(".prev");

let currentIndex = 0;

// Open image

galleryImages.forEach((image, index) => {

    image.addEventListener("click", () => {

        console.log("CLICKED");

        currentIndex = index;

        showImage();

        lightbox.classList.add("active");

        document.body.style.overflow = "hidden";

    });

});

// Display current image

function showImage() {

    lightboxImage.src = galleryImages[currentIndex].src;

}

// Close lightbox

function closeLightbox() {

    lightbox.classList.remove("active");

    document.body.style.overflow = "auto";

}

closeBtn.addEventListener("click", closeLightbox);

// Click outside image

lightbox.addEventListener("click", function(e){

    if(e.target === lightbox){

        closeLightbox();

    }

});

// Next image

nextBtn.addEventListener("click", function(e){

    e.stopPropagation();

    currentIndex++;

    if(currentIndex >= galleryImages.length){

        currentIndex = 0;

    }

    showImage();

});

// Previous image

prevBtn.addEventListener("click", function(e){

    e.stopPropagation();

    currentIndex--;

    if(currentIndex < 0){

        currentIndex = galleryImages.length - 1;

    }

    showImage();

});

// Keyboard controls

document.addEventListener("keydown", function(e){

    if(!lightbox.classList.contains("active")) return;

    if(e.key === "Escape"){

        closeLightbox();

    }

    if(e.key === "ArrowRight"){

        nextBtn.click();

    }

    if(e.key === "ArrowLeft"){

        prevBtn.click();

    }

});

const topBtn=document.getElementById("topBtn");

window.addEventListener("scroll",()=>{

if(window.scrollY>500){

topBtn.style.display="flex";

}else{

topBtn.style.display="none";

}

});

topBtn.onclick=()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

};

// ==========================================
// WHATSAPP BOOKING
// ==========================================

const bookingForm = document.getElementById("bookingForm");
const popup = document.getElementById("bookingPopup");

if (bookingForm) {

    bookingForm.addEventListener("submit", function(e){

        e.preventDefault();

        const name = document.getElementById("name").value;
        const email = document.getElementById("email").value;
        const phone = document.getElementById("phone").value;
        const service = document.getElementById("service").value;
        const message = document.getElementById("message").value;

        const whatsappMessage =
`✨ *NEW BOOKING REQUEST* ✨

👤 Name: ${name}

📞 Phone: ${phone}

📧 Email: ${email}

💈 Service: ${service}

📝 Message:
${message}`;

        const whatsappURL =
`https://wa.me/254727000016?text=${encodeURIComponent(whatsappMessage)}`;

        popup.classList.add("show");

        setTimeout(() => {

            popup.classList.remove("show");

            window.open(whatsappURL, "_blank");

            bookingForm.reset();

        }, 1500);

    });

}