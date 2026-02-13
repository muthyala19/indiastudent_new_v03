$(".slider_wrapper").slick({
    arrows: !1,
    lazyLoad: "ondemand",
    slidesToShow: 3,
    slidesToScroll: 2,
    dots: !0,
    autoplay: !0,
    responsive: [{
        breakpoint: 768,
        settings: {
            arrows: !1,
            slidesToShow: 1,
            slidesToScroll: 1
        }
    }]
}),
$(".slide-track").slick({
    arrows: !1,
    speed: 2e3,
    lazyLoad: "ondemand",
    slidesToShow: 4,
    slidesToScroll: 1,
    dots: !1,
    margin: 20,
    autoplay: !0,
    autoplaySpeed: 1,
    responsive: [{
        breakpoint: 768,
        settings: {
            arrows: !1,
            slidesToShow: 2,
            slidesToScroll: 1
        }
    }]
}),
$(".instructor_section_wrapper").slick({
    dots: !1,
    infinite: !0,
    arrows: !1,
    speed: 4e3,
    cssEase: "linear",
    swipeToSlide: !0,
    slidesToShow: 4,
    autoplay: !0,
    autoplaySpeed: 0,
    slidesToScroll: 4,
    focusOnSelect: !0,
    pauseOnHover: !0,
    draggable: !0,
    swipe: !0,
    responsive: [{
        breakpoint: 1200,
        settings: {
            slidesToShow: 3,
            slidesToScroll: 3,
            infinite: !0,
            dots: !1
        }
    }, {
        breakpoint: 1024,
        settings: {
            slidesToShow: 2,
            slidesToScroll: 2,
            infinite: !0,
            dots: !1
        }
    }, {
        breakpoint: 767,
        settings: {
            slidesToShow: 1,
            slidesToScroll: 1,
            dots: !1,
            arrows: !1,
            speed: 3500
        }
    }]
}),
$(".slider_wrapper_planss").slick({
    dots: !1,
    arrows: !1,
    infinite: !1,
    autoplay: !0,
    speed: 200,
    slidesToShow: 4,
    slidesToScroll: 1,
    responsive: [{
        breakpoint: 1200,
        settings: {
            slidesToShow: 3,
            slidesToScroll: 1
        }
    }, {
        breakpoint: 1024,
        settings: {
            slidesToShow: 2,
            slidesToScroll: 1
        }
    }, {
        breakpoint: 767,
        settings: {
            dots: !0,
            slidesToShow: 1,
            slidesToScroll: 1
        }
    }]
}),
$(".alumni_slider_wrapper").slick({
    arrows: !1,
    speed: 200,
    slidesToShow: 3,
    slidesToScroll: 1,
    dots: !0,
    autoplay: !0,
    responsive: [{
        breakpoint: 991,
        settings: {
            arrows: !1,
            slidesToShow: 3,
            slidesToScroll: 1
        }
    }, {
        breakpoint: 768,
        settings: {
            arrows: !1,
            slidesToShow: 1,
            slidesToScroll: 1
        }
    }]
}),
$(".image_main_wrapprrrr").slick({
    arrows: !0,
    lazyLoad: "ondemand",
    slidesToShow: 1,
    slidesToScroll: 1,
    centerMode: !0,
    centerPadding: "60px",
    dots: !1,
    Infinite: !0,
    autoplay: !0,
    responsive: [{
        breakpoint: 768,
        settings: {
            arrows: !1,
            centerPadding: "0px",
            slidesToShow: 1,
            slidesToScroll: 1
        }
    }]
}),
$(".blog_main_wrapprrrr").slick({
    arrows: !0,
    lazyLoad: "ondemand",
    slidesToShow: 1,
    slidesToScroll: 1,
    centerMode: !0,
    centerPadding: "60px",
    dots: !1,
    Infinite: !0,
    autoplay: !0,
    responsive: [{
        breakpoint: 768,
        settings: {
            arrows: !1,
            centerPadding: "0px",
            slidesToShow: 1,
            slidesToScroll: 1
        }
    }]
}),
$(".vertical_slider_wrap").slick({
    arrows: !1,
    lazyLoad: "ondemand",
    slidesToShow: 2,
    speed: 200,
    slidesToScroll: 2,
    dots: !0,
    vertical: !0,
    verticalSwiping: !0,
    autoplay: !0,
    autoplaySpeed: 3e3,
    centerPadding: "30px",
    responsive: [{
        breakpoint: 991,
        settings: {
            arrows: !1,
            slidesToShow: 1,
            slidesToScroll: 1,
            vertical: !1,
            verticalSwiping: !1,
            focusOnSelect: !1
        }
    }]
}),
$(".responsive_video_slider").slick({
    arrows: !1,
    slidesToShow: 1,
    slidesToScroll: 1,
    dots: !0,
    Infinite: !0,
    speed: 200,
    autoplay: !0,
    responsive: [{
        breakpoint: 768,
        settings: {
            arrows: !1,
            slidesToShow: 1,
            slidesToScroll: 1
        }
    }]
}),
$(".trending-courses").slick({
    arrows: !1,
    slidesToShow: 4,
    slidesToScroll: 1,
    dots: !1,
    margin: 20,
    autoplay: !0,
    lazyLoad: "ondemand",
    autoplayspeed: 500,
    Infinite: !0,
    responsive: [{
        breakpoint: 991,
        settings: {
            arrows: !1,
            slidesToShow: 2,
            slidesToScroll: 2
        }
    }, {
        breakpoint: 768,
        settings: {
            arrows: !1,
            slidesToShow: 1,
            slidesToScroll: 1
        }
    }]
}),
$(".vertical_slider_wrappeer").slick({
    arrows: !1,
    lazyLoad: "ondemand",
    slidesToShow: 1,
    slidesToScroll: 1,
    dots: !1,
    vertical: !0,
    autoplay: !0,
    responsive: [{
        breakpoint: 0,
        settings: {
            arrows: !1,
            slidesToShow: 5,
            slidesToScroll: 5,
            vertical: !1,
            verticalSwiping: !1,
            focusOnSelect: !1
        }
    }]
});
