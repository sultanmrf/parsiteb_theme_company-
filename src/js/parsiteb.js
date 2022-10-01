$(document).ready(function (){
    $(document).on('click','.scroll-top',function (){
        $('html').animate({scrollTop : 0},200);
    });

    $(window).on('scroll', function (){
        let scrolled = $(window).scrollTop();
        if (scrolled  > 500) {
            $(".scroll-top").addClass('d-flex').removeClass('d-none');
        }else{
            $(".scroll-top").removeClass('d-flex').addClass('d-none');
        }
        setAnimateTag("footer",['animate__animated','animate__fadeIn']);
        setAnimateTag(".footer-title",['animate__animated', 'animate__fadeInUp' , 'animate__delay-1s']);
        setAnimateTag(".footer-links",['animate__animated', 'animate__fadeInUp','animate-delay-1-5s']);
        setAnimateTag(".footer-way-communicational",['animate__animated', 'animate__fadeInUp','animate__delay-2s']);
    });

    $(window).on('load', function () {
        $(".box-loader").addClass("d-none");
    });

    $(".btn-contact-us-rtl").click(function (){
        $(".section-contact-us").toggleClass('open-card-contact-us-rtl');
    });

    $(".btn-contact-us-ltr").click(function (){
        $(".section-contact-us").toggleClass('open-card-contact-us-ltr');
    });
});