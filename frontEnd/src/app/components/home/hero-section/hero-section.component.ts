import { Component, AfterViewInit } from '@angular/core';

declare var $: any;

@Component({
  selector: 'app-hero-section',
  templateUrl: './hero-section.component.html',
  styleUrls: ['./hero-section.component.css']
})
export class HeroSectionComponent implements AfterViewInit {
  hidePage = false;
  faqList = [
    {
      question: 'What is India Student?',
      answer: 'India Student is an online platform offering a wide array of digital courses and skill-based training programs...',
      open: false
    },
    {
      question: 'Are the courses self-paced?',
      answer: 'Absolutely! Our courses are fully self-paced, so you can learn on your schedule...',
      open: false
    },
    {
      question: 'Can I access the course materials after I complete the course?',
      answer: 'Of course! After enrolling, you’ll have lifetime access to the course...',
      open: false
    },
    {
      question: 'Do you offer any certifications?',
      answer: 'Yes, upon course completion, you will receive an official certificate...',
      open: false
    },
    {
      question: 'Are there any prerequisites for enrolling in a course?',
      answer: 'Prerequisites vary by course. While some courses may require prior knowledge...',
      open: false
    },
    {
      question: 'What payment methods do you accept?',
      answer: 'We accept a variety of payment methods, including major credit cards...',
      open: false
    },
    {
      question: 'Is my payment information secure?',
      answer: 'Yes, we take your payment security seriously. All transactions are processed...',
      open: false
    },
    {
      question: 'Do you offer refunds?',
      answer: 'Once you have accessed our 36-course bundle, no payment refunds will be provided.',
      // answer: 'We have a clear refund policy in place. If you\'re not satisfied with a course...',
      open: false
    },
    {
      question: 'Can I contact support if I have questions or issues?',
      answer: 'Absolutely! Our dedicated support team is here to help...',
      open: false
    },
    {
      question: 'How do these courses help me start my freelance journey?',
      answer: 'Upon completing a course and gaining expertise in a particular skill...',
      open: false
    },
    {
      question: 'How can India Student assist in my freelancing journey?',
      answer: 'When you join India Student, you’ll gain access to a dedicated freelancing section...',
      open: false
    }
  ];

  toggleFAQ(index: number): void {
    this.faqList[index].open = !this.faqList[index].open;
  }

  showOffers = true;

  closeOffers(): void {
    this.showOffers = false;
  }
  ngAfterViewInit() {
    // Initialize vertical slider
    if ($('.vertical_slider_wrap').length > 0) {
      $('.vertical_slider_wrap').slick({
        vertical: true,
        verticalSwiping: true,
        slidesToShow: 3,
        slidesToScroll: 1,
        infinite: true,
        autoplay: true,
        autoplaySpeed: 3000,
        arrows: false,
        dots: true,
        responsive: [
          {
            breakpoint: 992,
            settings: {
              slidesToShow: 2,
              vertical: false,
              verticalSwiping: false
            }
          },
          {
            breakpoint: 768,
            settings: {
              slidesToShow: 1,
              vertical: false,
              verticalSwiping: false
            }
          }
        ]
      });
    }

    // Initialize video slider if needed
    if ($('.responsive_video_slider').length > 0) {
      $('.responsive_video_slider').slick({
        dots: true,
        infinite: true,
        speed: 500,
        slidesToShow: 1,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 3000,
        arrows: false
      });
    }
  }

}
