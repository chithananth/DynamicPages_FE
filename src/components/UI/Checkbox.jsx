export default function Checkbox({ checked, onChange }) {
  return (
    <input
      className="w-5 h-5"
      type="checkbox"
      checked={checked}
      onChange={onChange}
    />
  );
}
