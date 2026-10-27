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
    review: { name: "Ada Lovelace", quote: "Straightforward from the first call." },
    googleHref: "https://www.google.com/search?q=Origin+Japan",
  },
};
