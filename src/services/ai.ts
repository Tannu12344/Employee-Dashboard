import type { Announcement } from "@/types";

export interface AnnouncementSummary {
  summary: string;
  actionItems: string[];
  importantDates: string[];
  readingTime: string;
}

export async function summarizeAnnouncement(
  announcement: Announcement
): Promise<AnnouncementSummary> {
  const apiKey = import.meta.env.VITE_OPENAI_API_KEY;

  // ---------- MOCK FALLBACK ----------
  if (!apiKey) {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          summary:
            announcement.body.length > 150
              ? announcement.body.slice(0, 150) + "..."
              : announcement.body,

          actionItems: [
            "Read the complete announcement.",
            "Share with your team if applicable.",
            "Complete any required actions."
          ],

          importantDates: extractDates(announcement.body),

          readingTime: `${Math.max(
            1,
            Math.ceil(announcement.body.split(" ").length / 200)
          )} min read`,
        });
      }, 1200);
    });
  }

  // ---------- OPENAI ----------
  try {
    const response = await fetch(
      "https://api.openai.com/v1/chat/completions",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "gpt-4.1-mini",
          messages: [
            {
              role: "system",
              content:
                "You summarize company announcements. Return JSON only.",
            },
            {
              role: "user",
              content: `
Summarize this announcement.

Return JSON:

{
 "summary":"",
 "actionItems":[],
 "importantDates":[],
 "readingTime":""
}

Title:
${announcement.title}

Body:
${announcement.body}
`,
            },
          ],
          temperature: 0.3,
        }),
      }
    );

    const data = await response.json();

    return JSON.parse(
      data.choices[0].message.content
    ) as AnnouncementSummary;
  } catch {
    return {
      summary: announcement.body,

      actionItems: ["Read the announcement."],

      importantDates: extractDates(announcement.body),

      readingTime: `${Math.max(
        1,
        Math.ceil(announcement.body.split(" ").length / 200)
      )} min read`,
    };
  }
}

function extractDates(text: string): string[] {
  const matches =
    text.match(
      /\b(January|February|March|April|May|June|July|August|September|October|November|December)\s+\d{1,2}\b/gi
    ) ?? [];

  return matches.length ? matches : ["No specific date mentioned"];
}