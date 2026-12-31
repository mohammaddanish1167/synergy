/**
 * Testimonials Data - Synergy Scholars Academia
 * Existing repository scholar reviews retained with consistent institutional branding.
 */

export const testimonials = [
  {
    id: 'tp-1',
    name: 'Bafana Peter Malinga',
    location: 'ZA',
    reviewsCount: '1 review',
    date: 'October 12, 2025',
    course: 'PhD Program',
    text: 'My PhD journey with Synergy Scholars Academia was remarkably smooth, structured, and professionally guided from start to finish.',
    rating: 5,
    source: 'Trustpilot',
    accent: '#2455D6',
    useful: true,
  },
  {
    id: 'tp-6',
    name: 'Swati Srivastava',
    location: 'CA',
    reviewsCount: '1 review',
    date: 'August 12, 2025',
    course: 'PhD Program',
    text: 'The mentorship I received was exceptional. All advisors demonstrated profound expertise and genuine commitment. I wholeheartedly recommend Synergy Scholars Academia for anyone pursuing a PhD with excellence.',
    rating: 5,
    source: 'Trustpilot',
    accent: '#7655C8',
    useful: true,
  },
  {
    id: 'tp-7',
    name: 'Carl Brettle',
    location: 'GB',
    reviewsCount: '5 reviews',
    date: 'June 17, 2025',
    course: 'Professional Support',
    text: 'Exceptional service. The team provided straightforward, professional guidance that delivered outstanding results. The support from our dedicated advisor and the entire team was truly remarkable.',
    rating: 5,
    source: 'Trustpilot',
    accent: '#D9A441',
    useful: true,
  },
  {
    id: 'tp-8',
    name: 'M Ola Tijani',
    location: 'NG',
    reviewsCount: '5 reviews',
    date: 'May 21, 2025',
    course: 'Educational Support Service',
    text: 'Outstanding Educational Excellence. The team at Synergy Scholars Academia demonstrates exceptional professionalism with impeccable communication and responsive service. Dedicated to delivering excellence, resulting in the award of distinguished degrees at Bachelor, Master, and Doctorate levels.',
    rating: 5,
    source: 'Trustpilot',
    accent: '#159D9A',
    useful: true,
  },
  {
    id: 'tp-9',
    name: 'Lee',
    location: 'GB',
    reviewsCount: '9 reviews',
    date: 'April 3, 2025',
    course: 'Doctorate Program',
    text: 'I engaged Synergy Scholars Academia for my doctorate journey. The team demonstrated exceptional professionalism and provided invaluable support whenever needed. While due diligence is essential with any educational provider, I thoroughly researched all accreditations, and throughout the process, they delivered exactly as promised. The experience exceeded expectations.',
    rating: 5,
    source: 'Trustpilot',
    accent: '#4939A8',
    useful: true,
  },
  {
    id: 'tp-10',
    name: 'Elizabeth Samuh',
    location: 'GB',
    reviewsCount: '10 reviews',
    date: 'April 26, 2025',
    course: 'Honorary Doctorate in Social Science',
    text: 'Receiving an Honorary Doctorate of Philosophy in Social Science and Health Care represents a profound milestone in my distinguished journey. This recognition is both well-honored and well-deserved, marking a continuation of excellence and fulfillment in my professional trajectory.',
    rating: 5,
    source: 'Trustpilot',
    accent: '#873B59',
    useful: true,
  },
];

export const featuredTestimonials = testimonials.slice(0, 4);

export const getTestimonialsByProgram = (programType) => {
  const programMap = {
    phd: ['PhD Program', 'PhD in AI by Research'],
    dba: ['Doctor of Business Administration (DBA)'],
    doctorate: ['Doctorate Program', 'Honorary Doctorate in Social Science'],
    all: ['Educational Support Service', 'Professional Support', 'Customer Service Experience'],
  };
  if (!programMap[programType]) return testimonials;
  return testimonials.filter((t) => programMap[programType].includes(t.course));
};

export const getTestimonialStats = () => ({
  totalReviews: testimonials.length,
  averageRating: 5.0,
  countries: [...new Set(testimonials.map((t) => t.location))],
  programs: [...new Set(testimonials.map((t) => t.course))],
  dateRange: {
    oldest: testimonials[testimonials.length - 1].date,
    newest: testimonials[0].date,
  },
});
