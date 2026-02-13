jQuery(document).ready(function($) {
    var $containerteam = $('.team_grid ');
    $containerteam.isotope({
        itemSelector: '.team_grid_item',
        filter: '*',
        animationOptions: {
            duration: 750,
            easing: 'linear',
            queue: !1
        }
    });
    $('.button').click(function() {
        $('.filters-button-group .is-checked').removeClass('is-checked');
        $(this).addClass('is-checked');
        var selector = $(this).attr('data-filter');
        var $container = $('.courses ');
        $container.isotope({
            itemSelector: '.coursegrid',
            filter: selector,
            animationOptions: {
                duration: 750,
                easing: 'linear',
                queue: !1
            }
        })
    });
    $('.buttons').click(function() {
        $('.filters-button-group .is-checked').removeClass('is-checked');
        $(this).addClass('is-checked');
        var selector = $(this).attr('data-filter');
        $containerteam.isotope({
            filter: selector,
            animationOptions: {
                duration: 750,
                easing: 'linear',
                queue: !1
            }
        });
        return !1
    })
});
$(window).scroll(function() {
    if ($(window).scrollTop() >= 360) {
        // $("header").addClass("fixed-header")
    } else {
        // $("header").removeClass("fixed-header")
    }
    if ($("#frontpopupp").length !== 0 && $(document).scrollTop() > 1000 && $("#frontpopupp").attr("displayed") === "false") {
        $('#frontpopupp').modal('show');
        $("#frontpopupp").attr("displayed", "true")
    }
});
$(document).ready(function() {
    $('.counter-value').each(function() {
        $(this).prop('Counter', 0).animate({
            Counter: $(this).text()
        }, {
            duration: 2000,
            easing: 'swing',
            step: function(now) {
                S
                $(this).text(Math.ceil(now))
            }
        })
    })
});
function insertCookie() {
    if (getCookie('offerTime')) {
        $("#page_in").val(getCookie('offerTime'));
        return
    }
    setCookie('offerTime', newDateObj.getFullYear() + "-" + (parseInt(newDateObj.getMonth()) + 1) + "-" + newDateObj.getDate() + " " + newDateObj.getHours() + ":" + (newDateObj.getMinutes() < 10 ? '0' : '') + newDateObj.getMinutes() + ":" + newDateObj.getSeconds(), 1);
    $("#page_in").val(newDateObj.getFullYear() + "-" + (parseInt(newDateObj.getMonth()) + 1) + "-" + newDateObj.getDate() + " " + newDateObj.getHours() + ":" + (newDateObj.getMinutes() < 10 ? '0' : '') + newDateObj.getMinutes() + ":" + newDateObj.getSeconds());
    return !0
}
var btn = $("#buttooon");
$(window).scroll(function() {
    if ($(window).scrollTop() > 300) {
        btn.addClass("show")
    } else {
        btn.removeClass("show")
    }
});
btn.on("click", function(e) {
    e.preventDefault();
    $("html, body").animate({
        scrollTop: 0,
    }, "300")
});
$('.forget_password').click(function() {
    $('.login_form_wrapper').hide();
    $('.forget_password_form').show()
});
$(document).ready(function() {
    let cards = document.querySelectorAll(".accordian-item");
    [...cards].forEach( (card) => {
        card.addEventListener("click", function() {
            $(".accordian-item .answer").not($(this).find(".answer")).removeClass("open");
            $(".accordian-item i").not($(this).find("i")).removeClass("ion-md-remove");
            $(this).find(".accordian-link , .answer").toggleClass("open");
            $(this).find("i").toggleClass("ion-md-remove")
        })
    }
    );
    $('.close-banner').click( () => {
        $('.offers').slideUp()
    }
    )
});
window.onload = function() {
    setTimeout(function() {
        OpenAccessform()
    }, 1000)
}
;
function OpenAccessform() {
    $("#frontpopup").modal('show')
}
$('.closebtn').click(function() {
    $('body').addClass('menu_open')
});
$('.sidenav .closebtn').click(function() {
    $('body').removeClass('menu_open')
});
$(".popup-youtube").magnificPopup({
    type: "iframe",
});
function activatePopup() {
    jQuery('.popup-youtube').magnificPopup({
        type: 'iframe',
    })
}
var current_fs, next_fs, previous_fs;
var opacity;
$(".next1").click(async function() {
    var valid = await submitform();
    if (!valid) {
        return
    } else {
        current_fs = $(this).parent();
        next_fs = $(this).parent().next();
        $("#progressbar li").eq($("fieldset").index(next_fs)).addClass("active");
        next_fs.show();
        current_fs.animate({
            opacity: 0
        }, {
            step: function(now) {
                opacity = 1 - now;
                current_fs.css({
                    'display': 'none',
                    'position': 'relative'
                });
                next_fs.css({
                    'opacity': opacity
                })
            },
            duration: 600
        })
    }
});
$(".next").click(function() {
    var valid = validateform1();
    if (!valid) {
        return
    } else {
        current_fs = $(this).parent();
        next_fs = $(this).parent().next();
        $("#progressbar li").eq($("fieldset").index(next_fs)).addClass("active");
        next_fs.show();
        current_fs.animate({
            opacity: 0
        }, {
            step: function(now) {
                opacity = 1 - now;
                current_fs.css({
                    'display': 'none',
                    'position': 'relative'
                });
                next_fs.css({
                    'opacity': opacity
                })
            },
            duration: 600
        })
    }
});
$(".previous").click(function() {
    current_fs = $(this).parent();
    previous_fs = $(this).parent().prev();
    $("#progressbar li").eq($("fieldset").index(current_fs)).removeClass("active");
    previous_fs.show();
    current_fs.animate({
        opacity: 0
    }, {
        step: function(now) {
            opacity = 1 - now;
            current_fs.css({
                'display': 'none',
                'position': 'relative'
            });
            previous_fs.css({
                'opacity': opacity
            })
        },
        duration: 600
    })
});
$('.sidenav .navbar-nav .dropddown > a').after('<div class="child-trigger"><i class="fas fa-angle-down"></i></div>');
$('.child-trigger').click(function() {
    $('.child_menu_wrapper').slideToggle(300);
    $(this).toggleClass('child-open')
});
$('.overlay').click(function() {
    $('body').removeClass('menu_open')
});
$('.load-more').click(function() {
    $('body').addClass('menu_list')
});
var matchHeight = document.querySelectorAll('.card-content');
if (matchHeight.length && window.innerWidth > 500) {
    var heights = [];
    [].forEach.call(matchHeight, el => {
        heights.push(el.offsetHeight)
    }
    );
    if (typeof Math.max.apply(null, heights) == 'number') {
        var maxHeights = Math.max.apply(null, heights)
    } else {
        var maxHeights = 0
    }
    [].forEach.call(matchHeight, el => {
        el.style.height = maxHeights + "px"
    }
    )
}
const counters = document.querySelectorAll(".counter");
counters.forEach( (counter) => {
    counter.innerText = "0";
    const updateCounter = () => {
        const target = +counter.getAttribute("data-target");
        const count = +counter.innerText;
        const increment = target / 5000;
        if (count < target) {
            counter.innerText = `${Math.ceil(count + increment)}`;
            setTimeout(updateCounter, 1)
        } else
            counter.innerText = target
    }
    ;
    updateCounter()
}
);
$(document).ready(function() {
    $('#filterOptions li a').click(function() {
        var ourClass = $(this).attr('class');
        $('#filterOptions li').removeClass('active');
        $(this).parent().addClass('active');
        if (ourClass == 'all') {
            $('#ourHolder').children('div.item').show()
        } else {
            $('#ourHolder').children('div:not(.' + ourClass + ')').hide();
            $('#ourHolder').children('div.' + ourClass).show();
            $('#ourHolder').children('div.load').show()
        }
        return !1
    })
})
