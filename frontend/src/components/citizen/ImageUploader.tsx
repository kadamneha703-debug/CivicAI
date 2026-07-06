import { useState } from "react";
import type { ComplaintData } from "../../pages/Citizen/ReportIssue";
import FileDropzone from "../ui/FileDropzone";

type Props = {
  image: File | null;
  setComplaint: React.Dispatch<
    React.SetStateAction<ComplaintData>
  >;
};

export default function ImageUploader({
  image,
  setComplaint,
}: Props) {
  const [preview, setPreview] = useState<string>("");

  const handleFileSelect = (file: File) => {
    setComplaint((prev) => ({
      ...prev,
      image: file,
    }));

    setPreview(URL.createObjectURL(file));
  };

  const removeImage = () => {
    setPreview("");

    setComplaint((prev) => ({
      ...prev,
      image: null,
    }));
  };

  return (
    <div className="rounded-2xl bg-white p-8 shadow-md">

      <h2 className="mb-6 text-2xl font-bold">
        📷 Upload Image
      </h2>

      {!image && (
        <FileDropzone onFileSelect={handleFileSelect} />
      )}

      {preview && (
        <div className="mt-6">

          <img
            src={preview}
            alt="Preview"
            className="h-80 w-full rounded-xl border object-cover"
          />

          <div className="mt-5 rounded-xl bg-slate-100 p-5">

            <p>
              <strong>File Name :</strong> {image?.name}
            </p>

            <p className="mt-2">
              <strong>File Size :</strong>{" "}
              {((image?.size ?? 0) / 1024).toFixed(2)} KB
            </p>

            <p className="mt-2">
              <strong>File Type :</strong> {image?.type}
            </p>

          </div>

          <button
            onClick={removeImage}
            className="mt-5 rounded-xl bg-red-500 px-5 py-3 font-semibold text-white hover:bg-red-600"
          >
            Remove Image
          </button>

        </div>
      )}

    </div>
  );
}