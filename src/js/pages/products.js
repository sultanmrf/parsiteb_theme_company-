$(document).ready(function (){

    /* animated delay for card product add */
    let delay_counter = 1;
    $(".section-all-products .card-product").each(function (event){
        delay_counter += 0.5;
        $(this).addClass(['animate__animated','animate__bounceInRight']).css('animation-delay',`${delay_counter}s`);
    })

    init_slick('.slider-ltr',{
        dots: true,
        arrows: false,
        rtl:false,
    })

    init_slick('.slider-rtl',{
        dots: true,
        arrows: false,
        rtl:true,
    })

    $(window).on('scroll', function (){
        setAnimateTag(".section-description-product-for-users",['animate__animated','animate__bounceInUp','animate__slower']);
        setAnimateTag(".section-description-product-for-doctors",['animate__animated','animate__bounceInUp','animate__slower']);
        setAnimateTag(".section-description-product-for-sales-representatives",['animate__animated','animate__bounceInUp','animate__slower']);
    });

    if(check_size_media(992,false)){
        openDescriptionMoreProduct(".btn-more-description-rtl",'ادامه مطلب','بستن ادامه');
        openDescriptionMoreProduct(".btn-more-description-ltr",'Learn more','Close continue');
    }

    function openDescriptionMoreProduct(target,text_open,text_close){
        $(target).click(function (){
            $(this).parents('.card').find(".card-text").toggleClass('show');
            let val_expended = $(this).attr('aria-expanded');
            if (val_expended == 'true') {
                $(this).attr('aria-expanded',false);
                $(this).text(text_open);
            } else {
                $(this).attr('aria-expanded',true);
                $(this).text(text_close);
            }
        })
    }
});