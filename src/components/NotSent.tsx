import { contact } from "@/data/site";

// Shown instead of a success message while online sending isn't connected.
export function NotSent({ what }: { what: "message" | "request" }) {
  return (
    <span className="block rounded-2xl border border-[#c0562b]/30 bg-[#fbeee8] p-4 text-sm text-body">
      Your {what} has <strong>not</strong> been sent, because online sending isn&apos;t ready yet. What you entered is still here. Please email{" "}
      <a href={`mailto:${contact.email}`} className="font-medium wrap-break-word text-green underline">{contact.email}</a> or call{" "}
      <a href={contact.phoneHref} className="font-medium whitespace-nowrap text-green underline">{contact.phone}</a>.
    </span>
  );
}
