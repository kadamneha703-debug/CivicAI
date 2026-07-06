import { useState } from "react";
import { useNavigate } from "react-router-dom";

import api from "../../services/api";

import Container from "../../components/ui/Container";

import ImageUploader from "../../components/citizen/ImageUploader";
import VoiceRecorder from "../../components/citizen/VoiceRecorder";
import ComplaintForm from "../../components/citizen/ComplaintForm";
import LocationCard from "../../components/citizen/LocationCard";
import SubmitButton from "../../components/citizen/SubmitButton";

export interface ComplaintData {
  image: File | null;
  audio: File | null;
  description: string;
  latitude: number | null;
  longitude: number | null;
  address: string;
}

export default function ReportIssue() {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);

  const [complaint, setComplaint] = useState<ComplaintData>({
    image: null,
    audio: null,
    description: "",
    latitude: null,
    longitude: null,
    address: "",
  });

  const handleSubmit = async () => {

    if (!complaint.image) {
      alert("Please upload an image.");
      return;
    }

    if (!complaint.description.trim()) {
      alert("Please enter a complaint description.");
      return;
    }

    if (
      complaint.latitude === null ||
      complaint.longitude === null
    ) {
      alert("Please detect your location.");
      return;
    }

    setLoading(true);

    const formData = new FormData();

    if (complaint.image) {
      formData.append("image", complaint.image);
    }

    if (complaint.audio) {
      formData.append("audio", complaint.audio);
    }

    formData.append(
      "description",
      complaint.description
    );

    formData.append(
      "latitude",
      String(complaint.latitude)
    );

    formData.append(
      "longitude",
      String(complaint.longitude)
    );

    try {

      const response = await api.post(
        "/complaints/",
        formData
      );

      console.log(response.data);

      const complaintId =
    response.data.data.complaintId;

navigate(`/result/${complaintId}`);

    } catch (error) {

      console.error(error);

      alert("Failed to submit complaint.");

    } finally {

      setLoading(false);

    }
  };

  return (
    <section className="min-h-screen bg-slate-100 py-12">

      <Container>

        <div className="mx-auto max-w-4xl">

          <h1 className="mb-2 text-center text-5xl font-bold">
            Report a Civic Issue
          </h1>

          <p className="mb-10 text-center text-gray-600">
            Upload an image, voice recording,
            description and location.
          </p>

          <div className="space-y-8">

            <ImageUploader
              image={complaint.image}
              setComplaint={setComplaint}
            />

            <VoiceRecorder
              audio={complaint.audio}
              setComplaint={setComplaint}
            />

            <ComplaintForm
              description={complaint.description}
              setComplaint={setComplaint}
            />

            <LocationCard
              complaint={complaint}
              setComplaint={setComplaint}
            />

            <SubmitButton
              onSubmit={handleSubmit}
              loading={loading}
            />

          </div>

        </div>

      </Container>

    </section>
  );
}