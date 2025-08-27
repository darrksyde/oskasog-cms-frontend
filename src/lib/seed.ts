import { ProgrammeType, Programme, Person, Album, Article, AdmissionData, SupportData, SettingsData } from './types';

export const seedProgrammeTypes: ProgrammeType[] = [
    { id: 'pt1', name: 'Postgraduate Diplomas', overview: 'Overview for PGDs.', discoverTitle: 'Discover PGDs', discoverDesc: 'Description for PGDs', brochure: '' },
    { id: 'pt2', name: 'PhD', overview: 'Overview for PhDs.', discoverTitle: 'Discover PhDs', discoverDesc: 'Description for PhDs', brochure: '' },
    { id: 'pt3', name: 'Short Term Courses', overview: 'Overview for Short Courses.', discoverTitle: 'Discover Short Courses', discoverDesc: 'Description for Short Courses', brochure: '' },
    { id: 'pt4', name: 'Research', overview: 'Overview for Research.', discoverTitle: 'Discover Research', discoverDesc: 'Description for Research', brochure: '' },
    { id: 'pt5', name: 'Masters', overview: 'Overview for Masters.', discoverTitle: 'Discover Masters', discoverDesc: 'Description for Masters', brochure: '' },
];
export const seedProgrammes: Programme[] = [
  { id: "p1", typeId: "pt5", name: "Governance Studies", overview: "Develop advanced skills in governance and public policy.", seoTitle: "Masters in Governance Studies", seoDesc: "Postgraduate programme at OSKASOG." },
  { id: "p2", typeId: "pt4", name: "Research Methods & Impact", overview: "Deep-dive into qualitative and quantitative research methods.", seoTitle: "Research Programme", seoDesc: "Research at OSKASOG." },
];
export const seedPeople: Person[] = [
  { id: "u1", name: "HRM Oba XXX", role: "Chairman, Governing Board", group: "Governing Board", photo: "", shortBio: "Leader and visionary.", fullProfile: "Longer biography here...", links: { linkedin: "", website: "" }, order: 1 },
  { id: "u2", name: "Dr. Jane Doe", role: "Rector (Principal Officer)", group: "Principal Officers", photo: "", shortBio: "Academic leader.", fullProfile: "Full professional profile...", links: { linkedin: "", website: "" }, order: 1 },
];
export const seedAlbums: Album[] = [ { id: "a1", title: "Virtual Tour", intro: "A quick look at our facilities.", images: [ { id: "i1", file: "", caption: "Main building" } ] } ];
export const seedArticles: Article[] = [
  { id: "n1", title: "New Session Announced", category: "Announcement", author: "Admin", cover: "", body: "Dates and details...", tags: ["session"], date: "2025-08-01", slug: 'new-session-announced', excerpt: 'Brief description...', content: '<h1>Welcome!</h1><p>Full blog content here.</p>', metaTitle: 'SEO Title', metaDesc: 'SEO Description', status: 'Published' },
  { id: "b1", title: "Life at OSKASOG", category: "Blog", author: "Comms Team", cover: "", body: "Student experiences...", tags: ["campus"], date: "2025-07-20", slug: 'life-at-oskasog', excerpt: 'Brief description...', content: '<p>Exploring student life...</p>', metaTitle: 'SEO Title', metaDesc: 'SEO Description', status: 'Draft' },
];
export const seedAdmissions: AdmissionData = { guidelines: "General guidelines and timelines.", requirements: "Baseline requirements for all applicants.", programmeRequirements: [ { id: "ar1", programmeTypeId: "pt5", description: "For Masters applicants.", requirements: "Second-class upper or equivalent; 2 references." } ], seoTitle: "Admissions", seoDesc: "How to apply to OSKASOG." };
export const seedSupport: SupportData = { intro: "We'd love to hear from you.", recipientEmail: "info@oskasog.org", submissions: [ { id: "s1", name: "Prospective Student", email: "student@example.com", subject: "Enquiry", message: "When is the next intake?", date: "2025-08-10" } ]};
export const seedSettings: SettingsData = { branding: { siteName: "OSKASOG", logo: "", favicon: "" }, primaryCta: { label: "Apply Now", url: "https://portal.oskasog.org" }, contact: { phone: "+234-700-000-0000", email: "info@oskasog.org", address: "Ogun State, Nigeria" }, social: { facebook: "", twitter: "", instagram: "" }, seoDefaults: { titlePattern: "%p | OSKASOG", description: "Official site of OSKASOG", shareImage: "" }, users: [ { id: "admin1", name: "Super Admin", role: "Super Admin", email: "admin@oskasog.org" } ]};
