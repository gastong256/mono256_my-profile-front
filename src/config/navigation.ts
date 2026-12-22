// Keep both section indexes in the order the sections appear in Home.
export const homeSections = [
  { num: "01", id: "whoami", label: "Profile", mobileLabel: "Profile" },
  {
    num: "02",
    id: "experience",
    label: "Experience",
    mobileLabel: "Experience",
  },
  {
    num: "03",
    id: "selected-systems",
    label: "Technical work",
    mobileLabel: "Work",
  },
  { num: "04", id: "about", label: "About", mobileLabel: "About" },
  { num: "05", id: "contact", label: "Contact", mobileLabel: "Contact" },
] as const;

export const homeSectionIds = homeSections.map((section) => section.id);
