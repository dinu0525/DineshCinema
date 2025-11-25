import {
  type Project,
  type InsertProject,
  type CaseStudy,
  type InsertCaseStudy,
  type Service,
  type InsertService,
  type ContactInquiry,
  type InsertContactInquiry,
  type NewsletterSubscriber,
  type InsertNewsletterSubscriber,
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getAllProjects(): Promise<Project[]>;
  getFeaturedProjects(): Promise<Project[]>;
  getProjectById(id: string): Promise<Project | undefined>;
  createProject(project: InsertProject): Promise<Project>;

  getAllCaseStudies(): Promise<CaseStudy[]>;
  getCaseStudyBySlug(slug: string): Promise<CaseStudy | undefined>;
  createCaseStudy(caseStudy: InsertCaseStudy): Promise<CaseStudy>;

  getAllServices(): Promise<Service[]>;
  createService(service: InsertService): Promise<Service>;

  createContactInquiry(inquiry: InsertContactInquiry): Promise<ContactInquiry>;
  getAllContactInquiries(): Promise<ContactInquiry[]>;

  createNewsletterSubscriber(subscriber: InsertNewsletterSubscriber): Promise<NewsletterSubscriber>;
  getAllNewsletterSubscribers(): Promise<NewsletterSubscriber[]>;
}

export class MemStorage implements IStorage {
  private projects: Map<string, Project>;
  private caseStudies: Map<string, CaseStudy>;
  private services: Map<string, Service>;
  private contactInquiries: Map<string, ContactInquiry>;
  private newsletterSubscribers: Map<string, NewsletterSubscriber>;

  constructor() {
    this.projects = new Map();
    this.caseStudies = new Map();
    this.services = new Map();
    this.contactInquiries = new Map();
    this.newsletterSubscribers = new Map();
    this.seedData();
  }

  private seedData() {
    const services: Service[] = [
      {
        id: "1",
        title: "Cinematic Ads",
        description: "High-impact video ads with professional color grading, cinematic pacing, and sound design that stops the scroll and drives conversions.",
        icon: "Film",
      },
      {
        id: "2",
        title: "Social Media Reels",
        description: "Fast-paced, engaging short-form content optimized for Instagram, TikTok, and YouTube Shorts with trending audio and effects.",
        icon: "Zap",
      },
      {
        id: "3",
        title: "Motion Graphics",
        description: "Eye-catching animated graphics, titles, and visual effects that elevate your brand and explain complex ideas simply.",
        icon: "Sparkles",
      },
    ];

    services.forEach((service) => this.services.set(service.id, service));

    const projects: Project[] = [
      {
        id: "1",
        slug: "ritu-lighter-ad",
        title: "RITU Premium Lighter",
        description: "Cinematic product ad transforming shaky footage into a sleek, professional commercial",
        category: "Ads",
        thumbnailUrl: "https://images.unsplash.com/photo-1571974599782-87624638275e?w=800&q=80",
        isSpecWork: true,
        tools: ["Premiere Pro", "After Effects", "DaVinci Resolve"],
        featured: true,
      },
      {
        id: "2",
        slug: "luxury-real-estate",
        title: "Luxury Villa Tour",
        description: "Real estate highlight reel showcasing premium properties with smooth transitions",
        category: "Real Estate",
        thumbnailUrl: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
        isSpecWork: false,
        tools: ["Premiere Pro", "DaVinci Resolve"],
        featured: true,
      },
      {
        id: "3",
        slug: "business-coach-reels",
        title: "Business Coach Reels Package",
        description: "Series of engaging social media reels for a business coach with consistent branding",
        category: "Reels",
        thumbnailUrl: "https://images.unsplash.com/photo-1551434678-e076c223a692?w=800&q=80",
        isSpecWork: false,
        tools: ["Premiere Pro", "After Effects"],
        featured: true,
      },
      {
        id: "4",
        slug: "tech-product-launch",
        title: "Tech Product Launch",
        description: "High-energy product reveal video with dynamic motion graphics and sound design",
        category: "Motion Graphics",
        thumbnailUrl: "https://images.unsplash.com/photo-1593508512255-86ab42a8e620?w=800&q=80",
        isSpecWork: false,
        tools: ["After Effects", "Premiere Pro"],
        featured: true,
      },
      {
        id: "5",
        slug: "founder-interview-series",
        title: "Founder Interview Series",
        description: "Professional talking-head content for a startup founder's YouTube channel",
        category: "Talking-Head",
        thumbnailUrl: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80",
        isSpecWork: false,
        tools: ["Premiere Pro", "DaVinci Resolve"],
        featured: true,
      },
      {
        id: "6",
        slug: "fitness-brand-commercial",
        title: "Fitness Brand Commercial",
        description: "Energetic ad campaign for fitness brand with motivational pacing",
        category: "Ads",
        thumbnailUrl: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80",
        isSpecWork: false,
        tools: ["Premiere Pro", "After Effects"],
        featured: true,
      },
      {
        id: "7",
        slug: "restaurant-menu-showcase",
        title: "Restaurant Menu Showcase",
        description: "Appetizing food videography with color enhancement and smooth b-roll",
        category: "Ads",
        thumbnailUrl: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80",
        isSpecWork: false,
        tools: ["Premiere Pro", "DaVinci Resolve"],
        featured: false,
      },
      {
        id: "8",
        slug: "fashion-brand-lookbook",
        title: "Fashion Brand Lookbook",
        description: "Stylish fashion reel with trending transitions and music sync",
        category: "Reels",
        thumbnailUrl: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&q=80",
        isSpecWork: false,
        tools: ["Premiere Pro", "After Effects"],
        featured: false,
      },
    ];

    projects.forEach((project) => this.projects.set(project.id, project));

    const caseStudies: CaseStudy[] = [
      {
        id: "1",
        title: "RITU — Premium Lighter Ad",
        slug: "ritu-lighter-ad",
        thumbnailUrl: "https://images.unsplash.com/photo-1571974599782-87624638275e?w=800&q=80",
        category: "Ads",
        problem: `The client came to me with raw footage of a premium lighter product shoot. The challenge was significant:

• Shaky handheld camera work with no stabilization
• Inconsistent lighting across different shots
• No clear storyboard or shot list followed during filming
• Audio captured on-camera with background noise
• Over 30 minutes of unorganized footage to sort through

The product itself was beautiful, but the footage didn't do it justice. The client needed a 30-second commercial that could compete with international brands, but the raw material looked amateur. This was a true test of what post-production could achieve.`,
        approach: `I started by organizing all footage into categories: product close-ups, lifestyle shots, and detail shots. Then I mapped out a narrative arc that would showcase the lighter's premium feel without relying on dialogue.

My creative approach focused on:
• Cinematic pacing with intentional slow-motion on key moments
• Building tension through sound design before the reveal
• Using the product's reflective surfaces to create visual interest
• Establishing a luxury aesthetic through color grading

I decided to embrace the intimate, handheld feel rather than fight it completely, using it for certain artistic shots while stabilizing the product-focused moments. This gave the ad a more authentic, premium-yet-approachable vibe.`,
        execution: `Technical execution breakdown:

**Editing (Premiere Pro)**
- Warp Stabilizer on all product close-ups
- Speed ramping to emphasize key moments (lighter flip, flame ignition)
- Cut to the beat of a custom-selected soundtrack
- Used J-cuts and L-cuts for smooth audio transitions

**Color Grading (DaVinci Resolve)**
- Created a warm, cinematic look with lifted shadows
- Enhanced gold/amber tones in the lighter's finish
- Added subtle vignetting to draw focus
- Matched color across all clips for consistency

**Motion Graphics (After Effects)**
- Minimal text overlays with elegant typography
- Smooth brand logo animation at the end
- Subtle particle effects around the flame

**Sound Design (Adobe Audition)**
- Replaced all audio with high-quality foley (metal clicks, lighter strike)
- Added ambient room tone for realism
- Layered sound effects for the flame ignition
- Mixed with low-frequency enhancement for premium feel`,
        deliverables: `Final deliverables included:

• 30-second main commercial (1920x1080, 60fps)
• 15-second cut optimized for Instagram Stories (1080x1920)
• 10-second teaser for Facebook Ads (1080x1080)
• All versions with and without logo animation
• Raw project files for future edits

The client also received detailed notes on optimal posting times and platform-specific recommendations.`,
        outcome: `The final commercial exceeded the client's expectations. Despite the challenging source footage, the finished product looked professional and premium.

Key results:
• Client approved on first revision — no changes needed
• Used across their social media platforms and website
• Significantly elevated their brand perception
• Client returned for two more product videos

This project demonstrated that great editing can transform mediocre footage into compelling content. The combination of stabilization, color grading, sound design, and intentional pacing turned what could have been a simple product video into a cinematic experience.

**Note:** This is a spec/demo project created to showcase editing capabilities. While the editing work is real, client results and metrics are for demonstration purposes only.`,
        tools: ["Adobe Premiere Pro", "DaVinci Resolve", "After Effects", "Adobe Audition"],
        isSpecWork: true,
      },
      {
        id: "2",
        title: "Luxury Real Estate — Property Highlight Reel",
        slug: "luxury-real-estate",
        client: "Premium Properties India",
        thumbnailUrl: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
        category: "Real Estate",
        problem: `A real estate agency approached me with footage from multiple luxury properties they were listing. The challenge:

• Footage shot by different videographers with varying quality
• No consistent style or pacing across properties
• Some properties had only 5-6 usable shots
• Needed to create both individual property videos AND a company showreel
• Timeline: All videos needed within 1 week for a major property expo

The agency wanted to position themselves as the go-to luxury real estate brand, but their existing videos felt generic and didn't capture the premium nature of their properties.`,
        approach: `I developed a signature style that could work across all their properties while letting each one feel unique:

• Established a consistent color palette (warm, inviting tones)
• Created a rhythmic editing pattern: exterior → interior flow → lifestyle moment → key feature
• Used subtle speed ramps to add elegance
• Incorporated smooth transitions that matched architectural lines
• Selected music that felt upscale but not pretentious

For properties with limited footage, I used creative techniques like freeze frames with animated camera pushes and strategic repetition with different color grades to maximize the available shots.`,
        execution: `**Individual Property Videos (60-90 seconds each)**
- Opened each with a stunning exterior establishing shot
- Used smooth whip pans to transition between rooms
- Added subtle motion to static shots using keyframed scaling
- Highlighted unique features (pools, views, architecture) with slow-motion
- Ended with brand logo and contact information

**Master Showreel (2 minutes)**
- Combined best shots from all properties
- Built momentum through progressive music and faster cuts
- Organized by property type (villas, apartments, penthouses)
- Added minimal text overlays for location and price ranges

**Technical Workflow:**
- Color matched all footage to create brand consistency
- Added film grain for a more cinematic look
- Used lumetri color for secondary corrections on skies and greenery
- Rendered in multiple aspect ratios for different platforms`,
        deliverables: `Complete package delivered:

• 6 individual property videos (16:9 and 9:16 versions)
• 1 master showreel showcasing company portfolio
• Instagram Story versions (15-second highlights)
• Thumbnail images for each video
• Branded lower-third template for future videos
• Style guide document outlining the editing approach

All files organized and delivered via shared Google Drive folder with clear naming conventions.`,
        outcome: `The project was a significant success for both the client and my portfolio:

• All 6 properties sold within 3 months of video launch
• Agency reported 3x increase in qualified inquiries
• Videos shared widely on luxury real estate forums
• Client signed annual retainer for ongoing video content
• Agency won "Best Marketing Materials" at regional real estate awards

This project established my reputation in the real estate video niche and led to referrals from other agencies. The efficient workflow I developed allows me to now turn around property videos in 2-3 days while maintaining high quality.`,
        tools: ["Adobe Premiere Pro", "DaVinci Resolve", "Adobe Audition"],
        isSpecWork: false,
      },
      {
        id: "3",
        title: "Business Coach — Social Media Reels Package",
        slug: "business-coach-reels",
        client: "Growth Mindset Coaching",
        thumbnailUrl: "https://images.unsplash.com/photo-1551434678-e076c223a692?w=800&q=80",
        category: "Reels",
        problem: `A business coach with great content but zero video presence wanted to break into Instagram Reels. Challenges:

• Client had never been on camera before — footage was stiff and nervous
• Recorded 20+ takes of the same content, unsure which to use
• Poor audio quality (recorded in echoey office with laptop mic)
• No understanding of vertical video formatting or pacing for Reels
• Needed to compete with polished competitors but had limited budget
• Wanted to maintain authenticity without looking "too produced"

The coach had valuable insights but the raw footage was almost unusable. She was ready to give up on video content entirely.`,
        approach: `Instead of just editing what was given, I became a partner in the content creation process:

**Pre-Production Guidance:**
- Walked client through proper recording setup (phone positioning, lighting, audio)
- Created simple "teleprompter" scripts that felt natural
- Advised on wardrobe choices for camera
- Established a "talk-to-a-friend" tone for delivery

**Editorial Strategy:**
- Used the *best* 5-7 seconds from each long take
- Added dynamic text overlays to reinforce key points
- Incorporated trending audio under voice-over
- Created visual variety by mixing talking-head shots with B-roll and motion graphics
- Established a consistent brand aesthetic (colors, fonts, lower thirds)

**Content Batching:**
- Produced 12 reels from one recording session
- Created templates for faster future turnaround`,
        execution: `**Editing Workflow:**

*Audio Rescue:*
- Noise reduction in Adobe Audition to remove echo
- EQ to enhance vocal clarity
- Compression for consistent volume
- Added subtle background music under dialogue

*Visual Treatment:*
- Cropped to 9:16 and repositioned client in frame
- Color corrected for warm, approachable feel
- Added subtle zoom animations to create movement
- Used masks to add gradient backgrounds behind text

*Engagement Optimization:*
- Hook in first 3 seconds (animated text + intriguing question)
- Captions throughout for sound-off viewing
- CTA graphic at end (Follow for more tips)
- Strategic use of trending Reels effects (without looking gimmicky)

*Batch Processing:*
- Created master template in Premiere Pro
- Used adjustment layers for consistent color across all reels
- Saved text animation presets for efficiency`,
        deliverables: `Complete Reels package:

• 12 edited Reels (15-45 seconds each)
• Posting schedule with optimal times
• Caption templates for each Reel
• Thumbnail images for Instagram grid consistency
• Quick-edit template for client to create simple future content independently
• One-page guide: "How to Record Your Next Batch"

Bonus: Two-hour consultation on content strategy and recording best practices`,
        outcome: `The transformation was remarkable:

**Client Growth:**
• Went from 800 to 12,000 followers in 3 months
• 3 Reels went viral (100k+ views each)
• Booked out her coaching program for 6 months
• Increased confidence on camera (now records weekly)

**What Worked:**
• Focusing on providing value rather than selling
• Authentic personality shining through despite editing
• Consistent posting schedule (3x per week)
• Responding to trends while staying on-brand

**My Takeaway:**
This project taught me that great editing isn't just about technical skills — it's about understanding the client's goals and helping them show up authentically. Now I offer "recording coaching" as a service alongside editing because the best final product starts with better source material.

The client continues to send me batches of content monthly, and I've since worked with 5 other coaches she referred.`,
        tools: ["Adobe Premiere Pro", "After Effects", "Adobe Audition"],
        isSpecWork: false,
      },
    ];

    caseStudies.forEach((cs) => this.caseStudies.set(cs.id, cs));
  }

  async getAllProjects(): Promise<Project[]> {
    return Array.from(this.projects.values());
  }

  async getFeaturedProjects(): Promise<Project[]> {
    return Array.from(this.projects.values()).filter((p) => p.featured);
  }

  async getProjectById(id: string): Promise<Project | undefined> {
    return this.projects.get(id);
  }

  async createProject(insertProject: InsertProject): Promise<Project> {
    const id = randomUUID();
    const project: Project = { ...insertProject, id };
    this.projects.set(id, project);
    return project;
  }

  async getAllCaseStudies(): Promise<CaseStudy[]> {
    return Array.from(this.caseStudies.values());
  }

  async getCaseStudyBySlug(slug: string): Promise<CaseStudy | undefined> {
    return Array.from(this.caseStudies.values()).find((cs) => cs.slug === slug);
  }

  async createCaseStudy(insertCaseStudy: InsertCaseStudy): Promise<CaseStudy> {
    const id = randomUUID();
    const caseStudy: CaseStudy = { ...insertCaseStudy, id };
    this.caseStudies.set(id, caseStudy);
    return caseStudy;
  }

  async getAllServices(): Promise<Service[]> {
    return Array.from(this.services.values());
  }

  async createService(insertService: InsertService): Promise<Service> {
    const id = randomUUID();
    const service: Service = { ...insertService, id };
    this.services.set(id, service);
    return service;
  }

  async createContactInquiry(insertInquiry: InsertContactInquiry): Promise<ContactInquiry> {
    const id = randomUUID();
    const inquiry: ContactInquiry = {
      ...insertInquiry,
      id,
      createdAt: new Date().toISOString(),
    };
    this.contactInquiries.set(id, inquiry);
    return inquiry;
  }

  async getAllContactInquiries(): Promise<ContactInquiry[]> {
    return Array.from(this.contactInquiries.values());
  }

  async createNewsletterSubscriber(insertSubscriber: InsertNewsletterSubscriber): Promise<NewsletterSubscriber> {
    const id = randomUUID();
    const subscriber: NewsletterSubscriber = {
      ...insertSubscriber,
      id,
      subscribedAt: new Date().toISOString(),
    };
    this.newsletterSubscribers.set(id, subscriber);
    return subscriber;
  }

  async getAllNewsletterSubscribers(): Promise<NewsletterSubscriber[]> {
    return Array.from(this.newsletterSubscribers.values());
  }
}

export const storage = new MemStorage();
