import { CategoryOption } from "@/types";

export const SITE_NAME = "SalaSchoolGist";
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://salaschoolgist.ng";
export const SITE_DESCRIPTION =
  "Reliable Nigerian education updates on JAMB, WAEC, NECO, Post UTME, admissions, scholarships, and campus opportunities.";

export const CATEGORIES: CategoryOption[] = [
  {
    name: "JAMB",
    slug: "jamb",
    description: "JAMB exam updates, cut-off marks, and UTME preparation guides."
  },
  {
    name: "WAEC",
    slug: "waec",
    description: "WAEC registration, timetable, and result checker updates."
  },
  {
    name: "NECO",
    slug: "neco",
    description: "NECO exam dates, result release, and candidate support."
  },
  {
    name: "Post UTME",
    slug: "post-utme",
    description: "Post UTME screening forms, dates, and institution guides."
  },
  {
    name: "Scholarships",
    slug: "scholarships",
    description: "Local and international scholarship opportunities for students."
  },
  {
    name: "Universities",
    slug: "universities",
    description: "University admission, school fees, calendars, and campus news."
  },
  {
    name: "Polytechnics",
    slug: "polytechnics",
    description: "Polytechnic admission lists, ND/HND updates, and notices."
  },
  {
    name: "NYSC",
    slug: "nysc",
    description: "NYSC mobilisation, call-up letters, and orientation camp updates."
  },
  {
    name: "Admission Lists",
    slug: "admission-lists",
    description: "Latest admission list releases across institutions in Nigeria."
  }
];

export const NAV_LINKS = [
  { name: "Home", href: "/" },
  ...CATEGORIES.map((item) => ({ name: item.name, href: `/category/${item.slug}` }))
];

export const CONTACT_INFO = {
  email: "hello@salaschoolgist.ng",
  whatsapp: "2348012345678",
  phone: "+234 801 234 5678",
  address: "Lagos, Nigeria"
};

export const AD_SLOTS = {
  homepageTop: "Homepage Top Banner",
  homepageMid: "Homepage Mid Rectangle",
  sidebarTop: "Sidebar Top Ad",
  postBottom: "Article Bottom Banner"
};
