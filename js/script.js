// ===================== PRELOADER =====================
$(window).on('load', function() {
    $('#preloader').fadeOut('slow');
});

// ===================== WOW.js =====================
if(typeof WOW === 'function'){ new WOW().init(); }

// ===================== AOS =====================
if(typeof AOS !== 'undefined'){
    AOS.init({ once: true, duration: 1200 });
}

// ===================== COUNTERS =====================
$('.counter').each(function() {
    var $this = $(this),
        countTo = parseInt($this.attr('data-target')) || 0;
    if(countTo > 0){
        $({ countNum: 0 }).animate({ countNum: countTo }, {
            duration: 1500,
            easing: 'linear',
            step: function() { $this.text(Math.floor(this.countNum)); },
            complete: function() { $this.text(this.countNum); }
        });
    }
});

// ===================== SLICK SLIDER =====================
if($('.slick-slider').length){
    $('.slick-slider').slick({
        slidesToShow: 1,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 2500,
        dots: true,
        arrows: false,
        fade: true,
        cssEase: 'linear'
    });
}

// ===================== OWL CAROUSEL =====================
if($('.owl-carousel').length){
    $('.owl-carousel').owlCarousel({
        loop: true,
        margin: 10,
        nav: true,
        autoplay: true,
        autoplayTimeout: 3000,
        responsive:{
            0:{ items:1 },
            600:{ items:2 },
            1000:{ items:3 }
        }
    });
}

// ===================== SWIPER =====================
if(typeof Swiper !== 'undefined' && $('.swiper').length){
    var swiper = new Swiper('.swiper', {
        slidesPerView: 1,
        spaceBetween: 20,
        loop: true,
        autoplay: { delay: 2500, disableOnInteraction: false },
        pagination: { el: '.swiper-pagination', clickable: true },
        navigation: { nextEl: '.swiper-button-next', prevEl: '.swiper-button-prev' },
    });
}

// ===================== LIGHTBOX =====================
if(typeof lightbox !== 'undefined'){
    lightbox.option({ 'resizeDuration': 200, 'wrapAround': true });
}

// ===================== DATA TABLE =====================
if($('#projectsTable').length){
    $('#projectsTable').DataTable();
}

// ===================== CUSTOM BOOTSTRAP SLIDER =====================
var myCarousel = document.querySelector('#carouselExample');
if(myCarousel){
    new bootstrap.Carousel(myCarousel, { interval: 3000, ride: 'carousel' });
}

// ===================== CURVED TEXT =====================
function curvedText() {
    const textPath = document.querySelectorAll('textPath');
    if(textPath.length){
        textPath.forEach(tp => tp.textContent = tp.textContent.trim());
    }
}
curvedText();

// ===================== DISABLE RIGHT CLICK =====================
document.addEventListener('contextmenu', event => event.preventDefault());

// ===================== CONTACT FORM VALIDATION =====================
if($('#contactForm').length){
    $("#contactForm").on("submit", function(e){
        e.preventDefault();
        let name = $("#name").val().trim();
        let email = $("#email").val().trim();
        let message = $("#message").val().trim();

        if(name && email && message){
            alert("Thank you, " + name + "! Your message has been sent.");
            $("#contactForm")[0].reset();
        } else {
            alert("Please fill all fields properly!");
        }
    });
}

// ===================== SMOOTH SCROLL =====================
$('a[href*="#"]').on('click', function(e) {
    if($(this.hash).length){
        e.preventDefault();
        $('html, body').animate({
            scrollTop: $(this.hash).offset().top
        }, 800);
    }
});