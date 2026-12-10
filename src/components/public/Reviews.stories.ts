import Reviews from "./Reviews.astro";

export default {
  title: "Public/Sections/Reviews",
  component: Reviews,
};

export const FourReviews = {
  args: {
    heading: "Brilliant reviews",
    googleHref: "https://www.google.com/search?q=Origin+Japan",
    reviews: [
      { name: "Ada L.", quote: "Straightforward from the first call." },
      { name: "Grace H.", quote: "The car arrived as described." },
      { name: "Alan T.", quote: "Clear about the fees and costs along the way, nothing is hidden." },
      { name: "Katherine J.", quote: "The whole process was smooth and professional." },
    ],
  },
};

export const TwoReviews = {
  args: {
    heading: "Brilliant reviews",
    googleHref: "https://www.google.com/search?q=Origin+Japan",
    reviews: [
      { name: "Ada Lovelace", quote: "Straightforward from the first call." },
      { name: "Grace Hopper", quote: "The car arrived as described." },
    ],
  },
};
