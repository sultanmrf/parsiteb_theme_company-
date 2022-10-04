function init_slick(target,options = {}){

    let dots_option = options.dots ? options.dots : false,
        arrows_option = options.arrows ? options.arrows : true,
        rtl_option = options.rtl ? options.rtl : false,
        slides_to_show_option = options.slidesToShow ? options.slidesToShow : 1,
        infinite_option = options.infinite ? options.infinite : true,
        target_append_arrows_option = options.appendArrows ? options.appendArrows : false;

    $(target).slick({
        dots: dots_option, /* default false */
        arrows: arrows_option, /* default true */
        rtl: rtl_option,
        infinite: infinite_option, /* default true */
        slidesToShow: slides_to_show_option, /* default 1 */
        centerMode: true,
        appendArrows: $(target_append_arrows_option),
        variableWidth: true,
        responsive: [
            {
                breakpoint: options.breakpoint,
                settings: options.settings
            }
        ]
    });
}