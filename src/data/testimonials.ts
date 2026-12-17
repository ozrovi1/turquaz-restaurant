import { branches } from "./branches";

/**
 * Real 5-star Google reviews, copied from each branch's Google Maps profile (17 Dec 2026).
 * Wording is the reviewer's own (typos kept); "…" marks a cut. Reviewer shown as first name +
 * last initial only. Staff names were cut where they could identify an employee.
 */
export interface GoogleReview {
  branchSlug: string;
  author: string;
  quote: string;
}

export interface Testimonial {
  quote: string;
  author: string;
  /** Branch the review was left for, shown under the author */
  branchName: string;
}

const REVIEWS_PER_PAGE = 3;

export const googleReviews: GoogleReview[] = [
  {
    branchSlug: "aldershot",
    author: "Duncan S.",
    quote:
      "Had a fantastic evening here and I highly recommend this place. The food was divine and so much of it. The portions were very generous and were cooked to perfection. Next time we go i will take a larger group as its such a nice place to go and eat",
  },
  {
    branchSlug: "aldershot",
    author: "Klana G.",
    quote:
      "Very good customer service. We went on my daughter's birthday and they gave her a surprise cake. … The food was fresh, hot and nicely seasoned. Will definitely come again.",
  },
  {
    branchSlug: "aldershot",
    author: "Ben S.",
    quote:
      "Complimentary bread and dip starter, turkish delights and tea over the meal, calm, polite service (no rush). Food tasted great and the portion sizes were impressive! Pricing also very fair, would definitely come again.",
  },
  {
    branchSlug: "feltham",
    author: "Kayleigh",
    quote:
      "The food here is absolutely insane!!! The best feta I've ever tasted. The meat was so flavoursome and juicy that I didn't even want to add any sauce incase it ruined the taste. The service was exceptional, staff were friendly, happy and helpful. … I cannot recommend this place enough",
  },
  {
    branchSlug: "feltham",
    author: "Cimone H.",
    quote:
      "Ambience of the restaurant was nice. Service was amazing! Food on point, we ordered a platter for 3..... the portions are big. Every piece of meat was succulent! We had coffee and mango delight for dessert. Thank you chefs and waiters. You made our night!",
  },
  {
    branchSlug: "feltham",
    author: "Sandra",
    quote:
      "The most delicious and flavourful Turkish food I’ve ever had. You can taste the quality and love that has been put into the food. That’s why it’s always packed in there. I’ve been quite a few times and ordered different things and I have loved all of them! Service is also great, they really care about you and your experience and it shows.",
  },
  {
    branchSlug: "staines",
    author: "Anna K.",
    quote:
      "Turkuaz restaurant has become our weekly favourite! The food is always delicious, the portions are great and the staff are absolutely lovely. Consistently brilliant service. Looking forward to our next visit!",
  },
  {
    branchSlug: "staines",
    author: "Cara T.",
    quote:
      "My first experience of this new restaurant and what a great experience! The staff were friendly and attentive. Most importantly, there was enough of them to be able to offer excellent service. As for the food… all beautifully cooked and so tasty. A proper Turkish experience!",
  },
  {
    branchSlug: "staines",
    author: "Kathrine G.",
    quote:
      "Absolutely delicious food at this restaurant. It was very busy which reflects the service and quality of the food.",
  },
  {
    branchSlug: "crawley-leisure-park",
    author: "Andy P.",
    quote:
      "… Food was 10/10 aswell, would highly recommend this place to anyone! Really nice vibe to the place aswell. I will be returning with my family as they also have a decent kids menu.",
  },
  {
    branchSlug: "crawley-leisure-park",
    author: "Stacey M.",
    quote:
      "I came for a birthday meal with my family and the experience was amazing the Staff are very friendly, the food was outstanding and it’s such a warm environment.",
  },
  {
    branchSlug: "crawley-leisure-park",
    author: "Dari S.",
    quote:
      "Exceptional service … Very clean, very pleasant and great attention to details. Checked back with us to make sure the food and service are on the highest level.",
  },
  {
    branchSlug: "eastleigh",
    author: "Cassie M.",
    quote:
      "Absolutley fantastic food and service. Cant recommend enough! All staff are very attentive. Food was full of flavour and very well presented. Every little detail was five stars! … Will certainly return again soon!",
  },
  {
    branchSlug: "eastleigh",
    author: "Sarah A.",
    quote:
      "Turkuaz was delicious!! Complimentary salad, dip and bread! Generous starters, mains and desserts! great service and very friendly … we will be back for sure",
  },
  {
    branchSlug: "eastleigh",
    author: "Karon M.",
    quote:
      "We went for the first time to Turquez, couldn’t fault it. Food was amazing & lots of it, service was first class …",
  },
];

function branchNameFor(slug: string): string {
  return branches.find((b) => b.slug === slug)?.name ?? slug;
}

function toTestimonial(review: GoogleReview): Testimonial {
  return { quote: review.quote, author: review.author, branchName: branchNameFor(review.branchSlug) };
}

/**
 * A branch's own Google reviews. A branch with none yet (e.g. a new opening) gets
 * the first review of each other branch, labelled with that branch's name.
 */
export function getTestimonialsFor(slug: string): Testimonial[] {
  const own = googleReviews.filter((r) => r.branchSlug === slug);
  if (own.length > 0) return own.slice(0, REVIEWS_PER_PAGE).map(toTestimonial);

  const firstPerBranch = new Map<string, GoogleReview>();
  for (const review of googleReviews) {
    if (!firstPerBranch.has(review.branchSlug)) firstPerBranch.set(review.branchSlug, review);
  }
  return [...firstPerBranch.values()].map(toTestimonial);
}
