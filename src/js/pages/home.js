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
});