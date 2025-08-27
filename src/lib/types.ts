export interface ProgrammeType { id: string; name: string; overview: string; discoverTitle: string; discoverDesc: string; brochure: string; }
export interface Programme { id: string; typeId: string; name: string; overview: string; seoTitle: string; seoDesc: string; }
export interface Person { id: string; name: string; role: string; group: string; photo: string; shortBio: string; fullProfile: string; links: { linkedin: string; website: string; }; order: number; }
export interface AlbumImage { id: string; file: string; caption: string; }
export interface Album { id: string; title: string; intro: string; images: AlbumImage[]; }
export interface Article { id: string; title: string; category: string; author: string; cover: string; body: string; tags: string[]; date: string; slug: string; excerpt: string; content: string; metaTitle: string; metaDesc: string; status: 'Draft' | 'Published'; }
export interface AdmissionRequirement { id: string; programmeTypeId: string; description: string; requirements: string; }
export interface AdmissionData { guidelines: string; requirements: string; programmeRequirements: AdmissionRequirement[]; seoTitle: string; seoDesc: string; }
export interface Submission { id: string; name: string; email: string; subject: string; message: string; date: string; }
export interface SupportData { intro: string; recipientEmail: string; submissions: Submission[]; }
export interface SettingsData { branding: { siteName: string; logo: string; favicon: string; }; primaryCta: { label: string; url: string; }; contact: { phone: string; email: string; address: string; }; social: { facebook: string; twitter: string; instagram: string; }; seoDefaults: { titlePattern: string; description: string; shareImage: string; }; users: { id: string; name: string; role: string; email: string; }[]; }
