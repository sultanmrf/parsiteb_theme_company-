$(document).ready(function (){
    /* animated delay for card product add */
    let delay_counter = 1;
    $(".section-all-products .card-product").each(function (event){
        delay_counter += 0.4;
        $(this).addClass(['animate__animated','animate__bounceInRight']).css('animation-delay',`${delay_counter}s`);
    })
});