import HighlightBoxes from "./HighlightBoxes.astro";

const boxes = [
  { heading: "Personal imports", body: "We find, inspect and import your car from Japan.", linkLabel: "Personal Import Service", linkHref: "/personal-import" },
  { heading: "New and used parts", body: "Parts from Yahoo Japan and Up Garage.", linkLabel: "Ask about parts", linkHref: "/contact" },
  { heading: "Trusted partners", body: "Two English-speaking agents in Japan.", linkLabel: "How it works", linkHref: "/personal-import" },
  { heading: "Showroom", body: "Cars already in the UK.", linkLabel: "See the showroom", linkHref: "/showroom" },
];

export default {
  title: "Public/Sections/Highlight boxes",
  component: HighlightBoxes,
};

export const FourBoxes = { args: { boxes } };

export const WithoutLinks = { args: { boxes: boxes.map(({ heading, body }) => ({ heading, body })) } };
