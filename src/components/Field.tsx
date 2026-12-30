// A labelled text box with its error message.
export const inputClass =
  "block h-[50px] w-full rounded-[14px] border border-deep/10 bg-white/90 px-4 text-base font-normal shadow-[0_14px_34px_-22px_rgba(14,43,37,0.35)] placeholder:text-muted focus:border-green focus:ring-3 focus:ring-green/15 focus:outline-none aria-invalid:border-[#c0562b] lg:h-12 lg:text-sm";

type Props = {
  label: string;
  name: string;
  value: string;
  error?: string;
  onChange: (value: string) => void;
  type?: string;
  autoComplete?: string;
  placeholder?: string;
  textarea?: boolean;
  phone?: boolean;
  idPrefix: string;
};

export function Field({ label, name, value, error, onChange, type = "text", autoComplete, placeholder, textarea, phone, idPrefix }: Props) {
  const errorId = `${idPrefix}-${name}-error`;
  const shared = {
    name,
    value,
    autoComplete,
    placeholder,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? errorId : undefined,
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => onChange(e.target.value),
  };
  return (
    <div>
      <label className="block text-sm font-medium">
        {label}
        <span className="relative mt-2 block">
          {textarea ? (
            <textarea {...shared} className={`${inputClass} !h-32 resize-y py-3.5`} />
          ) : (
            <input {...shared} type={type} className={`${inputClass} ${phone ? "!pl-[74px]" : ""}`} />
          )}
          {phone && (
            <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-4 flex items-center gap-2 text-sm">
              <span className="size-[18px] rounded-full bg-linear-135 from-green to-lime" />+63
            </span>
          )}
        </span>
      </label>
      {error && <p id={errorId} className="mt-1.5 text-[12.5px] text-[#a8431c]">{error}</p>}
    </div>
  );
}
