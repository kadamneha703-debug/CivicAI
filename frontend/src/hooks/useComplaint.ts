import { useEffect, useState } from "react";

import { getComplaint } from "../services/complaints";

export default function useComplaint(
  complaintId: string
) {

  const [complaint, setComplaint] =
    useState<any>(null);

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {

    loadComplaint();

  }, []);

  async function loadComplaint() {

    const data =
      await getComplaint(complaintId);

    setComplaint(data);

    setLoading(false);

  }

  return {

    complaint,

    loading,

    refresh: loadComplaint,

  };

}