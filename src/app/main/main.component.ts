import {AfterViewInit,
  Component,
 
 } from '@angular/core';

declare var $: any;
@Component({
  selector: 'app-main',
  standalone: false,
  templateUrl: './main.component.html',
  styleUrl: './main.component.css'
})
export class MainComponent implements AfterViewInit {
 
     categoryItems = [
    { title: 'Frontend Developer', img: '../../assets/img/category/icons/icon-6.svg' },
    { title: 'Jira Management', img: '../../assets/img/category/icons/icon-7.svg' },
    { title: 'Figma Developer', img: '../../assets/img/category/icons/icon-8.svg' },
    { title: 'Framer Developer', img: '../../assets/img/category/icons/icon-9.svg' },
    { title: 'Vue js Developer', img: '../../assets/img/category/icons/icon-10.svg' },
    { title: 'Shopify Developer', img: '../../assets/img/category/icons/icon-11.svg' },
    { title: 'Vue js Developer', img: '../../assets/img/category/icons/icon-10.svg' },
    { title: 'Shopify Developer', img: '../../assets/img/category/icons/icon-11.svg' }
  ];
  imageList: string[] = [
    '../../assets/img/client/01.svg',
    '../../assets/img/client/02.svg',
    '../../assets/img/client/03.svg',
    '../../assets/img/client/04.svg',
    '../../assets/img/client/05.svg',
    '../../assets/img/client/06.svg',
    '../../assets/img/client/07.svg'

  ];
  featureCourses = [
    {
      image: '../../assets/img/course/course-36.jpg',
      price: '$500',
      category: 'UI/UX',
      title: 'Information About UI/UX Design Degree',
      instructor: 'Brenda Slaton',
      userImage: '../../assets/img/user/user-06.jpg',
      rating: '5.0',
    },
    {
      image: '../../assets/img/course/course-37.jpg',
      price: '$300',
      category: 'Productivity',
      title: 'Learn & Create ReactJS Tech Fundamentals Apps',
      instructor: 'David Benitez',
      userImage: '../../assets/img/user/user-07.jpg',
      rating: '5.0',
    },
    {
      image: '../../assets/img/course/course-38.jpg',
      price: '$350',
      category: 'Management',
      title: 'The Complete Business and Management Course',
      instructor: 'Calvin Johnsen',
      userImage: '../../assets/img/user/user-08.jpg',
      rating: '5.0',
    },
    {
      image: '../../assets/img/course/course-39.jpg',
      price: '$500',
      category: 'Art & Media',
      title: 'Build Creative Arts & Media Course Completed',
      instructor: 'David Benitez',
      userImage: '../../assets/img/user/user-09.jpg',
      rating: '5.0',
    },
     {
      image: '../../assets/img/course/course-36.jpg',
      price: '$500',
      category: 'UI/UX',
      title: 'Information About UI/UX Design Degree',
      instructor: 'Brenda Slaton',
      userImage: '../../assets/img/user/user-06.jpg',
      rating: '5.0',
    },
    {
      image: '../../assets/img/course/course-37.jpg',
      price: '$300',
      category: 'Productivity',
      title: 'Learn & Create ReactJS Tech Fundamentals Apps',
      instructor: 'David Benitez',
      userImage: '../../assets/img/user/user-07.jpg',
      rating: '5.0',
    },
    {
      image: '../../assets/img/course/course-38.jpg',
      price: '$350',
      category: 'Management',
      title: 'The Complete Business and Management Course',
      instructor: 'Calvin Johnsen',
      userImage: '../../assets/img/user/user-08.jpg',
      rating: '5.0',
    },
    {
      image: '../../assets/img/course/course-39.jpg',
      price: '$500',
      category: 'Art & Media',
      title: 'Build Creative Arts & Media Course Completed',
      instructor: 'David Benitez',
      userImage: '../../assets/img/user/user-09.jpg',
      rating: '5.0',
    },
  ];
  instructors = [
    {
      name: 'Joyce Pence',
      img: '../../assets/img/instructor/instructor-09.jpg',
      designation: 'Lead Designer',
      rating: '4.8',
    },
    {
      name: 'Edith Dorsey',
      img: '../../assets/img/instructor/instructor-10.jpg',
      designation: 'Accountant',
      rating: '5.0',
    },
    {
      name: 'Ruben Holmes',
      img: '../../assets/img/instructor/instructor-11.jpg',
      designation: 'Architect',
      rating: '4.8',
    },
    {
      name: 'Carol Magner',
      img: '../../assets/img/instructor/instructor-12.jpg',
      designation: 'Lead Designer',
      rating: '4.5',
    },
    {
      name: 'Edith Dorsey',
      img: '../../assets/img/instructor/instructor-10.jpg',
      designation: 'Accountant',
      rating: '5.0',
    },
  ];
  testimonials = [
  {
    name: 'Brenda Slaton',
    designation: 'Designer',
    img: 'assets/img/user/user-41.jpg',
    feedback: 'This mentor helped me understand concepts that I had been struggling with for weeks.'
  },
  {
    name: 'Adrian Dennis',
    designation: 'Developer',
    img: 'assets/img/user/user-42.jpg',
    feedback: 'I’ve learned so much from my mentor’s personal experience.'
  },
  {
    name: 'Adrian Coztanza',
    designation: 'Architect',
    img: 'assets/img/user/user-43.jpg',
    feedback: 'The advice was useful, but I wish my mentor had been more available for follow-up discussions.'
  },
  {
    name: 'Adrian Coztanza',
    designation: 'Architect',
    img: 'assets/img/user/user-43.jpg',
    feedback: 'The advice was useful, but I wish my mentor had been more available for follow-up discussions.'
  }
];


  ngAfterViewInit(): void {
    $('.institutions-slider').slick({
      slidesToShow: 6,
      slidesToScroll: 1,
      autoplay: true,
      autoplaySpeed: -2232,
      infinite: true,
      arrows: false,
      dots: false,
      responsive: [
        {
          breakpoint: 1024,
          settings: { slidesToShow: 4 }
        },
        {
          breakpoint: 768,
          settings: { slidesToShow: 3 }
        },
        {
          breakpoint: 480,
          settings: { slidesToShow: 2 }
        }
      ]
    });

     $('.top-courses-slider').slick({
    slidesToShow: 6,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
    infinite: true,
    arrows: true,
    dots: false,
    responsive: [
      {
        breakpoint: 1024,
        settings: { slidesToShow: 3 }
      },
      {
        breakpoint: 768,
        settings: { slidesToShow: 2 }
      },
      {
        breakpoint: 480,
        settings: { slidesToShow: 1 }
      }
    ]
  });
   $('.feature-course-slider-2').slick({
      slidesToShow: 4,
      slidesToScroll: 1,
      autoplay: true,
      autoplaySpeed: 3000,
      arrows: true,
      dots: true,
      responsive: [
        {
          breakpoint: 1024,
          settings: { slidesToShow: 2 },
        },
        {
          breakpoint: 768,
          settings: { slidesToShow: 1 },
        },
      ],
    });
    $('.brand-slide').slick({
      slidesToShow: 6,
      slidesToScroll: 1,
      autoplay: true,
      autoplaySpeed: 2000,
      infinite: true,
      arrows: false,
      dots: false,
      responsive: [
        {
          breakpoint: 1024,
          settings: { slidesToShow: 4 }
        },
        {
          breakpoint: 768,
          settings: { slidesToShow: 3 }
        },
        {
          breakpoint: 480,
          settings: { slidesToShow: 2 }
        }
      ]
    });
   setTimeout(() => {
      $('.featured-instructor-slider').slick({
        slidesToShow: 4,
        slidesToScroll: 1,
        infinite: true,
        autoplay: true,
        autoplaySpeed: 2000,
        dots: true,
      
        responsive: [
          { breakpoint: 1024, settings: { slidesToShow: 2 } },
          { breakpoint: 600, settings: { slidesToShow: 1 } },
        ],
      });
        $('.testimonials-slider').slick({
    slidesToShow: 3,
    slidesToScroll: 1,
    arrows: true,
    infinite: true,
    prevArrow: $('.slick-prev-testimonial'),
    nextArrow: $('.slick-next-testimonial'),
    responsive: [
      {
        breakpoint: 992,
        settings: {
          slidesToShow: 1
        }
      }
    ]
  });
    }, 0);
  }
  
}