import HomeBoxes from "./HomeBoxes.astro";

export default {
  title: "Public/Sections/HomeBoxes",
  component: HomeBoxes,
};

export const FourBoxes = {
  args: {
    boxes: [
      {
        heading: "Personal imports",
        paragraphs: ["Tell us the car you want and we find it in Japan."],
        linkLabel: "How it works",
        linkHref: "/personal-import",
      },
      { heading: "New and used parts", paragraphs: ["Yahoo Japan and Up Garage."] },
      { heading: "Trusted partners", paragraphs: ["Two English-speaking agents in Japan."] },
    ],
    reviewsHeading: "Brilliant reviews",
    reviews: [
      { name: "Ada Lovelace", quote: "Straightforward from the first call." },
      { name: "Grace Hopper", quote: "The car arrived as described." },
      { name: "Katherine Johnson", quote: "Clear costs from auction to the door." },
    ],
    googleHref: "https://www.google.com/search?q=Origin+Japan",
  },
};
