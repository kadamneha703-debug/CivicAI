type Props = {
  value: string;
  onChange: (value: string) => void;
};

export default function EstimatedTimeInput({
  value,
  onChange,
}: Props) {
  return (
    <div>
      <label className="mb-2 block font-semibold">
        Estimated Time
      </label>

      <input
        className="w-full rounded-lg border p-3"
        value={value}
        placeholder="Example : 2 Days"
        onChange={(e) =>
          onChange(e.target.value)
        }
      />
    </div>
  );
}