import { useState } from "react";

type Props = {
  onSearch: (id: string) => void;
};

export default function TrackSearch({
  onSearch,
}: Props) {

  const [id, setId] = useState("");

  return (

    <div className="rounded-2xl bg-white p-6 shadow">

      <label className="mb-2 block font-semibold">
        Complaint ID
      </label>

      <input
        value={id}
        onChange={(e) => setId(e.target.value)}
        placeholder="Enter Complaint ID"
        className="w-full rounded-lg border p-3"
      />

      <button
        onClick={() => onSearch(id)}
        className="mt-4 rounded-lg bg-blue-600 px-6 py-3 text-white"
      >
        Track Complaint
      </button>

    </div>

  );

}