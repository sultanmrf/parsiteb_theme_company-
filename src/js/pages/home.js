$(document).ready(function (){
    $('.slider-comment-doctors').slick({
        centerMode: true,
        slidesToShow: 3,
        touchMove: true,
        arrows: true,
        rtl: false,
        responsive: [
            {
                breakpoint: 1200,
                settings: {
                    arrows: false,
                    dots: true,
                    touchMove: true,
                    centerMode: true,
                    variableWidth: true,
                    slidesToShow: 1
                }
            }
        ]
    });

    $('.slider-products').slick({
        centerMode: true,
        slidesToShow: 3,
        touchMove: true,
        arrows: true,
        responsive: [
            {
                breakpoint: 1200,
                settings: {
                    arrows: false,
                    touchMove: true,
                    dots: true,
                    centerMode: true,
                    variableWidth: true,
                    slidesToShow: 1
                }
            }
        ]
    });

    $(window).on('scroll', revealElementsOnScroll);
    function revealElementsOnScroll() {
        let scrolled = $(window).scrollTop();
        if (scrolled  > 500) {
            $(".scroll-top").addClass('d-flex').removeClass('d-none');
        }else{
            $(".scroll-top").removeClass('d-flex').addClass('d-none');
        }
        // Animation is showing...
        $(".animated").each(function () {
            let tag = $(this);
            /* برای اینکه مقدار اسکرول از مقدار فاصله تا تگ کمی بیشتر جلو بیوفته این مقدار بهش میدیم */
            let number_decrease_of_tag = 790;
            let offsetTop = Math.abs(tag.offset().top - number_decrease_of_tag);

            // show svg if scroll > offsetTop tag
            if (scrolled  > offsetTop) {
                let name_class_nag = tag.data('class_name');
                switch (name_class_nag){
                    case "section-comment-doctors":
                         tag.addClass(['animate__animated', 'animate__fadeInRight' ,'animate__delay-1s']).removeClass('opacity-0');
                    break;

                    case "section-representation":
                        tag.addClass(['animate__animated', 'animate__fadeIn' ,'animate__delay-1s']).removeClass('opacity-0');
                    break;

                    case "list-representation":
                        tag.addClass(['animate__animated', 'animate__fadeInRight' ,'animate__delay-2s']).removeClass('opacity-0');
                    break;

                    case "acceptance-delegates":
                        tag.addClass(['animate__animated', 'animate__fadeInLeft' ,'animate__delay-2s']).removeClass('opacity-0');
                    break;

                    case "video-Introduction-parsiteb":
                        tag.addClass(['animate__animated', 'animate__fadeIn' ,'animate__slower','animate__delay-2s']).removeClass('opacity-0');
                    break;

                    case "section-about-parsiteb":
                        tag.addClass(['animate__animated', 'animate__zoomInUp' ,'animate__slower']).removeClass('opacity-0');
                    break;

                    case "section-lionesses":
                        tag.addClass(['animate__animated', 'animate__zoomInUp','animate__slower']).removeClass('opacity-0');
                    break;

                    case "title-section-introduction":
                        tag.addClass(['animate__animated', 'animate__fadeInUp' ,'animate__delay-1s']).removeClass('opacity-0');
                    break;

                    case "text-one-section-introduction":
                        tag.addClass(['animate__animated', 'animate__fadeInUp' ,'animate__delay-2s']).removeClass('opacity-0');
                    break;

                    case "text-two-section-introduction":
                        tag.addClass(['animate__animated', 'animate__fadeInUp' ,'animate__delay-2s']).removeClass('opacity-0');
                    break;

                    case "text-there-section-introduction":
                        tag.addClass(['animate__animated', 'animate__fadeInUp','animate__delay-2s']).removeClass('opacity-0');
                    break;

                    case "bg-banner-parsiteb":
                        tag.addClass(['animate__animated', 'animate__fadeIn' ,'animate__slower' , 'animate__delay-2s']).removeClass('opacity-0');
                    break;

                    case "footer":
                        tag.addClass(['animate__animated', 'animate__fadeIn']).removeClass('opacity-0');
                    break;

                    case "footer-title":
                        tag.addClass(['animate__animated', 'animate__fadeInUp' ,'animate__delay-1s']).removeClass('opacity-0');
                    break;

                    case "footer-links":
                        tag.addClass(['animate__animated', 'animate__fadeInUp' ,'animate__delay-2s']).removeClass('opacity-0');
                    break;

                    case "footer-way-communicational":
                        tag.addClass(['animate__animated', 'animate__fadeInUp' ,'animate__delay-3s']).removeClass('opacity-0');
                    break;

                }
            }
        });
    }

    $(document).on('click','.scroll-top',function (){
        $('html').animate({scrollTop : 0},200);
    });
});