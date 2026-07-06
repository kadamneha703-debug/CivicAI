type Props = {
  value: string;
  onChange: (value: string) => void;
};

export default function EngineerInput({
  value,
  onChange,
}: Props) {
  return (
    <div>
      <label className="mb-2 block font-semibold">
        Assigned Engineer
      </label>

      <input
        className="w-full rounded-lg border p-3"
        value={value}
        placeholder="Engineer Name"
        onChange={(e) =>
          onChange(e.target.value)
        }
      />
    </div>
  );
}