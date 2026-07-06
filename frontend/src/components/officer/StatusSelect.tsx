type Props = {
  value: string;
  onChange: (value: string) => void;
};

export default function StatusSelect({
  value,
  onChange,
}: Props) {
  return (
    <div>
      <label className="mb-2 block font-semibold">
        Status
      </label>

      <select
        className="w-full rounded-lg border p-3"
        value={value}
        onChange={(e) =>
          onChange(e.target.value)
        }
      >
        <option value="SUBMITTED">
          Submitted
        </option>

        <option value="DEPARTMENT_ASSIGNED">
          Department Assigned
        </option>

        <option value="WORK_STARTED">
          Work Started
        </option>

        <option value="RESOLVED">
          Resolved
        </option>
      </select>
    </div>
  );
}