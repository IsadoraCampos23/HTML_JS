$(document).ready(function(){
    $('.btn-mobi').on('click', function(){
         $('.btn-mobi').toggleClass('active')
         $('.btn-mobi').find('i').toggleClass('fa-x')
    })

     const sections = $('section')
     const navItem = $('.item')

     $(window).on('scroll', function(){
        const header = $('header')
        const scrollPosition = $(window).scrollTop() - header.outerHeight()

        let activeSectionIndex  = 0

        if (scrollPosition <= 0) {
            header.css('box-shadow', 'none')
        }else {
            header.css('box-shadow', '4px 2px 4px rgba(0, 0, 0, 0.1')
        }

        sections.each(function(i){
            const section = $(this)
            const sectionTop = section.offset().top - 96
            const sectionBottom = sectionTop + section.outerHeight()

            if(scrollPosition >= sectionTop && scrollPosition < sectionBottom){
                activeSectionIndex = i
                return false
            }
        })
        navItem.removeClass('active')
        $(navItem[activeSectionIndex]).addClass('active')
    
    })
// aminacao o scrollreveal
    
ScrollReveal().reveal('#cta', {
    origin: 'left',
    duration: 2000,
    distance: '20%'   
})
   
ScrollReveal().reveal('#dish ', {
    origin: 'left',
    duration: 2000,
    distance: '20%'
})

ScrollReveal().reveal('.testm-chef', {
    origin: 'left',
    duration: 1000,
    distance: '20%'
})

ScrollReveal().reveal('.fidbecks', {
    origin: 'right',
    duration: 1000,
    distance: '20%'
})
})