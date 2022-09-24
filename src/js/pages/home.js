$(document).ready(function (){
    $('.section-products .slider').slick({
        arrows: true,
        rtl:true,
        touchMove: true,
        slidesToShow: 3,
        centerMode: true,
        variableWidth: true,
        responsive: [
            {
                breakpoint: 1200,
                settings: {
                    arrows: false,
                    dots: true,
                    slidesToShow: 1
                }
            }
        ]
    });
    $('.section-comment-doctors .slider').slick({
        arrows: true,
        rtl:true,
        touchMove: true,
        slidesToShow: 3,
        centerMode: true,
        variableWidth: true,
        responsive: [
            {
                breakpoint: 1200,
                settings: {
                    arrows: false,
                    dots: true,
                    slidesToShow: 1
                }
            }
        ]
    });

    $(window).on('scroll', function (){
        setAnimateTag(".section-comment-doctors",['animate__animated','animate__fadeInRight']);
        setAnimateTag(".section-representation",['animate__animated','animate__fadeIn']);
        setAnimateTag(".list-representation",['animate__animated','animate__fadeInRight','animate-delay-1-5s']);
        setAnimateTag(".acceptance-delegates",['animate__animated','animate__fadeInLeft','animate-delay-1-5s']);
        setAnimateTag(".video-introduction-parsiteb",['animate__animated','animate__fadeIn','animate__delay-1s']);
        setAnimateTag(".section-about-parsiteb",['animate__animated', 'animate__fadeInUp'  ,'animate__delay-1s']);
        setAnimateTag(".title-section-introduction",['animate__animated', 'animate__fadeInUp' ,'animate-delay-1-2s']);
        setAnimateTag(".text-one-section-introduction",['animate__animated', 'animate__fadeInUp' ,'animate-delay-1-5s']);
        setAnimateTag(".text-two-section-introduction",['animate__animated', 'animate__fadeInUp' ,'animate__delay-2s']);
        setAnimateTag(".text-there-section-introduction",['animate__animated', 'animate__fadeInUp','animate-delay-2-5s']);
        setAnimateTag(".section-license",['animate__animated','animate__fadeInUp','animate__delay-1s']);
        setAnimateTag(".bg-banner-parsiteb",['animate__animated','animate__fadeIn', 'animate__delay-1s']);
    });

    $(".btn-about-us").click(function (){
        $("html").animate({scrollTop : 1500},50);
    });

    let offcanvas_menu_sm = document.getElementById('offcanvas_menu_sm')
    offcanvas_menu_sm.addEventListener('hidden.bs.offcanvas', function () {
        $("html").animate({scrollTop : 1500},50);
    })
});