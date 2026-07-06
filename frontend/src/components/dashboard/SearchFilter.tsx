import { useState } from "react";

type Props = {
  onSearch: (
    status: string,
    department: string,
    priority: string
  ) => void;
};

export default function SearchFilter({
  onSearch,
}: Props) {

  const [status, setStatus] = useState("");

  const [department, setDepartment] =
    useState("");

  const [priority, setPriority] =
    useState("");

  return (

    <div className="mb-8 rounded-xl bg-white p-6 shadow">

      <h2 className="mb-5 text-xl font-bold">

        Search Complaints

      </h2>

      <div className="grid grid-cols-4 gap-4">

        <select
          className="rounded border p-3"
          value={status}
          onChange={(e) =>
            setStatus(e.target.value)
          }
        >

          <option value="">
            All Status
          </option>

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

        <select
          className="rounded border p-3"
          value={department}
          onChange={(e) =>
            setDepartment(e.target.value)
          }
        >

          <option value="">
            All Departments
          </option>

          <option value="Road Department">
            Road Department
          </option>

          <option value="Sanitation">
            Sanitation
          </option>

          <option value="Water Department">
            Water Department
          </option>

        </select>

        <select
          className="rounded border p-3"
          value={priority}
          onChange={(e) =>
            setPriority(e.target.value)
          }
        >

          <option value="">
            All Priority
          </option>

          <option value="Low">
            Low
          </option>

          <option value="Medium">
            Medium
          </option>

          <option value="High">
            High
          </option>

        </select>

        <button

          onClick={() =>
            onSearch(
              status,
              department,
              priority
            )
          }

          className="rounded bg-blue-600 text-white"

        >

          Search

        </button>

      </div>

    </div>

  );

}