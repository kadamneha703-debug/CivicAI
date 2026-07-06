type Props = {
  loading: boolean;
  onClick: () => void;
};

export default function SaveButton({
  loading,
  onClick,
}: Props) {
  return (
    <button
      onClick={onClick}
      disabled={loading}
      className="rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700"
    >
      {loading ? "Saving..." : "Save Changes"}
    </button>
  );
}