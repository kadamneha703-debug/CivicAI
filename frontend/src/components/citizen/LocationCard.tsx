import type { ComplaintData } from "../../pages/Citizen/ReportIssue";

type Props = {
  complaint: ComplaintData;
  setComplaint: React.Dispatch<
    React.SetStateAction<ComplaintData>
  >;
};

export default function LocationCard({
  complaint,
  setComplaint,
}: Props) {

  // 👇 ADD THIS FUNCTION HERE
  const detectLocation = () => {
    navigator.geolocation.getCurrentPosition(

      (position) => {
        setComplaint((prev) => ({
          ...prev,
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        }));
      },

      () => {
        alert("Location permission denied");
      }

    );
  };

  return (
    <div className="rounded-2xl bg-white p-8 shadow">

      <h2 className="mb-5 text-2xl font-bold">
        📍 Location
      </h2>

      <button
        onClick={detectLocation}
        className="rounded-xl bg-green-600 px-6 py-3 text-white"
      >
        Detect My Location
      </button>

      {complaint.latitude && (
        <div className="mt-5">
          <p>Latitude : {complaint.latitude}</p>
          <p>Longitude : {complaint.longitude}</p>
        </div>
      )}

    </div>
  );
}