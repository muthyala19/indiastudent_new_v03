import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../../auth.service';

@Component({
  selector: 'app-course-details',
  // standalone: true,
  // imports: [],
  templateUrl: './course-details.component.html',
  styleUrl: './course-details.component.css'
})
export class CourseDetailsComponent implements OnInit {
  
  linkUrl = 'https://buddhipathed.online/wp-content/uploads';
  linkUrl1 = '../../assets/images/';
  courses: any[] = [];
//    [
//     {
//         id: 1,
//         hours: '10.10',
//         title: ' Domain Real estate (Learn-Earn 10 L -10 Cr.)',
//         detailUrl: 'domain-real-estate-learn-earn-10-l--10-cr',
//         instructorName: 'Sara',
//         instructorImg: this.linkUrl + '/2025/06/woman-3-568x800.png',
//         img: this.linkUrl1 + 'new01.jpg',
//         videoUrl: 'https://download-video-ak.vimeocdn.com/v3-1/playback/5e96b80b-5e5e-4cad-b110-29675ef9366b/ad516026-bc14110d?__token__=st=1761115160~exp=1761118760~acl=%2Fv3-1%2Fplayback%2F5e96b80b-5e5e-4cad-b110-29675ef9366b%2Fad516026-bc14110d%2A~hmac=9976771c6e513a49fe323aefb99fa8f3f6c5d63819a592e67179680c3811b6db&r=dXMtd2VzdDE%3D',
//         details: {
//             detailUrl: 'domain-real-estate-learn-earn-10-l--10-cr-1',
//             lessons: '31 Lessons',
//             duration: '2.3 Hours',
//             aboutCourse: 'Learn how to invest and earn substantial returns in the real estate domain, focusing on strategies for high-value transactions.',
//             requirements: ['Basic understanding of business concepts', 'Commitment to apply learning'],
//             languages: ['English', 'Hindi'],
//             reviews: [
//                 { name: 'Ravi K.', message: 'Excellent content! The course is very practical.' },
//                 { name: 'Ravi K.', message: 'Excellent content! The course is very practical.' },
//                 { name: 'Ravi K.', message: 'Excellent content! The course is very practical.' },
//                 { name: 'Ravi K.', message: 'Excellent content! The course is very practical.' },
//                 { name: 'Ravi K.', message: 'Excellent content! The course is very practical.' }
//             ],
//             instructor: {
//                 name: 'Sara',
//                 qualification: 'MBA, Real Estate Investment Specialist',
//                 experience: '10+ Years in Domain & Real Estate',
//                 image: this.linkUrl + '/2025/06/woman-3-568x800.png'
//             },
//             courseOverview:[ 
//               'Introduction',
//               'Basics',
//               'Advanced Topics',
//               'Practical Session', 
//               'Practical Session', 
//               'Practical Session' ]
//         }
//     },
//     {
//         id: 2,
//         hours: '10.10',
//         title: ' StartUp Funding/Grants (20L-70L from Govt Of India.)',
//         detailUrl: 'startup-funding-grants-20l-70l-from-govt-of-india',
//         instructorName: 'Sara',
//         instructorImg: this.linkUrl + '/2025/06/woman-3-568x800.png',
//         img: this.linkUrl1 + 'new02.jpg',
//         details: {
//             detailUrl: 'startup-funding-grants-20l-70l-from-govt-of-india-2',
//             lessons: '31 Lessons',
//             duration: '2.3 Hours',
//             aboutCourse: 'A comprehensive guide to securing government funding and grants for your startup in India.',
//             requirements: ['A registered startup idea', 'DPR writing skills (covered in course)'],
//             languages: ['English', 'Hindi'],
//             reviews: [
//                 { name: 'Priya S.', message: 'Very specific and useful information on government schemes.' }
//             ],
//             instructor: {
//                 name: 'Sara',
//                 qualification: 'MBA, Real Estate Investment Specialist',
//                 experience: '10+ Years in Domain & Real Estate',
//                 image: this.linkUrl + '/2025/06/woman-3-568x800.png'
//             },
//              courseOverview:[ 
//               'Introduction',
//               'Basics',
//               'Advanced Topics',
//               'Practical Session', 
//               'Practical Session', 
//               'Practical Session' ]
//         }
//     },
//     {
//         id: 3,
//         hours: '10.10',
//         title: ' StartUp Funding From Angels/VCs (1Cr-100Cr)',
//         detailUrl: 'startup-funding-from-angels-vcs-1cr-100cr',
//         instructorName: 'Sara',
//         instructorImg: this.linkUrl + '/2025/06/woman-3-568x800.png',
//         img: this.linkUrl1 + 'new03.png',
//         details: {
//             detailUrl: 'startup-funding-from-angels-vcs-1cr-100cr-3',
//             lessons: '31 Lessons',
//             duration: '2.3 Hours',
//             aboutCourse: 'Master the art of pitching and securing significant capital from Angel Investors and Venture Capitalists.',
//             requirements: ['A scalable business plan', 'Presentation skills'],
//             languages: ['English'],
//             reviews: [
//                 { name: 'Vikas R.', message: 'Invaluable lessons on investor psychology.' }
//             ],
//             instructor: {
//                 name: 'Sara',
//                 qualification: 'MBA, Real Estate Investment Specialist',
//                 experience: '10+ Years in Domain & Real Estate',
//                 image: this.linkUrl + '/2025/06/woman-3-568x800.png'
//             },
//              courseOverview:[ 
//               'Introduction',
//               'Basics',
//               'Advanced Topics',
//               'Practical Session', 
//               'Practical Session', 
//               'Practical Session' ]
//         }
//     },
//     {
//         id: 4,
//         hours: '10.10',
//         title: ' Domain Real Estate part-2 (Buy Cheap Sell High)',
//         detailUrl: 'domain-real-estate-part-2-buy-cheap-sell-high',
//         instructorName: 'Sara',
//         instructorImg: this.linkUrl + '/2025/06/woman-3-568x800.png',
//         img: this.linkUrl1 + 'new04.jpg',
//         details: {
//             detailUrl: 'domain-real-estate-part-2-buy-cheap-sell-high-4',
//             lessons: '31 Lessons',
//             duration: '2.3 Hours',
//             aboutCourse: 'Advanced strategies for buying undervalued domains and reselling them for maximum profit.',
//             requirements: ['Completion of Part 1 or equivalent experience'],
//             languages: ['English', 'Hindi'],
//             reviews: [
//                 { name: 'Megha D.', message: 'The tips on valuation are game-changing.' }
//             ],
//             instructor: {
//                 name: 'Sara',
//                 qualification: 'MBA, Real Estate Investment Specialist',
//                 experience: '10+ Years in Domain & Real Estate',
//                 image: this.linkUrl + '/2025/06/woman-3-568x800.png'
//             },
//              courseOverview:[ 
//               'Introduction',
//               'Basics',
//               'Advanced Topics',
//               'Practical Session', 
//               'Practical Session', 
//               'Practical Session' ]
//         }
//     },
//     {
//         id: 5,
//         hours: '10.10',
//         title: ' Domain Real Estate part-3 (Domain Auctions, Easy Money Tricks& Tips)',
//         detailUrl: 'domain-real-estate-part-3-domain-auctions-easy-money-tricks-tips',
//         instructorName: 'Sara',
//         instructorImg: this.linkUrl + '/2025/06/woman-3-568x800.png',
//         img: this.linkUrl1 + 'new05.png',
//         details: {
//             detailUrl: 'domain-real-estate-part-3-domain-auctions-easy-money-tricks-tips-5',
//             lessons: '31 Lessons',
//             duration: '2.3 Hours',
//             aboutCourse: 'Expert techniques for succeeding in domain auctions and finding easy, hidden money-making opportunities.',
//             requirements: ['Understanding of domain market dynamics'],
//             languages: ['English'],
//             reviews: [
//                 { name: 'Arjun P.', message: 'The auction strategies alone are worth the price of the course.' }
//             ],
//             instructor: {
//                 name: 'Sara',
//                 qualification: 'MBA, Real Estate Investment Specialist',
//                 experience: '10+ Years in Domain & Real Estate',
//                 image: this.linkUrl + '/2025/06/woman-3-568x800.png'
//             },
//              courseOverview:[ 
//               'Introduction',
//               'Basics',
//               'Advanced Topics',
//               'Practical Session', 
//               'Practical Session', 
//               'Practical Session' ]
//         }
//     },
//     {
//         id: 8,
//         hours: '10.10',
//         title: ' Bulk SMS entry Business (Start as reseller earn Lakhs)',
//         detailUrl: 'bulk-sms-entry-business-start-as-reseller-earn-lakhs',
//         instructorName: 'Sara',
//         instructorImg: this.linkUrl + '/2025/06/woman-3-568x800.png',
//         img: this.linkUrl1 + 'new08.jpg',
//         details: {
//             detailUrl: 'bulk-sms-entry-business-start-as-reseller-earn-lakhs-8',
//             lessons: '31 Lessons',
//             duration: '2.3 Hours',
//             aboutCourse: 'Learn to start and grow a profitable bulk SMS reseller business with low initial investment.',
//             requirements: ['Computer and internet access', 'Basic sales skills'],
//             languages: ['English', 'Hindi'],
//             reviews: [
//                 { name: 'Karan J.', message: 'Very clear steps on setting up the reseller model.' }
//             ],
//             instructor: {
//                 name: 'Sara',
//                 qualification: 'MBA, Real Estate Investment Specialist',
//                 experience: '10+ Years in Domain & Real Estate',
//                 image: this.linkUrl + '/2025/06/woman-3-568x800.png'
//             },
//              courseOverview:[ 
//               'Introduction',
//               'Basics',
//               'Advanced Topics',
//               'Practical Session', 
//               'Practical Session', 
//               'Practical Session' ]
//         }
//     },
//     {
//         id: 9,
//         hours: '10.10',
//         title: ' Bulk WhatsApp Business (Start as associate earn Lakhs)',
//         detailUrl: 'bulk-whatsapp-business-start-as-associate-earn-lakhs',
//         instructorName: 'Sara',
//         instructorImg: this.linkUrl + '/2025/06/woman-3-568x800.png',
//         img: this.linkUrl1 + 'new09.jpg',
//         details: {
//             detailUrl: 'bulk-whatsapp-business-start-as-associate-earn-lakhs-9',
//             lessons: '31 Lessons',
//             duration: '2.3 Hours',
//             aboutCourse: 'A guide to monetizing the bulk WhatsApp communication space as a lucrative associate.',
//             requirements: ['Familiarity with WhatsApp Business', 'Marketing mindset'],
//             languages: ['English', 'Hindi'],
//             reviews: [
//                 { name: 'Zoya M.', message: 'Great strategies for leveraging the WhatsApp platform.' }
//             ],
//             instructor: {
//                 name: 'Sara',
//                 qualification: 'MBA, Real Estate Investment Specialist',
//                 experience: '10+ Years in Domain & Real Estate',
//                 image: this.linkUrl + '/2025/06/woman-3-568x800.png'
//             },
//              courseOverview:[ 
//               'Introduction',
//               'Basics',
//               'Advanced Topics',
//               'Practical Session', 
//               'Practical Session', 
//               'Practical Session' ]
//         }
//     },
//     {
//         id: 10,
//         hours: '10.10',
//         title: ' Start WhatsApp API Panel (Earn globally.)',
//         detailUrl: 'start-whatsapp-api-panel-earn-globally',
//         instructorName: 'Sara',
//         instructorImg: this.linkUrl + '/2025/06/woman-3-568x800.png',
//         img: this.linkUrl1 + 'new10.jpg',
//         details: {
//             detailUrl: 'start-whatsapp-api-panel-earn-globally-10',
//             lessons: '31 Lessons',
//             duration: '2.3 Hours',
//             aboutCourse: 'How to set up and manage a WhatsApp API panel to offer services globally and maximize earnings.',
//             requirements: ['Technical inclination', 'Business planning'],
//             languages: ['English'],
//             reviews: [
//                 { name: 'Nikhil V.', message: 'Detailed steps on API integration and global scaling.' }
//             ],
//             instructor: {
//                 name: 'Sara',
//                 qualification: 'MBA, Real Estate Investment Specialist',
//                 experience: '10+ Years in Domain & Real Estate',
//                 image: this.linkUrl + '/2025/06/woman-3-568x800.png'
//             },
//              courseOverview:[ 
//               'Introduction',
//               'Basics',
//               'Advanced Topics',
//               'Practical Session', 
//               'Practical Session', 
//               'Practical Session' ]
//         }
//     },
//     {
//         id: 6,
//         hours: '10.10',
//         title: ' Starter SEO | SEM (Learn/Earn on blogs easy)',
//         detailUrl: 'starter-seo-sem-learn-earn-on-blogs-easy',
//         instructorName: 'Sara',
//         instructorImg: this.linkUrl + '/2025/06/woman-3-568x800.png',
//         img: this.linkUrl1 + 'new06.jpg',
//         details: {
//             detailUrl: 'starter-seo-sem-learn-earn-on-blogs-easy-6',
//             lessons: '31 Lessons',
//             duration: '2.3 Hours',
//             aboutCourse: 'An introductory course to Search Engine Optimization (SEO) and Search Engine Marketing (SEM) for easy blogging profits.',
//             requirements: ['A computer', 'Willingness to write/edit content'],
//             languages: ['English', 'Hindi'],
//             reviews: [
//                 { name: 'Anjali R.', message: 'Made SEO and SEM less intimidating for a beginner.' }
//             ],
//             instructor: {
//                 name: 'Sara',
//                 qualification: 'MBA, Real Estate Investment Specialist',
//                 experience: '10+ Years in Domain & Real Estate',
//                 image: this.linkUrl + '/2025/06/woman-3-568x800.png'
//             },
//              courseOverview:[ 
//               'Introduction',
//               'Basics',
//               'Advanced Topics',
//               'Practical Session', 
//               'Practical Session', 
//               'Practical Session' ]
//         }
//     },
//     {
//         id: 7,
//         hours: '10.10',
//         title: ' Starter SMO | MMO | SEM (Start channels earn affiate revenues)',
//         detailUrl: 'starter-smo-mmo-sem-start-channels-earn-affiate-revenues',
//         instructorName: 'Sara',
//         instructorImg: this.linkUrl + '/2025/06/woman-3-568x800.png',
//         img: this.linkUrl1 + 'new07.jpg',
//         details: {
//             detailUrl: 'starter-smo-mmo-sem-start-channels-earn-affiate-revenues-7',
//             lessons: '31 Lessons',
//             duration: '2.3 Hours',
//             aboutCourse: 'Learn to combine Social Media Optimization (SMO) and Make Money Online (MMO) strategies to build channels and earn affiliate revenue.',
//             requirements: ['Access to social media platforms', 'Basic video editing is helpful'],
//             languages: ['English'],
//             reviews: [
//                 { name: 'Rohit C.', message: 'Practical tips for quickly starting an affiliate channel.' }
//             ],
//             instructor: {
//                 name: 'Sara',
//                 qualification: 'MBA, Real Estate Investment Specialist',
//                 experience: '10+ Years in Domain & Real Estate',
//                 image: this.linkUrl + '/2025/06/woman-3-568x800.png'
//             },
//             courseOverview:[ 
//               'Introduction',
//               'Basics',
//               'Advanced Topics',
//               'Practical Session', 
//               'Practical Session', 
//               'Practical Session' ]
//         }
//     },
//     {
//         id: 11,
//         title: ' AI for freelancers',
//         detailUrl: 'ai-for-freelancers',
//         instructorName: 'Sara',
//         instructorImg: this.linkUrl + '/2025/06/woman-3-568x800.png',
//         img: this.linkUrl + '/2025/06/Flux_Dev_Create_a_vibrant_and_modern_course_image_banner_sized_3-800x800.jpg',
//         details: {
//             detailUrl: 'ai-for-freelancers-11',
//             lessons: '31 Lessons',
//             duration: '2.3 Hours',
//             aboutCourse: 'Leverage AI tools to enhance productivity, find clients, and deliver high-quality work faster as a freelancer.',
//             requirements: ['Familiarity with AI concepts', 'Active freelancing profile'],
//             languages: ['English'],
//             reviews: [
//                 { name: 'Samarth N.', message: 'Revolutionary ways to use AI for client pitches!' }
//             ],
//             instructor: {
//                 name: 'Sara',
//                 qualification: 'MBA, Real Estate Investment Specialist',
//                 experience: '10+ Years in Domain & Real Estate',
//                 image: this.linkUrl + '/2025/06/woman-3-568x800.png'
//             },
//              courseOverview:[ 
//               'Introduction',
//               'Basics',
//               'Advanced Topics',
//               'Practical Session', 
//               'Practical Session', 
//               'Practical Session' ]
//         }
//     },
//     {
//         id: 12,
//         title: ' AI for Job Seekers course',
//         detailUrl: 'ai-for-job-seekers-course',
//         instructorName: 'Sara',
//         instructorImg: this.linkUrl + '/2025/06/woman-3-568x800.png',
//         img: this.linkUrl + '/2025/06/20250606_1520_AI-Course-Promotion_simple_compose_01jx2a9vq8eydbt4q2f71g9qe3-800x800.png',
//         details: {
//             detailUrl: 'ai-for-job-seekers-course-12',
//             lessons: '31 Lessons',
//             duration: '2.3 Hours',
//             aboutCourse: 'Use AI to optimize your resume, write powerful cover letters, and prepare for interviews to land your dream job.',
//             requirements: ['Basic computer skills', 'Internet access'],
//             languages: ['English', 'Hindi'],
//             reviews: [
//                 { name: 'Kirti P.', message: 'My resume improved drastically after applying the AI tips.' }
//             ],
//             instructor: {
//                 name: 'Sara',
//                 qualification: 'MBA, Real Estate Investment Specialist',
//                 experience: '10+ Years in Domain & Real Estate',
//                 image: this.linkUrl + '/2025/06/woman-3-568x800.png'
//             },
//             courseOverview:[ 
//               'Introduction',
//               'Basics',
//               'Advanced Topics',
//               'Practical Session', 
//               'Practical Session', 
//               'Practical Session' ]
//         }
//     },
//     {
//         id: 13,
//         title: ' AI for Service Businesses',
//         detailUrl: 'ai-for-service-businesses',
//         instructorName: 'Sara',
//         instructorImg: this.linkUrl + '/2025/06/woman-3-568x800.png',
//         img: this.linkUrl + '/2025/06/20250611_1802_AI-in-Service-Businesses_simple_compose_01jxffjhm6faa9tfba9jg8q3xy.png',
//         details: {
//             detailUrl: 'ai-for-service-businesses-13',
//             lessons: '31 Lessons',
//             duration: '2.3 Hours',
//             aboutCourse: 'Integrate AI into your service business operations for better customer support, marketing, and efficiency.',
//             requirements: ['A running service business'],
//             languages: ['English'],
//             reviews: [
//                 { name: 'Dev A.', message: 'Excellent insights on automating client communication.' }
//             ],
//             instructor: {
//                 name: 'Sara',
//                 qualification: 'MBA, Real Estate Investment Specialist',
//                 experience: '10+ Years in Domain & Real Estate',
//                 image: this.linkUrl + '/2025/06/woman-3-568x800.png'
//             },
//             courseOverview:[ 
//               'Introduction',
//               'Basics',
//               'Advanced Topics',
//               'Practical Session', 
//               'Practical Session', 
//               'Practical Session' ]
//         }
//     },
//     {
//         id: 14,
//         title: ' AI se 1 Crore',
//         detailUrl: 'ai-se-1-crore',
//         instructorName: 'Sara',
//         instructorImg: this.linkUrl + '/2025/06/woman-3-568x800.png',
//         img: this.linkUrl + '/2025/06/ChatGPT-Image-Jun-3-2025-05_53_27-PM-800x800.png',
//         details: {
//             detailUrl: 'ai-se-1-crore-14',
//             lessons: '31 Lessons',
//             duration: '2.3 Hours',
//             aboutCourse: 'Strategies and business models to achieve a revenue of 1 Crore (10 million) using the power of AI tools and platforms.',
//             requirements: ['Entrepreneurial mindset', 'Commitment to execution'],
//             languages: ['Hindi'],
//             reviews: [
//                 { name: 'Hema L.', message: 'The course provided a clear roadmap to high earnings with AI.' }
//             ],
//             instructor: {
//                 name: 'Sara',
//                 qualification: 'MBA, Real Estate Investment Specialist',
//                 experience: '10+ Years in Domain & Real Estate',
//                 image: this.linkUrl + '/2025/06/woman-3-568x800.png'
//             },
//             courseOverview:[ 
//               'Introduction',
//               'Basics',
//               'Advanced Topics',
//               'Practical Session', 
//               'Practical Session', 
//               'Practical Session' ]
//         }
//     },
//     {
//         id: 15,
//         hours: '10.10',
//         title: 'AI Simplified: Zero to Hero',
//         detailUrl: 'ai-simplified-zero-to-hero',
//         instructorName: 'Sara',
//         instructorImg: this.linkUrl + '/2025/06/woman-3-568x800.png',
//         img: this.linkUrl + '/2025/06/ChatGPT-Image-May-12-2025-01_06_54-PM-e1747035642303-430x448.webp',
//         details: {
//             detailUrl: 'ai-simplified-zero-to-hero-15',
//             lessons: '31 Lessons',
//             duration: '2.3 Hours',
//             aboutCourse: 'A beginner-friendly course to master AI concepts and tools, taking you from a complete novice to a proficient user.',
//             requirements: ['No prior experience needed', 'Enthusiasm for learning'],
//             languages: ['English', 'Hindi'],
//             reviews: [
//                 { name: 'Kunal G.', message: 'The best introduction to AI I could ask for!' }
//             ],
//             instructor: {
//                 name: 'Sara',
//                 qualification: 'MBA, Real Estate Investment Specialist',
//                 experience: '10+ Years in Domain & Real Estate',
//                 image: this.linkUrl + '/2025/06/woman-3-568x800.png'
//             },
//             courseOverview:[ 
//               'Introduction',
//               'Basics',
//               'Advanced Topics',
//               'Practical Session', 
//               'Practical Session', 
//               'Practical Session' ]
//         }
//     },
//     {
//         id: 16,
//         hours: '10.10',
//         title: 'Analyze & Optimize Facebook Ads Performance',
//         detailUrl: 'analyze-optimize-facebook-ads-performance',
//         instructorName: 'Sara',
//         instructorImg: this.linkUrl + '/2025/06/woman-3-568x800.png',
//         img: this.linkUrl + '/2025/01/Gemini_Generated_Image_8zyrdo8zyrdo8zyr.png',
//         details: {
//             detailUrl: 'analyze-optimize-facebook-ads-performance-16',
//             lessons: '31 Lessons',
//             duration: '2.3 Hours',
//             aboutCourse: 'Deep dive into Facebook Ads metrics, learn to analyze data, and implement optimization techniques for better ROI.',
//             requirements: ['Active Facebook Ads account', 'Basic knowledge of running campaigns'],
//             languages: ['English'],
//             reviews: [
//                 { name: 'Shreya V.', message: 'Fantastic breakdown of key performance indicators.' }
//             ],
//             instructor: {
//                 name: 'Sara',
//                 qualification: 'MBA, Real Estate Investment Specialist',
//                 experience: '10+ Years in Domain & Real Estate',
//                 image: this.linkUrl + '/2025/06/woman-3-568x800.png'
//             },
//             courseOverview:[ 
//               'Introduction',
//               'Basics',
//               'Advanced Topics',
//               'Practical Session', 
//               'Practical Session', 
//               'Practical Session' ]
//         }
//     },
//     {
//         id: 17,
//         hours: '10.10',
//         title: 'Build Websites with WordPress – From Scratch to Pro',
//         detailUrl: 'build-websites-with-wordpress-from-scratch-to-pro',
//         instructorName: 'Sara',
//         instructorImg: this.linkUrl + '/2025/06/woman-3-568x800.png',
//         img: this.linkUrl + '/2024/08/Gemini_Generated_Image_xbubgdxbubgdxbub-430x430.png',
//         details: {
//             detailUrl: 'build-websites-with-wordpress-from-scratch-to-pro-17',
//             lessons: '31 Lessons',
//             duration: '2.3 Hours',
//             aboutCourse: 'A complete mastery course on building professional, responsive websites using WordPress without coding.',
//             requirements: ['Domain and hosting (optional for practice)'],
//             languages: ['English', 'Hindi'],
//             reviews: [
//                 { name: 'Rahul B.', message: 'I built my first e-commerce site after taking this course!' }
//             ],
//             instructor: {
//                 name: 'Sara',
//                 qualification: 'MBA, Real Estate Investment Specialist',
//                 experience: '10+ Years in Domain & Real Estate',
//                 image: this.linkUrl + '/2025/06/woman-3-568x800.png'
//             },
//             courseOverview:[ 
//               'Introduction',
//               'Basics',
//               'Advanced Topics',
//               'Practical Session', 
//               'Practical Session', 
//               'Practical Session' ]
//         }
//     },
//     {
//         id: 18,
//         hours: '10.10',
//         title: 'ChatGPT Masterclass for Digital Marketing',
//         detailUrl: 'chatgpt-masterclass-for-digital-marketing',
//         instructorName: 'Sara',
//         instructorImg: this.linkUrl + '/2025/06/woman-3-568x800.png',
//         img: this.linkUrl + '/2025/01/Gemini_Generated_Image_nqm1arnqm1arnqm1.png',
//         details: {
//             detailUrl: 'chatgpt-masterclass-for-digital-marketing-18',
//             lessons: '31 Lessons',
//             duration: '2.3 Hours',
//             aboutCourse: 'Master the use of ChatGPT for content creation, SEO, ad copy, and overall digital marketing strategy.',
//             requirements: ['ChatGPT account (free tier is sufficient)'],
//             languages: ['English'],
//             reviews: [
//                 { name: 'Geeta M.', message: 'Uncovered so many hidden capabilities of ChatGPT for marketing.' }
//             ],
//             instructor: {
//                 name: 'Sara',
//                 qualification: 'MBA, Real Estate Investment Specialist',
//                 experience: '10+ Years in Domain & Real Estate',
//                 image: this.linkUrl + '/2025/06/woman-3-568x800.png'
//             },
//             courseOverview:[ 
//               'Introduction',
//               'Basics',
//               'Advanced Topics',
//               'Practical Session', 
//               'Practical Session', 
//               'Practical Session' ]
//         }
//     },
//     {
//         id: 19,
//         hours: '10.10',
//         title: 'Earn from AI: Step-by-Step Earning Systems',
//         detailUrl: 'earn-from-ai-step-by-step-earning-systems',
//         instructorName: 'Sara',
//         instructorImg: this.linkUrl + '/2025/06/woman-3-568x800.png',
//         img: this.linkUrl + '/2025/06/20250604_1309_AI-Earning-System_simple_compose_01jwwy1yrmfbbagrx22ybnfebp-430x430.png',
//         details: {
//             detailUrl: 'earn-from-ai-step-by-step-earning-systems-19',
//             lessons: '31 Lessons',
//             duration: '2.3 Hours',
//             aboutCourse: 'Provides actionable, step-by-step blueprints for creating multiple income streams using various AI tools.',
//             requirements: ['Access to internet and basic AI tools'],
//             languages: ['English', 'Hindi'],
//             reviews: [
//                 { name: 'Faisal J.', message: 'The earning systems are well-defined and easy to implement.' }
//             ],
//             instructor: {
//                 name: 'Sara',
//                 qualification: 'MBA, Real Estate Investment Specialist',
//                 experience: '10+ Years in Domain & Real Estate',
//                 image: this.linkUrl + '/2025/06/woman-3-568x800.png'
//             },
//             courseOverview:[ 
//               'Introduction',
//               'Basics',
//               'Advanced Topics',
//               'Practical Session', 
//               'Practical Session', 
//               'Practical Session' ]
//         }
//     },
//     {
//         id: 20,
//         hours: '10.10',
//         title: 'Email Marketing for Conversions & Growth',
//         detailUrl: 'email-marketing-for-conversions-growth',
//         instructorName: 'Sara',
//         instructorImg: this.linkUrl + '/2025/06/woman-3-568x800.png',
//         img: this.linkUrl + '/2025/01/Gemini_Generated_Image_hfq4rhfq4rhfq4rh.png',
//         details: {
//             detailUrl: 'email-marketing-for-conversions-growth-20',
//             lessons: '31 Lessons',
//             duration: '2.3 Hours',
//             aboutCourse: 'Develop high-converting email marketing campaigns and automated funnels to drive sales and business growth.',
//             requirements: ['Email service provider (e.g., Mailchimp, SendGrid)', 'Basic copywriting skills'],
//             languages: ['English'],
//             reviews: [
//                 { name: 'Nita P.', message: 'Helped me clean my lists and increase my open rate significantly.' }
//             ],
//             instructor: {
//                 name: 'Sara',
//                 qualification: 'MBA, Real Estate Investment Specialist',
//                 experience: '10+ Years in Domain & Real Estate',
//                 image: this.linkUrl + '/2025/06/woman-3-568x800.png'
//             },
//             courseOverview:[ 
//               'Introduction',
//               'Basics',
//               'Advanced Topics',
//               'Practical Session', 
//               'Practical Session', 
//               'Practical Session' ]
//         }
//     },
//     {
//         id: 21,
//         hours: '10.10',
//         title: 'Facebook Ads for E-commerce Success',
//         detailUrl: 'facebook-ads-for-e-commerce-success',
//         instructorName: 'Sara',
//         instructorImg: this.linkUrl + '/2025/06/woman-3-568x800.png',
//         img: this.linkUrl + '/2024/08/Gemini_Generated_Image_c9tjqkc9tjqkc9tj.png',
//         details: {
//             detailUrl: 'facebook-ads-for-e-commerce-success-21',
//             lessons: '31 Lessons',
//             duration: '2.3 Hours',
//             aboutCourse: 'Specialized training on running profitable Facebook ad campaigns tailored specifically for e-commerce stores.',
//             requirements: ['An active e-commerce store', 'Facebook Business Manager access'],
//             languages: ['English'],
//             reviews: [
//                 { name: 'Aarav S.', message: 'Saw a direct improvement in my store\'s ROAS after module 3.' }
//             ],
//             instructor: {
//                 name: 'Sara',
//                 qualification: 'MBA, Real Estate Investment Specialist',
//                 experience: '10+ Years in Domain & Real Estate',
//                 image: this.linkUrl + '/2025/06/woman-3-568x800.png'
//             },
//             courseOverview:[ 
//               'Introduction',
//               'Basics',
//               'Advanced Topics',
//               'Practical Session', 
//               'Practical Session', 
//               'Practical Session' ]
//         }
//     },
//     {
//         id: 22,
//         hours: '10.10',
//         title: 'Facebook Ads Mastery for Lead Generation',
//         detailUrl: 'facebook-ads-mastery-for-lead-generation',
//         instructorName: 'Sara',
//         instructorImg: this.linkUrl + '/2025/06/woman-3-568x800.png',
//         img: this.linkUrl + '/2024/08/Gemini_Generated_Image_tlk8jxtlk8jxtlk8.png',
//         details: {
//             detailUrl: 'facebook-ads-mastery-for-lead-generation-22',
//             lessons: '31 Lessons',
//             duration: '2.3 Hours',
//             aboutCourse: 'Master advanced Facebook advertising techniques to consistently generate high-quality leads for any business.',
//             requirements: ['Knowledge of Facebook Ad basics'],
//             languages: ['English', 'Hindi'],
//             reviews: [
//                 { name: 'Tanvi M.', message: 'The custom audience strategies were phenomenal for lead quality.' }
//             ],
//             instructor: {
//                 name: 'Sara',
//                 qualification: 'MBA, Real Estate Investment Specialist',
//                 experience: '10+ Years in Domain & Real Estate',
//                 image: this.linkUrl + '/2025/06/woman-3-568x800.png'
//             },
//             courseOverview:[ 
//               'Introduction',
//               'Basics',
//               'Advanced Topics',
//               'Practical Session', 
//               'Practical Session', 
//               'Practical Session' ]
//         }
//     },
//     {
//         id: 23,
//         hours: '10.10',
//         title: 'Fundamentals of Digital Marketing',
//         detailUrl: 'fundamentals-of-digital-marketing',
//         instructorName: 'Sara',
//         instructorImg: this.linkUrl + '/2025/06/woman-3-568x800.png',
//         img: this.linkUrl + '/2024/08/Gemini_Generated_Image_wmnrldwmnrldwmnr.png',
//         details: {
//             detailUrl: 'fundamentals-of-digital-marketing-23',
//             lessons: '31 Lessons',
//             duration: '2.3 Hours',
//             aboutCourse: 'A foundational course covering all core aspects of digital marketing, including SEO, social media, and paid ads.',
//             requirements: ['None'],
//             languages: ['English', 'Hindi'],
//             reviews: [
//                 { name: 'Pawan D.', message: 'Perfect course for starting my digital marketing journey.' }
//             ],
//             instructor: {
//                 name: 'Sara',
//                 qualification: 'MBA, Real Estate Investment Specialist',
//                 experience: '10+ Years in Domain & Real Estate',
//                 image: this.linkUrl + '/2025/06/woman-3-568x800.png'
//             },
//             courseOverview:[ 
//               'Introduction',
//               'Basics',
//               'Advanced Topics',
//               'Practical Session', 
//               'Practical Session', 
//               'Practical Session' ]
//         }
//     },
//     {
//         id: 24,
//         hours: '10.10',
//         title: 'Generate Leads Without a Website',
//         detailUrl: 'generate-leads-without-a-website',
//         instructorName: 'Sara',
//         instructorImg: this.linkUrl + '/2025/06/woman-3-568x800.png',
//         img: this.linkUrl + '/2025/01/Gemini_Generated_Image_qh08riqh08riqh08.png',
//         details: {
//             detailUrl: 'generate-leads-without-a-website-24',
//             lessons: '31 Lessons',
//             duration: '2.3 Hours',
//             aboutCourse: 'Discover effective, low-cost strategies to acquire high-quality leads using platforms and tools that don\'t require a dedicated website.',
//             requirements: ['LinkedIn or other social platform access'],
//             languages: ['English'],
//             reviews: [
//                 { name: 'Divya R.', message: 'Brilliant tactics for service providers on a budget.' }
//             ],
//             instructor: {
//                 name: 'Sara',
//                 qualification: 'MBA, Real Estate Investment Specialist',
//                 experience: '10+ Years in Domain & Real Estate',
//                 image: this.linkUrl + '/2025/06/woman-3-568x800.png'
//             },
//             courseOverview:[ 
//               'Introduction',
//               'Basics',
//               'Advanced Topics',
//               'Practical Session', 
//               'Practical Session', 
//               'Practical Session' ]
//         }
//     },
//     {
//         id: 25,
//         hours: '10.10',
//         title: 'Google Analytics for Beginners',
//         detailUrl: 'google-analytics-for-beginners',
//         instructorName: 'Sara',
//         instructorImg: this.linkUrl + '/2025/06/woman-3-568x800.png',
//         img: this.linkUrl + '/2025/01/Gemini_Generated_Image_c605z3c605z3c605.png',
//         details: {
//             detailUrl: 'google-analytics-for-beginners-25',
//             lessons: '31 Lessons',
//             duration: '2.3 Hours',
//             aboutCourse: 'Learn how to set up, navigate, and interpret data from Google Analytics to understand website traffic and user behavior.',
//             requirements: ['Access to Google Analytics or ability to create an account'],
//             languages: ['English', 'Hindi'],
//             reviews: [
//                 { name: 'Amit G.', message: 'Finally understand the difference between GA4 and Universal Analytics.' }
//             ],
//             instructor: {
//                 name: 'Sara',
//                 qualification: 'MBA, Real Estate Investment Specialist',
//                 experience: '10+ Years in Domain & Real Estate',
//                 image: this.linkUrl + '/2025/06/woman-3-568x800.png'
//             },
//             courseOverview:[ 
//               'Introduction',
//               'Basics',
//               'Advanced Topics',
//               'Practical Session', 
//               'Practical Session', 
//               'Practical Session' ]
//         }
//     },
//     {
//         id: 26,
//         hours: '10.10',
//         title: 'High-Converting Landing Page Mastery',
//         detailUrl: 'high-converting-landing-page-mastery',
//         instructorName: 'Sara',
//         instructorImg: this.linkUrl + '/2025/06/woman-3-568x800.png',
//         img: this.linkUrl + '/2024/08/Gemini_Generated_Image_z1meztz1meztz1me.png',
//         details: {
//             detailUrl: 'high-converting-landing-page-mastery-26',
//             lessons: '31 Lessons',
//             duration: '2.3 Hours',
//             aboutCourse: 'Learn the psychological principles and design hacks necessary to build landing pages that consistently convert visitors into leads or customers.',
//             requirements: ['Basic understanding of web design (not mandatory)'],
//             languages: ['English'],
//             reviews: [
//                 { name: 'Jyoti K.', message: 'My conversion rate doubled after following the formula provided.' }
//             ],
//             instructor: {
//                 name: 'Sara',
//                 qualification: 'MBA, Real Estate Investment Specialist',
//                 experience: '10+ Years in Domain & Real Estate',
//                 image: this.linkUrl + '/2025/06/woman-3-568x800.png'
//             },
//             courseOverview:[ 
//               'Introduction',
//               'Basics',
//               'Advanced Topics',
//               'Practical Session', 
//               'Practical Session', 
//               'Practical Session' ]
//         }
//     },
//     {
//         id: 27,
//         hours: '10.10',
//         title: 'Launch & Grow Your Store with Shopify',
//         detailUrl: 'launch-grow-your-store-with-shopify',
//         instructorName: 'Sara',
//         instructorImg: this.linkUrl + '/2025/06/woman-3-568x800.png',
//         img: this.linkUrl + '/2024/08/Gemini_Generated_Image_ghnjh9ghnjh9ghnj-1.png',
//         details: {
//             detailUrl: 'launch-grow-your-store-with-shopify-27',
//             lessons: '31 Lessons',
//             duration: '2.3 Hours',
//             aboutCourse: 'A step-by-step guide to setting up a profitable e-commerce store on the Shopify platform and scaling it for growth.',
//             requirements: ['A product idea', 'Shopify account (trial is fine)'],
//             languages: ['English', 'Hindi'],
//             reviews: [
//                 { name: 'Vivek P.', message: 'Very practical and covered all the essentials from product sourcing to marketing.' }
//             ],
//             instructor: {
//                 name: 'Sara',
//                 qualification: 'MBA, Real Estate Investment Specialist',
//                 experience: '10+ Years in Domain & Real Estate',
//                 image: this.linkUrl + '/2025/06/woman-3-568x800.png'
//             },
//             courseOverview:[ 
//               'Introduction',
//               'Basics',
//               'Advanced Topics',
//               'Practical Session', 
//               'Practical Session', 
//               'Practical Session' ]
//         }
//     },
//     {
//         id: 28,
//         hours: '10.10',
//         title: 'Masterclass to Beat Your Competition',
//         detailUrl: 'masterclass-to-beat-your-competition',
//         instructorName: 'Sara',
//         instructorImg: this.linkUrl + '/2025/06/woman-3-568x800.png',
//         img: this.linkUrl + '/2024/08/Gemini_Generated_Image_tdtj0gtdtj0gtdtj-430x430.png',
//         details: {
//             detailUrl: 'masterclass-to-beat-your-competition-28',
//             lessons: '31 Lessons',
//             duration: '2.3 Hours',
//             aboutCourse: 'Strategic insights and competitive analysis techniques to identify competitor weaknesses and position your business for market dominance.',
//             requirements: ['An established business or product'],
//             languages: ['English'],
//             reviews: [
//                 { name: 'Gaurav H.', message: 'The competitor spy tools introduced were invaluable.' }
//             ],
//             instructor: {
//                 name: 'Sara',
//                 qualification: 'MBA, Real Estate Investment Specialist',
//                 experience: '10+ Years in Domain & Real Estate',
//                 image: this.linkUrl + '/2025/06/woman-3-568x800.png'
//             },
//             courseOverview:[ 
//               'Introduction',
//               'Basics',
//               'Advanced Topics',
//               'Practical Session', 
//               'Practical Session', 
//               'Practical Session' ]
//         }
//     },
//     {
//         id: 29,
//         hours: '10.10',
//         title: 'Mastering Google Search Ads',
//         detailUrl: 'mastering-google-search-ads',
//         instructorName: 'Sara',
//         instructorImg: this.linkUrl + '/2025/06/woman-3-568x800.png',
//         img: this.linkUrl + '/2024/08/Gemini_Generated_Image_oq1ooooq1ooooq1o.png',
//         details: {
//             detailUrl: 'mastering-google-search-ads-29',
//             lessons: '31 Lessons',
//             duration: '2.3 Hours',
//             aboutCourse: 'A comprehensive guide to creating, optimizing, and scaling profitable campaigns on Google Search Network.',
//             requirements: ['Google Ads account', 'Basic understanding of keywords'],
//             languages: ['English', 'Hindi'],
//             reviews: [
//                 { name: 'Preeti M.', message: 'The deep dive into Quality Score optimization was excellent.' }
//             ],
//             instructor: {
//                 name: 'Sara',
//                 qualification: 'MBA, Real Estate Investment Specialist',
//                 experience: '10+ Years in Domain & Real Estate',
//                 image: this.linkUrl + '/2025/06/woman-3-568x800.png'
//             },
//             courseOverview:[ 
//               'Introduction',
//               'Basics',
//               'Advanced Topics',
//               'Practical Session', 
//               'Practical Session', 
//               'Practical Session' ]
//         }
//     },
//     {
//         id: 30,
//         hours: '10.10',
//         title: 'Omnipresence Advertising Strategy',
//         detailUrl: 'omnipresence-advertising-strategy',
//         instructorName: 'Sara',
//         instructorImg: this.linkUrl + '/2025/06/woman-3-568x800.png',
//         img: this.linkUrl + '/2025/01/Gemini_Generated_Image_skso46skso46skso-430x430.png',
//         details: {
//             detailUrl: 'omnipresence-advertising-strategy-30',
//             lessons: '31 Lessons',
//             duration: '2.3 Hours',
//             aboutCourse: 'Learn how to strategically deploy ads across multiple platforms to ensure your brand is seen everywhere, building massive trust and authority.',
//             requirements: ['Budget for multiple ad platforms'],
//             languages: ['English'],
//             reviews: [
//                 { name: 'Siddharth T.', message: 'The retargeting framework alone is a goldmine.' }
//             ],
//             instructor: {
//                 name: 'Sara',
//                 qualification: 'MBA, Real Estate Investment Specialist',
//                 experience: '10+ Years in Domain & Real Estate',
//                 image: this.linkUrl + '/2025/06/woman-3-568x800.png'
//             },
//             courseOverview:[ 
//               'Introduction',
//               'Basics',
//               'Advanced Topics',
//               'Practical Session', 
//               'Practical Session', 
//               'Practical Session' ]
//         }
//     },
//     {
//         id: 31,
//         hours: '10.10',
//         title: 'Sales Funnel Mastery Course',
//         detailUrl: 'sales-funnel-mastery-course',
//         instructorName: 'Sara',
//         instructorImg: this.linkUrl + '/2025/06/woman-3-568x800.png',
//         img: this.linkUrl + '/2024/08/Gemini_Generated_Image_tk948ytk948ytk94.png',
//         details: {
//             detailUrl: 'sales-funnel-mastery-course-31',
//             lessons: '31 Lessons',
//             duration: '2.3 Hours',
//             aboutCourse: 'Design, build, and optimize sales funnels that automate your sales process and maximize customer lifetime value.',
//             requirements: ['A product or service to sell'],
//             languages: ['English', 'Hindi'],
//             reviews: [
//                 { name: 'Naveen R.', message: 'The flowcharts for different funnel types were extremely helpful.' }
//             ],
//             instructor: {
//                 name: 'Sara',
//                 qualification: 'MBA, Real Estate Investment Specialist',
//                 experience: '10+ Years in Domain & Real Estate',
//                 image: this.linkUrl + '/2025/06/woman-3-568x800.png'
//             },
//             courseOverview:[ 
//               'Introduction',
//               'Basics',
//               'Advanced Topics',
//               'Practical Session', 
//               'Practical Session', 
//               'Practical Session' ]
//         }
//     },
//     {
//         id: 32,
//         hours: '10.10',
//         title: 'Sell Your Course with Facebook Ads',
//         detailUrl: 'sell-your-course-with-facebook-ads',
//         instructorName: 'Sara',
//         instructorImg: this.linkUrl + '/2025/06/woman-3-568x800.png',
//         img: this.linkUrl + '/2024/08/Gemini_Generated_Image_g6apktg6apktg6ap.png',
//         details: {
//             detailUrl: 'sell-your-course-with-facebook-ads-32',
//             lessons: '31 Lessons',
//             duration: '2.3 Hours',
//             aboutCourse: 'Targeted strategies for using Facebook Ads to sell your online course, covering audience research and campaign structure for high enrollment.',
//             requirements: ['An existing online course to sell'],
//             languages: ['English'],
//             reviews: [
//                 { name: 'Isha L.', message: 'The targeting strategies were spot-on for finding my ideal students.' }
//             ],
//             instructor: {
//                 name: 'Sara',
//                 qualification: 'MBA, Real Estate Investment Specialist',
//                 experience: '10+ Years in Domain & Real Estate',
//                 image: this.linkUrl + '/2025/06/woman-3-568x800.png'
//             },
//             courseOverview:[ 
//               'Introduction',
//               'Basics',
//               'Advanced Topics',
//               'Practical Session', 
//               'Practical Session', 
//               'Practical Session' ]
//         },
//     },
//     {
//         id: 33,
//         hours: '10.10',
//         title: 'Write Powerful Ad Copy & Video Scripts',
//         detailUrl: 'write-powerful-ad-copy-video-scripts',
//         instructorName: 'Sara',
//         instructorImg: this.linkUrl + '/2025/06/woman-3-568x800.png',
//         img: this.linkUrl + '/2025/01/Gemini_Generated_Image_pd2tzupd2tzupd2t.png',
//         details: {
//             detailUrl: 'write-powerful-ad-copy-video-scripts-33',
//             lessons: '31 Lessons',
//             duration: '2.3 Hours',
//             aboutCourse: 'Master the principles of compelling direct-response copywriting for both text ads and engaging video scripts that convert.',
//             requirements: ['Basic writing skills'],
//             languages: ['English', 'Hindi'],
//             reviews: [
//                 { name: 'Bharat D.', message: 'The templates for video scripts were a huge time-saver.' }
//             ],
//             instructor: {
//                 name: 'Sara',
//                 qualification: 'MBA, Real Estate Investment Specialist',
//                 experience: '10+ Years in Domain & Real Estate',
//                 image: this.linkUrl + '/2025/06/woman-3-568x800.png'
//             },
//             courseOverview:[ 
//               'Introduction',
//               'Basics',
//               'Advanced Topics',
//               'Practical Session', 
//               'Practical Session', 
//               'Practical Session' ]
//         }
//     }
// ];
isPlaying = false
thumbnailUrl = '...'
videoUrl = '../../../../assets/images/course/intro.mp4';
public courseDetail:any;
public showCourseDetail:any = false;
public imageIndex:any;
public imageUrl: any;
  constructor( private authService:AuthService) {
      this.authService.getCourse().subscribe(data => {
          this.courses = data;
          const fullUrl = window.location.href;
             const slug = fullUrl.split('details/')[1]?.split('?')[0];
             this.videoUrl = '../../../../assets/images/course/videos/'+slug+'.mp4';
             this.imageIndex = this.courses.findIndex(
                course => course?.detailUrl === slug
              );
             this.imageUrl = '../../../../assets/images/course/'+String(this.imageIndex + 1).padStart(3, '0')+'.jpg';
         this.courseDetail = this.courses.find(
           course => course?.detailUrl === slug
         );
     });
     
        this.showCourseDetail = true;

  }

  ngOnInit(): void {
      
      
        
      //  this.courseDetail = this.courses.find(course => course.details.detailUrl === fullUrl.split('details/')[1]);
    //    console.log('Full URL:', fullUrl.split('details/')[1]);
    //    console.log('Course Detail:', this.courseDetail);
  }
  getImageName(index: number): string {
    const imgNumber = String(this.imageIndex + 1).padStart(3, '0'); // 001, 002, ...
    return imgNumber + '.jpg';
  }
}
