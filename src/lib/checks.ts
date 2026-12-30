// The checks on form fields, shared by the contact form and the proposal pop-up.
// Each one returns the message to show, or "" when the value is fine.
export const checkName = (value: string) => (value.trim().length < 2 ? "Please tell us your name." : "");

export const checkEmail = (value: string) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()) ? "" : "Please enter a valid email address.";

export function checkPhone(value: string, required: boolean) {
  if (!value.trim()) return required ? "Please enter your mobile number." : "";
  const digits = value.replace(/\D/g, "");
  if (/[^\d\s()+-]/.test(value)) return "Please use numbers only.";
  return digits.length < 7 || digits.length > 13 ? "That number looks too short or too long." : "";
}

export const checkMessage = (value: string) =>
  value.trim().length < 10 ? "A few more words would help us help you." : "";
