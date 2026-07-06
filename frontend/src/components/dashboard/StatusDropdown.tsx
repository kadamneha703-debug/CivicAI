type Props = {
  value: string;
  onChange: (value: string) => void;
};

export default function StatusDropdown({
  value,
  onChange,
}: Props) {
  return (
    <select
      value={value}
      onChange={(e) =>
        onChange(e.target.value)
      }
      className="rounded-lg border p-3"
    >
      <option value="SUBMITTED">
        Submitted
      </option>

      <option value="AI_PROCESSING">
        AI Processing
      </option>

      <option value="DEPARTMENT_ASSIGNED">
        Department Assigned
      </option>

      <option value="ENGINEER_ASSIGNED">
        Engineer Assigned
      </option>

      <option value="WORK_STARTED">
        Work Started
      </option>

      <option value="RESOLVED">
        Resolved
      </option>
    </select>
  );
}