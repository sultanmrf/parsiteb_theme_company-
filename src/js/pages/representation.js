$(document).ready(function (){

    $(".accordion-button").click(function (){
        let this_val = $(this).find("i");
        this_val.toggleClass('d-none');
    })
});