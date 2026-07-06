import { useState } from "react";

import EngineerInput from "./EngineerInput";
import EstimatedTimeInput from "./EstimatedTimeInput";
import StatusSelect from "./StatusSelect";
import SaveButton from "./SaveButton";

import { updateComplaint } from "../../services/dashboard";

type Props = {
  complaintId: string;

  currentStatus: string;

  currentEngineer?: string;

  currentEstimatedTime?: string;

  onUpdated?: () => void;
};

export default function OfficerForm({

  complaintId,

  currentStatus,

  currentEngineer,

  currentEstimatedTime,

  onUpdated,

}: Props) {

  const [status, setStatus] =
    useState(currentStatus);

  const [assignedEngineer, setAssignedEngineer] =
    useState(currentEngineer ?? "");

  const [estimatedTime, setEstimatedTime] =
    useState(currentEstimatedTime ?? "");

  const [loading, setLoading] =
    useState(false);

  async function saveChanges() {

    try {

      setLoading(true);

      await updateComplaint(

        complaintId,

        {

          status,

          assignedEngineer,

          estimatedTime,

        }

      );

      alert("Complaint Updated Successfully.");

      onUpdated?.();

    }

    catch (error) {

      console.error(error);

      alert("Unable to update complaint.");

    }

    finally {

      setLoading(false);

    }

  }

  return (

    <div className="mt-10 rounded-2xl border bg-slate-50 p-8">

      <h2 className="mb-6 text-2xl font-bold">

        Officer Actions

      </h2>

      <div className="space-y-5">

        <EngineerInput

          value={assignedEngineer}

          onChange={setAssignedEngineer}

        />

        <EstimatedTimeInput

          value={estimatedTime}

          onChange={setEstimatedTime}

        />

        <StatusSelect

          value={status}

          onChange={setStatus}

        />

        <SaveButton

          loading={loading}

          onClick={saveChanges}

        />

      </div>

    </div>

  );

}