export const clinic = {
  name: "Heart Care – Dr. Pranav Kumar",
  shortName: "Heart Care",
  doctorName: "Dr. Pranav Kumar",
  area: "Adampur, Bhagalpur",
  city: "Bhagalpur",
  focus: "Heart care / cardiology-focused clinic",
  addressSignal:
    "Radha Rani Sinha Road, near Akashwani / Akashwani Chowk, Adampur, Bhagalpur",
  fullAddress:
    "near Akashwani, Radha Rani Sinha Road, Akashwani Chowk, Adampur, Bhagalpur, Bihar 812002",
  phone: "+91 95704 76187",
  phoneLabel: "+91 95704 76187",
  timings: {
    days: "All 7 days",
    morning: "10:00 am–2:00 pm",
    evening: "6:00 pm–8:00 pm",
    display: "10:00 am–2:00 pm and 6:00 pm–8:00 pm",
  },
  doctorQualifications: [] as string[],
  hospitalAffiliations: [] as string[],
  sourceNotes: [
    "Phone and public-listing services should be confirmed by the clinic owner before final launch.",
    "Doctor qualifications and hospital affiliations are intentionally blank until confirmed.",
  ],
};

export const contactLinks = {
  phoneHref: clinic.phone ? `tel:${clinic.phone.replace(/[^\d+]/g, "")}` : "",
};
