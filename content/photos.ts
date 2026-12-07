/**
 * Stock photography (version 2).
 *
 * All photos are from Unsplash under the Unsplash License (free commercial use, no attribution required;
 * credited anyway in the footer and docs/CREDITS.md). They show generic business scenes.
 * ⚠ They are NOT MataLaw staff or clients and must never be captioned or described as such (PRD §5.3, §17).
 * Replace with approved, self-hosted photos before production (see docs/HANDOVER.md).
 */
export interface Photo {
  /** images.unsplash.com photo id */
  id: string;
  /** Unsplash page for credit / license verification */
  page: string;
  photographer: string;
  alt: { he: string; en: string };
  /** CSS object-position focus */
  focus?: string;
}

export const photos = {
  teamCoffee: {
    id: 'photo-1758691737568-a1572060ce5a',
    page: 'https://unsplash.com/photos/diverse-group-of-people-in-a-modern-office-meeting-YyJNda7nsPo',
    photographer: 'Vitaly Gariev',
    alt: { he: 'קבוצת אנשים משוחחת סביב מחשב נייד במשרד משותף', en: 'A group of colleagues talking around a laptop in a shared office' },
  },
  openOffice: {
    id: 'photo-1758873268745-dd2cf0d677b5',
    page: 'https://unsplash.com/photos/team-collaborating-around-a-computer-in-an-office-UikYLDQj9_I',
    photographer: 'Vitaly Gariev',
    alt: { he: 'עמיתים לעבודה מביטים יחד במסך מחשב במשרד פתוח', en: 'Coworkers looking at a laptop screen together in an open-plan office' },
  },
  boardMeeting: {
    id: 'photo-1622675363311-3e1904dc1885',
    page: 'https://unsplash.com/photos/ZT5v0puBjZI',
    photographer: 'Mapbox',
    alt: { he: 'משתתפים עם מחשבים ניידים מקשיבים לדובר בישיבה', en: 'Participants with laptops listening to a speaker in a meeting' },
  },
  presentation: {
    id: 'photo-1542744173-8e7e53415bb0',
    page: 'https://unsplash.com/photos/gMsnXqILjp4',
    photographer: 'Campaign Creators',
    alt: { he: 'מציג עומד מול אנשים היושבים סביב שולחן עם מחשבים ניידים', en: 'A presenter standing in front of people seated at a table with laptops' },
  },
  tableWork: {
    id: 'photo-1573164574572-cb89e39749b4',
    page: 'https://unsplash.com/photos/faEfWCdOKIg',
    photographer: 'Christina @ wocintechchat.com',
    alt: { he: 'קבוצה עובדת על מחשבים ניידים סביב שולחן עץ', en: 'A group working on laptops around a wooden table' },
  },
  laptopWoman: {
    id: 'photo-1544717305-f9c88f2897bc',
    page: 'https://unsplash.com/photos/woman-using-laptop-and-looking-side-OLzlXZm_mOw',
    photographer: 'Icons8 Team',
    alt: { he: 'אישה עובדת על מחשב נייד במשרד', en: 'A woman working on a laptop in an office' },
  },
  workshop: {
    id: 'photo-1517048676732-d65bc937f952',
    page: 'https://unsplash.com/photos/KdeqA3aTnBY',
    photographer: 'Dylan Gillis',
    alt: { he: 'אנשים יושבים סביב שולחן באור יום ומחזיקים עטים', en: 'People seated at a table in daylight, holding pens' },
  },
} satisfies Record<string, Photo>;

export type PhotoKey = keyof typeof photos;

export const unsplashUrl = (id: string, w: number) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=70`;

/** Unique photographer names, for the footer credit line. */
export const photoCredits: string[] = [...new Set(Object.values(photos).map((p) => p.photographer))];
