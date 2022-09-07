$(document).ready(function (){
    $('.slider-comment-doctors').slick({
        centerMode: true,
        slidesToShow: 3,
        touchMove: true,
        arrows: true,
        responsive: [
            {
                breakpoint: 1400,
                settings: {
                    arrows: false,
                    centerMode: true,
                    slidesToShow: 3,
                    variableWidth: false
                }
            },
            {
                breakpoint: 992,
                settings: {
                    arrows: false,
                    dots: true,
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
                breakpoint: 1400,
                settings: {
                    arrows: false,
                    centerMode: true,
                    slidesToShow: 3,
                    variableWidth: false
                }
            },
            {
                breakpoint: 992,
                settings: {
                    arrows: false,
                    dots: true,
                    centerMode: true,
                    variableWidth: true,
                    slidesToShow: 1
                }
            }
        ]
    });
});