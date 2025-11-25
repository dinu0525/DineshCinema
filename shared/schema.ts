import { z } from "zod";

export const projectCategories = [
  "Ads",
  "Reels",
  "Motion Graphics",
  "Real Estate",
  "Talking-Head",
  "Spec Work",
] as const;

export type ProjectCategory = typeof projectCategories[number];

export const projectSchema = z.object({
  id: z.string(),
  slug: z.string(),
  title: z.string(),
  description: z.string(),
  category: z.enum(projectCategories),
  videoUrl: z.string().optional(),
  thumbnailUrl: z.string(),
  isSpecWork: z.boolean().default(false),
  tools: z.array(z.string()),
  featured: z.boolean().default(false),
});

export const caseStudySchema = z.object({
  id: z.string(),
  title: z.string(),
  slug: z.string(),
  client: z.string().optional(),
  thumbnailUrl: z.string(),
  videoUrl: z.string().optional(),
  category: z.enum(projectCategories),
  problem: z.string(),
  approach: z.string(),
  execution: z.string(),
  deliverables: z.string(),
  outcome: z.string(),
  tools: z.array(z.string()),
  isSpecWork: z.boolean().default(false),
});

export const serviceSchema = z.object({
  id: z.string(),
  title: z.string(),
  description: z.string(),
  icon: z.string(),
});

export const contactInquirySchema = z.object({
  id: z.string(),
  name: z.string().min(2),
  email: z.string().email(),
  projectType: z.string(),
  budgetRange: z.string(),
  description: z.string().min(10),
  deadline: z.string().optional(),
  footageLink: z.string().url().optional(),
  createdAt: z.string(),
});

export const newsletterSubscriberSchema = z.object({
  id: z.string(),
  email: z.string().email(),
  subscribedAt: z.string(),
});

export const insertProjectSchema = projectSchema.omit({ id: true });
export const insertCaseStudySchema = caseStudySchema.omit({ id: true });
export const insertServiceSchema = serviceSchema.omit({ id: true });
export const insertContactInquirySchema = contactInquirySchema.omit({ id: true, createdAt: true });
export const insertNewsletterSubscriberSchema = newsletterSubscriberSchema.omit({ id: true, subscribedAt: true });

export type Project = z.infer<typeof projectSchema>;
export type CaseStudy = z.infer<typeof caseStudySchema>;
export type Service = z.infer<typeof serviceSchema>;
export type ContactInquiry = z.infer<typeof contactInquirySchema>;
export type NewsletterSubscriber = z.infer<typeof newsletterSubscriberSchema>;
export type InsertProject = z.infer<typeof insertProjectSchema>;
export type InsertCaseStudy = z.infer<typeof insertCaseStudySchema>;
export type InsertService = z.infer<typeof insertServiceSchema>;
export type InsertContactInquiry = z.infer<typeof insertContactInquirySchema>;
export type InsertNewsletterSubscriber = z.infer<typeof insertNewsletterSubscriberSchema>;
