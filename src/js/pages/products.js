$(document).ready(function (){

    /* animated delay for card product add */
    let delay_counter = 1;
    $(".section-all-products .card-product").each(function (event){
        delay_counter += 0.5;
        $(this).addClass(['animate__animated','animate__bounceInRight']).css('animation-delay',`${delay_counter}s`);
    })

    $('.section-details-product .slider').slick({
        dots: true,
        arrows: false,
        rtl:true,
        infinite:false,
        touchMove: true,
        slidesToShow: 3,
        centerMode: true,
        variableWidth: true
    });

    $(window).on('scroll', function (){
        setAnimateTag(".section-description-product-for-users",['animate__animated','animate__bounceInUp','animate__slower']);
        setAnimateTag(".section-description-product-for-doctors",['animate__animated','animate__bounceInUp','animate__slower']);
        setAnimateTag(".section-description-product-for-sales-representatives",['animate__animated','animate__bounceInUp','animate__slower']);
    });

    if(check_size_media(992,false)){
        $(".btn-more-description").click(function (){
            $(this).parents('.card').find(".card-text").toggleClass('show');
            let val_expended = $(this).attr('aria-expanded');
            if (val_expended == 'true') {
                $(this).attr('aria-expanded',false);
                $(this).text('ادامه مطلب');
            } else {
                $(this).attr('aria-expanded',true);
                $(this).text('بستن ادامه');
            }
        })
    }
});