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

    // hideText(".section-description-product-for-sales-representatives .card-text",600);

    $(".continuation-text").click(function (){
        let val_expended = $(this).attr('aria-expanded');
        debugger;
        if (val_expended == 'true') {
            $(this).attr('aria-expanded',false);
            $(this).parents('.card').find(".card-text").removeClass("h-100");
            $(this).text('ادامه مطلب');
        } else {
            $(this).attr('aria-expanded',true);
            $(this).parents('.card').find(".card-text").addClass("h-100");
            $(this).text('بستن ادامه');
        }
    })
});