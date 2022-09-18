function getScrollTopTag(tag){
    let number_decrease_of_tag = 800; /* برای اینکه مقدار اسکرول از مقدار فاصله تا تگ کمی بیشتر جلو بیوفته این مقدار بهش میدیم */
    let scrolled = $(window).scrollTop();
    let offsetTop = Math.abs(tag.offset().top - number_decrease_of_tag);
    return {
        'scrolled' : scrolled,
        'offsetTop' : offsetTop
    };
}

function setAnimateTag(target,classes_animate = []){
    let tag_current = $(target);
    let scroll_val = getScrollTopTag(tag_current);
    if (scroll_val.scrolled  > scroll_val.offsetTop) {
        tag_current.addClass(classes_animate).removeClass('opacity-0');
    }
}

function hideText(target,length_show_text){
    $(target).each(function (){
        let text = $(this).text().trim();
        if(text.length > length_show_text) {
            $(this).html(text.substr(0, length_show_text) + ' ...');
        }
    })
}

function check_size_media(min_width,max_width){
    if(min_width === false){
        return window.matchMedia("(max-width: " + max_width + "px)").matches;
    }else if(max_width === false) {
        return window.matchMedia("(min-width: " + min_width + "px)").matches;
    }else {
        return window.matchMedia("(min-width: " + min_width + "px) and (max-width: " +  max_width + "px)").matches;
    }
}

