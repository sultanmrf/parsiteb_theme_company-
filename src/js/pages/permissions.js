$(document).ready(function (){
    // $('.slider-permissions').slick({
    //     dots: true,
    //     arrows: false,
    //     rtl:true,
    //     infinite:false,
    //     slidesToShow: 1,
    // });

    init_slick('.slider-rtl',{
        dots: true,
        arrows: false,
        rtl: true,
        infinite: false,
        slidesToShow: 1,
    })

    init_slick('.slider-ltr',{
        dots: true,
        arrows: false,
        rtl: false,
        infinite: false,
        slidesToShow: 1,
    })
});