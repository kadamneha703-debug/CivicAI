type Props = {
  onSubmit: () => void;
  loading: boolean;
};

export default function SubmitButton({
  onSubmit,
  loading,
}: Props) {
  return (
    <button
      onClick={onSubmit}
      disabled={loading}
      className="w-full rounded-xl bg-blue-600 py-5 text-xl font-semibold text-white hover:bg-blue-700 disabled:bg-gray-400"
    >
      {loading ? "Analyzing..." : "Analyze Complaint"}
    </button>
  );
}