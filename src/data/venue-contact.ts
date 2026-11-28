/** Shared help & feedback contact for all outlets. */
export const VENUE_HELP_CONTACT = {
  mobile: "9845738940",
} as const;

export function formatHelpContactLine(): string {
  return `For any help or feedback, please contact ${VENUE_HELP_CONTACT.mobile}.`;
}
