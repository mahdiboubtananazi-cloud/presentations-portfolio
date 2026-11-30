/**
 * Places where a visitor can send a request.
 *
 * The list is intentionally empty: no real channel has been confirmed yet, and
 * guessing a phone number, an email address or an account would be inventing a
 * contact point that does not exist. The UI renders a button only for entries
 * that are present, so adding a real channel here is the whole change.
 */
export interface ContactChannel {
  /** Short, human-readable name of the channel. */
  label: string;
  /** Full destination: an https:// profile, a mailto: address, and so on. */
  url: string;
}

export const contactChannels: ContactChannel[] = [];
