/** Shared enquiry / help contact for all outlets. */
export const VENUE_HELP_CONTACT = {
  mobile: "988887345 / 8341136137",
} as const;

export function formatHelpContactLine(): string {
  return `For any help or feedback, please contact ${VENUE_HELP_CONTACT.mobile}.`;
}
