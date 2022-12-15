$(document).ready(function (){
    init_slick('.section-products .slider-rtl',{
        arrows: true,
        rtl: true,
        appendArrows: ".section-products .slick-arrows",
        breakpoint: 1200,
        settings: {
            arrows: false,
            dots: true,
            slidesToShow: 1
        }
    })

    init_slick('.section-comment-doctors .slider-rtl',{
        arrows: true,
        rtl: true,
        appendArrows: ".section-comment-doctors .slick-arrows",
        breakpoint: 1200,
        settings: {
            arrows: false,
            dots: true,
            slidesToShow: 1
        }
    })

    init_slick('.section-products .slider-ltr',{
        arrows: true,
        rtl: false,
        appendArrows: ".section-products .slick-arrows",
        breakpoint: 1200,
        settings: {
            arrows: false,
            dots: true,
            slidesToShow: 1
        }
    })

    init_slick('.section-comment-doctors .slider-ltr',{
        arrows: true,
        rtl: false,
        appendArrows: ".section-comment-doctors .slick-arrows",
        breakpoint: 1200,
        settings: {
            arrows: false,
            dots: true,
            slidesToShow: 1
        }
    })

    $(window).on('scroll', function (){
        setAnimateTag(".section-comment-doctors",['animate__animated','animate__fadeInRight']);
        setAnimateTag(".section-representation",['animate__animated','animate__fadeIn']);
        setAnimateTag(".list-representation",['animate__animated','animate__fadeInRight']);
        setAnimateTag(".acceptance-delegates",['animate__animated','animate__fadeInLeft']);
        setAnimateTag(".video-introduction-parsiteb",['animate__animated','animate__fadeIn']);
        setAnimateTag(".section-about-parsiteb",['animate__animated', 'animate__fadeInUp']);
        setAnimateTag(".title-section-introduction",['animate__animated', 'animate__fadeInUp']);
        setAnimateTag(".text-one-section-introduction",['animate__animated', 'animate__fadeInUp']);
        setAnimateTag(".text-two-section-introduction",['animate__animated', 'animate__fadeInUp']);
        setAnimateTag(".text-there-section-introduction",['animate__animated', 'animate__fadeInUp']);
        setAnimateTag(".section-license",['animate__animated','animate__fadeInUp']);
    });

    $(".btn-about-us").click(function (){
        $("html").animate({scrollTop : 1500},50);
        $("#offcanvas_menu_sm").removeClass('show');
        $("body").css('overflow','scroll');
    })
});