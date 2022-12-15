$(document).ready(function (){
    $(document).on('click','.scroll-top',function (){
        $('html').animate({scrollTop : 0},200);
    });

    $(window).on('scroll', function (){
        let scrolled = $(window).scrollTop();
        if (scrolled  > 500) {
            $(".scroll-top").addClass('d-flex').removeClass('d-none');
        }else{
            $(".scroll-top").removeClass('d-flex').addClass('d-none');
        }
        setAnimateTag("footer",['animate__animated','animate__fadeIn']);
        setAnimateTag(".footer-title",['animate__animated', 'animate__fadeInUp' , 'animate__delay-1s']);
        setAnimateTag(".footer-links",['animate__animated', 'animate__fadeInUp','animate-delay-1-5s']);
        setAnimateTag(".footer-way-communicational",['animate__animated', 'animate__fadeInUp','animate__delay-2s']);
    });

    $(window).on('load', function () {
        $(".box-loader").addClass("d-none");
    });

    $(".btn-contact-us-rtl").click(function (){
        $(".section-contact-us").toggleClass('open-card-contact-us-rtl');
    });

    $(".btn-contact-us-ltr").click(function (){
        $(".section-contact-us").toggleClass('open-card-contact-us-ltr');
    });

    $(document).on('click','.clear-input',function () {
        $(".search-sm,.search-lg").val('');
        $(this).find(".icon-search").removeClass('d-none').addClass('d-block');
        $(this).find("i").addClass('d-none').removeClass('d-block');
    });

    $(document).on('keyup','.search-sm,.search-lg',function (){
        $(".box-search-sm .icon-search,.box-search-lg .icon-search").addClass('d-none').removeClass('d-block');
        $(".box-search-sm i,.box-search-lg i").addClass('d-block').removeClass('d-none');
    });

    /* validation send sms start */
    init_validation("#form_contact",{
            department: "required",
            name: "required",
            email:{
                required: true,
                email: true
            },
            subject: "required",
            message: "required",
        },
        {
            department: "دپارتمان خود را انتخاب کنید",
            name: "نام و نام خانوادگی الزامی است",
            email:{
                required: "ایمیل الزامی است",
                email: "ایمیل وارد شده صحیح نیست"
            },
            subject: "موضوع الزامی است",
            message: "پیام الزامی است",
        });
    /* validation send sms end */

    /* validation send sms start */
    init_validation("#form_contact_ar",{
            department: "required",
            name: "required",
            email:{
                required: true,
                email: true
            },
            subject: "required",
            message: "required",
        },
        {
            department: "القسم مطلوب",
            name: "مطلوب الاسم",
            email:{
                required: "البريد الالكتروني مطلوب",
                email: "البريد الإلكتروني الذي تم إدخاله غير صالح"
            },
            subject: "الموضوع مطلوب",
            message: "الرسالة مطلوبة",
        });
    /* validation send sms end */

    /* validation send sms en start */
    init_validation("#form_contact_en",{
            department: "required",
            name: "required",
            email:{
                required: true,
                email: true
            },
            subject: "required",
            message: "required",
        },
        {
            department: "Department is required",
            name: "First and last name is required",
            email:{
                required: "Email is required",
                email: "The email entered is not valid"
            },
            subject: "The subject is required",
            message: "Message is required",
        });
    /* validation send sms en end */

    /* validation send sms ar start */
    init_validation("#form_contact_ar",{
            department: "required",
            name: "required",
            email:{
                required: true,
                email: true
            },
            subject: "required",
            message: "required",
        },
        {
            department: "Department is required",
            name: "First and last name is required",
            email:{
                required: "Email is required",
                email: "The email entered is not valid"
            },
            subject: "The subject is required",
            message: "Message is required",
        });
    /* validation send sms ar end */

    /* section submit form contact start */
    $(document).on('submit','.form-contact',function (e){
        e.preventDefault();
        let department = $("input[type='radio']:checked").val(),
            name = $("#name").val(),
            email = $("#email").val(),
            subject = $("#subject").val(),
            message = $("#message").val(),
            lang_form = $(this).data('lang');

        $.post("/mailer.php", {name:name,email:email,subject:subject,message:message,department:department,lang_form:lang_form},function (res){
            let result = JSON.parse(res);
            if(result.type === "success"){
                iziToast.success({
                    message: result.message,
                    timeout: 8000,
                });
            }else{
                iziToast.error({
                    message: result.message,
                    timeout: 8000,
                });
            }
            $(".form-contact")[0].reset();
            $("#message").removeClass('is-valid');
            $(".modal").modal('hide');
        });
    });
    $(document).on('click','.reset-form',function (){
        $(".form-contact input,.form-contact textarea").each(function (tag){
            $(this).removeClass(['is-invalid','is-valid']);
        })
        $(".error").text('');
    });
});
/* section submit form contact start */