import { Upload } from "lucide-react";

type Props = {
  onFileSelect: (file: File) => void;
};

export default function FileDropzone({
  onFileSelect,
}: Props) {

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {

    if (!e.target.files?.length) return;

    onFileSelect(e.target.files[0]);

  };

  return (
    <label
      className="
        flex
        cursor-pointer
        flex-col
        items-center
        justify-center
        rounded-2xl
        border-2
        border-dashed
        border-blue-300
        bg-blue-50
        p-12
        transition-all
        hover:border-blue-600
        hover:bg-blue-100
      "
    >

      <Upload
        size={48}
        className="mb-5 text-blue-600"
      />

      <h3 className="text-xl font-semibold">
        Drag & Drop Image
      </h3>

      <p className="mt-2 text-gray-600">
        or Click to Upload
      </p>

      <input
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleChange}
      />

    </label>
  );
}