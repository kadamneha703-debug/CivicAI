import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import OfficerForm from "../../components/officer/OfficerForm";
import StatusBadge from "../../components/dashboard/StatusBadge";

import {
  getComplaintDetails,
} from "../../services/dashboard";

export default function ComplaintDetails() {

  const { complaintId } = useParams();

  const [complaint, setComplaint] =
    useState<any>(null);

  useEffect(() => {

    loadComplaint();

  }, []);

  async function loadComplaint() {

    if (!complaintId) return;

    const data =
      await getComplaintDetails(
        complaintId
      );

    setComplaint(data);

  }
      const analysis = complaint.aiAnalysis
  ? JSON.parse(complaint.aiAnalysis)
  : null;

  if (!complaint) {


    return (

      <div className="p-20 text-center text-2xl">

        Loading...

      </div>

    );

  }

  return (

    <section className="min-h-screen bg-slate-100 py-10">

      <div className="mx-auto max-w-6xl rounded-3xl bg-white p-10 shadow-lg">

        <h1 className="mb-10 text-4xl font-bold">

          Complaint Details

        </h1>

        {/* Complaint Information */}

        <div className="grid
grid-cols-1
md:grid-cols-2
xl:grid-cols-4
gap-6">

          <Card
            title="Complaint ID"
            value={complaint.complaintId}
          />

          <Card
            title="Issue"
            value={complaint.issue ?? "-"}
          />

          <Card
            title="Department"
            value={complaint.department ?? "-"}
          />

          <Card
            title="Priority"
            value={complaint.priority ?? "-"}
          />

          <Card
            title="Latitude"
            value={complaint.latitude}
          />

          <Card
            title="Longitude"
            value={complaint.longitude}
          />

        </div>

        {/* Description */}

        <SectionTitle
          title="Citizen Description"
        />

        <TextBox
          text={complaint.description}
        />

        {/* AI Summary */}

        <SectionTitle
          title="AI Summary"
        />

        <TextBox
          text={complaint.summary ?? "-"}
        />
        {analysis && (

<div className="mt-10">

<h2 className="mb-6 text-3xl font-bold">

🤖 AI Decision Analysis

</h2>

<div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">

<AnalysisCard

title="👁 Vision Agent"

value={
analysis.vision?.complaint ??
"No Image Uploaded"
}

/>

<AnalysisCard

title="🎤 Speech Agent"

value={
analysis.speech?.complaint ??
"No Audio Uploaded"
}

/>

<AnalysisCard

title="🏛 Policy Agent"

value={
analysis.policy?.department ??
"-"
}

/>

<AnalysisCard

title="⚡ Priority Agent"

value={
analysis.priority?.priority ??
"-"
}

/>

<AnalysisCard

title="📋 Complaint Planning"

value={
analysis.planning?.title ??
"-"
}

/>

<AnalysisCard

title="📝 AI Generated Description"

value={
analysis.planning?.description ??
"-"
}

/>

<AnalysisCard

title="🔍 Duplicate Detection"

value={`${
analysis.duplicate?.duplicate
? "Duplicate Complaint"
: "Unique Complaint"
}`}

/>

<AnalysisCard

title="📊 Similarity Score"

value={`${Math.round(
(analysis.duplicate?.similarity ?? 0) * 100
)} %`}

/>

<AnalysisCard

title="📍 Estimated Resolution"

value={
analysis.tracking?.estimated_resolution ??
"-"
}

/>

</div>

</div>

)}


        {/* Uploaded Image */}

        <SectionTitle
          title="Uploaded Image"
        />

        {

          complaint.imagePath ?

          (

            <img

              src={`http://127.0.0.1:8000/${complaint.imagePath.replace(/\\/g,"/")}`}

              alt="Complaint"

              className="rounded-2xl border shadow"

            />

          )

          :

          (

            <p>No Image Uploaded</p>

          )

        }

        {/* Uploaded Audio */}

        <SectionTitle
          title="Voice Recording"
        />

        {

          complaint.audioPath ?

          (

            <audio
              controls
              className="overflow-x-auto"
            >

              <source

                src={`http://127.0.0.1:8000/${complaint.audioPath.replace(/\\/g,"/")}`}

              />

            </audio>

          )

          :

          (

            <p>No Audio Uploaded</p>

          )

        }

        {/* Status */}

        <SectionTitle
          title="Current Status"
        />

        <StatusBadge
          status={complaint.status}
        />

        {/* Officer Form */}

        <OfficerForm

          complaintId={
            complaint.complaintId
          }

          currentStatus={
            complaint.status
          }

          currentEngineer={
            complaint.assignedEngineer
          }

          currentEstimatedTime={
            complaint.estimatedTime
          }

          onUpdated={
            loadComplaint
          }

        />

      </div>

    </section>

  );

}

function Card({

  title,

  value,

}: {

  title: string;

  value: any;

}) {

  return (

    <div className="rounded-xl bg-slate-100 p-5 shadow-sm">

      <p className="text-sm text-gray-500">

        {title}

      </p>

      <h3 className="mt-2 text-xl font-semibold">

        {value}

      </h3>

    </div>

  );

}

function SectionTitle({

  title,

}: {

  title: string;

}) {

  return (

    <h2 className="mt-10 mb-4 text-2xl font-bold">

      {title}

    </h2>

  );

}

function TextBox({

  text,

}: {

  text: string;

}) {

  return (

    <div className="rounded-xl bg-slate-100 p-6">

      {text}

    </div>

  );
}

  function AnalysisCard({

  title,

  value,

}: {

  title: string;

  value: any;

}) {

  return (

    <div className="rounded-2xl border border-blue-100 bg-gradient-to-br from-blue-50 to-white p-6 shadow-sm transition hover:shadow-lg">

      <p className="text-sm font-semibold text-blue-600">

        {title}

      </p>

      <p className="mt-3 whitespace-pre-wrap text-lg font-semibold text-gray-800">

        {value}

      </p>

    </div>

  );

}
