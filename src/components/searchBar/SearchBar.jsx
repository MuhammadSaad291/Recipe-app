export default function SearchBar({
  value,
  onChange,
}) {
  return (
    <input
      type="text"
      value={value}
      onChange={onChange}
      placeholder="Search recipes..."
      className="
        border
        rounded-lg
        p-3
        w-full
        focus:outline-none
      "
    />
  );
}