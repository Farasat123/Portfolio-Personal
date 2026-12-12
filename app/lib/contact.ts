/** Shared contact-form validation, used by both the form and the API route. */

export type ContactPayload = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

export type ContactErrors = Partial<Record<keyof ContactPayload, string>>;

export const contactLimits = {
  name: { min: 2, max: 100 },
  subject: { min: 3, max: 150 },
  message: { min: 10, max: 5000 },
} as const;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContact(input: ContactPayload): ContactErrors {
  const errors: ContactErrors = {};
  const name = input.name.trim();
  const email = input.email.trim();
  const subject = input.subject.trim();
  const message = input.message.trim();

  if (name.length < contactLimits.name.min) errors.name = "Please enter your name.";
  else if (name.length > contactLimits.name.max) errors.name = `Name must be under ${contactLimits.name.max} characters.`;

  if (!email) errors.email = "Please enter your email address.";
  else if (!EMAIL_PATTERN.test(email) || email.length > 254) errors.email = "Please enter a valid email address.";

  if (subject.length < contactLimits.subject.min) errors.subject = "Please add a short subject.";
  else if (subject.length > contactLimits.subject.max) errors.subject = `Subject must be under ${contactLimits.subject.max} characters.`;

  if (message.length < contactLimits.message.min) errors.message = `Message must be at least ${contactLimits.message.min} characters.`;
  else if (message.length > contactLimits.message.max) errors.message = `Message must be under ${contactLimits.message.max} characters.`;

  return errors;
}
