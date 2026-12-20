/**
 * Real student testimonials and videos.
 *
 * The site only shows testimonial / video sections when these lists are not
 * empty, so nothing fabricated is ever displayed. Add entries ONLY with the
 * student's permission, e.g.:
 *
 *   {
 *     name: "Student Name",
 *     initials: "SN",
 *     university: "Istanbul Kent University",
 *     program: "Computer Engineering · Bachelor's",
 *     year: "2025",
 *     quote: "Their exact words…",
 *   }
 */
export type Testimonial = {
  name:       string;
  initials:   string;
  university: string;
  program:    string;
  year?:      string;
  quote:      string;
};

export type VideoTestimonial = {
  id:    string;
  title: string;
  /** YouTube / Vimeo embed URL */
  embedUrl: string;
};

export const TESTIMONIALS: Testimonial[] = [];
export const VIDEOS: VideoTestimonial[] = [];
