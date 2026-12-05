export type NoticeCategory = "KTU Circular" | "KTUSPOT" | "Scheme" | "Community";

export interface NoticeItem {
  id: string;
  title: string;
  summary: string;
  date: string;
  category: NoticeCategory;
  pinned?: boolean;
  href: string;
  linkLabel: string;
}

/**
 * KTU Notice Board entries.
 * Add new KTU circulars, exam updates, or KTUSPOT announcements at the top of this array.
 */
export const KTU_NOTICES: NoticeItem[] = [
  {
    id: "activity-points-2024",
    title: "2024 Scheme Activity Points Guide & Official Circular Live",
    summary:
      "Browse all 7 activity categories, group minimums (120 total, 40 min across 3 groups), and download the official KTU circular.",
    date: "Updated",
    category: "Scheme",
    pinned: true,
    href: "https://www.ktuspot.in/activity-points/2024",
    linkLabel: "Open 2024 Guide",
  },
  {
    id: "syllabus-inline-preview",
    title: "Official Syllabus Preview Added Next to Question Papers",
    summary:
      "Search any course code or subject name across the 2019 and 2024 schemes to read the syllabus inline or download the PDF.",
    date: "Live",
    category: "KTUSPOT",
    pinned: true,
    href: "https://www.ktuspot.in/",
    linkLabel: "Search Courses",
  },
  {
    id: "ktu-official-notifications",
    title: "Check Official KTU University Exam & Academic Notifications",
    summary:
      "Always cross-check exam schedules, academic calendars, and university circulars on the official APJ Abdul Kalam Technological University portal.",
    date: "Official Portal",
    category: "KTU Circular",
    href: "https://ktu.edu.in/",
    linkLabel: "Visit ktu.edu.in",
  },
  {
    id: "missing-paper-whatsapp",
    title: "Missing a Question Paper or Syllabus? Flag It in the Community",
    summary:
      "Report missing course codes or share suggestions directly with the KTUSPOT student community on WhatsApp.",
    date: "Community",
    category: "Community",
    href: "https://chat.whatsapp.com/EK6lrIIOfJDDUqjbbFtPDn",
    linkLabel: "Join WhatsApp",
  },
];
