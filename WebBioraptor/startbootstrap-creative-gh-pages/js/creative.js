(function($) {
    "use strict"; // Start of use strict

    // jQuery for page scrolling feature - requires jQuery Easing plugin
    $('a.page-scroll').bind('click', function(event) {
        var $anchor = $(this);
        $('html, body').stop().animate({
            scrollTop: ($($anchor.attr('href')).offset().top - 50)
        }, 1250, 'easeInOutExpo');
        event.preventDefault();
    });

    // Highlight the top nav as scrolling occurs
    $('body').scrollspy({
        target: '.navbar-fixed-top',
        offset: 51
    });

    // Closes the Responsive Menu on Menu Item Click
    $('.navbar-collapse ul li a').click(function() {
        $('.navbar-toggle:visible').click();
    });

    // Offset for Main Navigation
    $('#mainNav').affix({
        offset: {
            top: 100
        }
    })

    var headerVideo = document.getElementById('video');
    if (headerVideo) {
        headerVideo.addEventListener('ended', function() {
            headerVideo.currentTime = 0;
            var replay = headerVideo.play();
            if (replay && typeof replay.catch === 'function') {
                replay.catch(function(error) {
                    console.error('Could not restart the header video.', error);
                });
            }
        });
    }

     $("#instagram").click(function(event){ 
       //console.log("instagram");
       window.location.href  = "https://www.instagram.com/bioraptorentertainment/"; 
       event.preventDefault();
     }); 
     $("#facebook").click(function(event){ 
       //console.log("facebook");
       window.location.href  = "https://www.facebook.com/bioraptorgames/"; 
        event.preventDefault();
     }); 
     $("#twitter").click(function(event){ 
      //console.log("twitter");
       window.location.href  = "https://twitter.com/BioRaptor_PB"; 
       event.preventDefault();
     }); 
     $("#github").click(function(event){ 
       //console.log("github");
       window.location.href  = "https://github.com/Motts182/"; 
       event.preventDefault();
     }); 

    // Initialize and Configure Scroll Reveal Animation
    window.sr = ScrollReveal();
    sr.reveal('.sr-icons', {
        duration: 600,
        scale: 0.3,
        distance: '0px'
    }, 200);
    sr.reveal('.sr-button', {
        duration: 1000,
        delay: 200
    });
    sr.reveal('.sr-contact', {
        duration: 600,
        scale: 0.3,
        distance: '0px'
    }, 300);

    // Initialize and Configure Magnific Popup Lightbox Plugin
    $('.popup-gallery').magnificPopup({
        delegate: 'a',
        type: 'image',
        tLoading: 'Loading image #%curr%...',
        mainClass: 'mfp-img-mobile',
        gallery: {
            enabled: true,
            navigateByImgClick: true,
            preload: [0, 1] // Will preload 0 - before current, and 1 after the current image
        },
        image: {
            tError: '<a href="%url%">The image #%curr%</a> could not be loaded.'
        }
    });

})(jQuery); // End of use strict
