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
        infinite: false,
        rtl:false,
    })

    init_slick('.slider-rtl',{
        dots: true,
        arrows: false,
        infinite: false,
        rtl:true,
    })

    $(window).on('scroll', function (){
        setAnimateTag(".section-description-product-for-users",['animate__animated','animate__bounceInUp','animate__slower']);
        setAnimateTag(".section-description-product-for-doctors",['animate__animated','animate__bounceInUp','animate__slower']);
        setAnimateTag(".section-description-product-for-sales-representatives",['animate__animated','animate__bounceInUp','animate__slower']);
    });

    if(check_size_media(992,false)){
        showDescriptionMoreProduct(".text-fa",'ادامه مطلب','بستن ادامه');
        showDescriptionMoreProduct(".text-en",'Learn more','Close continue');
        showDescriptionMoreProduct(".text-ar",'إغلاق المزيد','المزيد');
    }
});