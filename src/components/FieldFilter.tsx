type Props = {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
};

export default function FieldFilter({
  label,
  value,
  onChange,
  placeholder,
}: Props) {
  return (
    <label className="grid gap-1 text-sm">
      <span className="text-gray-600">{label}</span>
      <input
        value={value}
        onChange={e=>onChange(e.target.value)}
        placeholder={placeholder}
        aria-label={label}
        className="rounded-xl border border-gray-300 px-3 py-2 bg-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-900/10"
      />
    </label>
  );
}

export { FieldFilter }
