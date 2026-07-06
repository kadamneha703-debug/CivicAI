import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import api from "../../services/api";
import Container from "../../components/ui/Container";

export default function ComplaintResult() {

  const { complaintId } = useParams();

  const [data, setData] = useState<any>(null);

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {

    fetchComplaint();

    const interval = setInterval(

        fetchComplaint,

        5000

    );

    return () => clearInterval(interval);

}, []);

  const fetchComplaint =
    async () => {

      try {

        const response =
          await api.get(
            `/complaints/${complaintId}`
          );

        setData(response.data.data);

      }

      catch (error) {

        console.log(error);

      }

      finally {

        setLoading(false);

      }

    };

  if (loading) {

    return (

      <div className="p-20">

        Loading...

      </div>

    );

  }

  return (

    <section className="min-h-screen bg-slate-100 py-16">

      <Container>

        <div
          className="
          mx-auto
          max-w-3xl
          rounded-3xl
          bg-white
          p-10
          shadow-lg
          "
        >

          <h1
            className="
            mb-10
            text-center
            text-4xl
            font-bold
            "
          >
            Complaint Result
          </h1>

          <Card
            title="Complaint ID"
            value={data.complaintId}
          />

          <Card
            title="Issue"
            value={data.issue}
          />

          <Card
            title="Department"
            value={data.department}
          />

          <Card
            title="Priority"
            value={data.priority}
          />

          <Card
            title="Status"
            value={data.status}
          />

          <Card
            title="Confidence"
            value={`${data.confidence}%`}
          />

          <Card
            title="Summary"
            value={data.summary}
          />

        </div>

      </Container>

    </section>

  );

}

function Card({
  title,
  value,
}: {
  title: string;
  value: string;
}) {

  return (

    <div
      className="
      mb-4
      flex
      justify-between
      rounded-xl
      bg-slate-100
      p-5
      "
    >

      <strong>{title}</strong>

      <span>{value}</span>

    </div>

  );

}