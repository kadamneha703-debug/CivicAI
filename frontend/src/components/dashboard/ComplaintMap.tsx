import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import { useNavigate } from "react-router-dom";

import "leaflet/dist/leaflet.css";

delete (L.Icon.Default.prototype as any)._getIconUrl;

L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

const redIcon = new L.Icon({
  iconUrl:
    "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-red.png",
  shadowUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

const orangeIcon = new L.Icon({
  iconUrl:
    "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-orange.png",
  shadowUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

const greenIcon = new L.Icon({
  iconUrl:
    "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-green.png",
  shadowUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

function getPriorityIcon(priority: string) {
  if (!priority) return greenIcon;

  switch (priority.toLowerCase()) {
    case "high":
      return redIcon;

    case "medium":
      return orangeIcon;

    default:
      return greenIcon;
  }
}

type Complaint = {
  complaintId: string;
  issue: string;
  department: string;
  priority: string;
  latitude: number;
  longitude: number;
  status: string;
};

type Props = {
  complaints: Complaint[];
};

export default function ComplaintMap({ complaints }: Props) {
  const navigate = useNavigate();

  return (
    <div className="overflow-hidden rounded-2xl bg-white shadow">
      <div className="border-b p-5">
        <h2 className="text-2xl font-bold">🗺 Live Complaint Map</h2>
        <p className="text-gray-500">
          Click a marker to open complaint details.
        </p>
      </div>

      <MapContainer
        center={[18.5204, 73.8567]}
        zoom={12}
        style={{
          height: "500px",
          width: "100%",
        }}
      >
        <TileLayer
          attribution="OpenStreetMap"
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {complaints.map((complaint) => (
          <Marker
            key={complaint.complaintId}
            position={[complaint.latitude, complaint.longitude]}
            icon={getPriorityIcon(complaint.priority)}
          >
            <Popup>
              <div className="min-w-[230px]">
                <h3 className="text-lg font-bold">
                  {complaint.issue}
                </h3>

                <p className="mt-2">
                  <b>Department</b>
                  <br />
                  {complaint.department}
                </p>

                <p className="mt-2">
                  <b>Priority</b>
                  <br />
                  {complaint.priority}
                </p>

                <p className="mt-2">
                  <b>Status</b>
                  <br />
                  {complaint.status}
                </p>

                <button
                  className="mt-4 w-full rounded-lg bg-blue-700 py-2 text-white"
                  onClick={() =>
                    navigate(
                      `/dashboard/complaint/${complaint.complaintId}`
                    )
                  }
                >
                  View Details
                </button>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>

      <div className="flex flex-wrap gap-6 border-t bg-white p-5">
        <div className="flex items-center gap-2">
          <div className="h-4 w-4 rounded-full bg-red-600"></div>
          High Priority
        </div>

        <div className="flex items-center gap-2">
          <div className="h-4 w-4 rounded-full bg-orange-500"></div>
          Medium Priority
        </div>

        <div className="flex items-center gap-2">
          <div className="h-4 w-4 rounded-full bg-green-600"></div>
          Low Priority
        </div>
      </div>
    </div>
  );
}