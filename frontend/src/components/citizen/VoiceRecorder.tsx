import { useEffect, useRef, useState } from "react";
import type { ComplaintData } from "../../pages/Citizen/ReportIssue";

type Props = {
  audio: File | null;
  setComplaint: React.Dispatch<
    React.SetStateAction<ComplaintData>
  >;
};

export default function VoiceRecorder({
  audio,
  setComplaint,
}: Props) {
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);

  const [recording, setRecording] = useState(false);
  const [audioUrl, setAudioUrl] = useState("");
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    let interval: number | undefined;

    if (recording) {
      interval = window.setInterval(() => {
        setSeconds((prev) => prev + 1);
      }, 1000);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [recording]);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: true,
      });

      const recorder = new MediaRecorder(stream);

      mediaRecorderRef.current = recorder;

      chunksRef.current = [];

      recorder.ondataavailable = (event) => {
        chunksRef.current.push(event.data);
      };

      recorder.onstop = () => {
        const blob = new Blob(chunksRef.current, {
          type: "audio/webm",
        });

        const file = new File(
          [blob],
          "complaint.webm",
          {
            type: "audio/webm",
          }
        );

        setComplaint((prev) => ({
          ...prev,
          audio: file,
        }));

        setAudioUrl(URL.createObjectURL(blob));
      };

      recorder.start();

      setSeconds(0);

      setRecording(true);

    } catch {
      alert("Microphone permission denied.");
    }
  };

  const stopRecording = () => {
    mediaRecorderRef.current?.stop();
    setRecording(false);
  };

  const deleteRecording = () => {
    setAudioUrl("");

    setComplaint((prev) => ({
      ...prev,
      audio: null,
    }));

    setSeconds(0);
  };

  return (
    <div className="rounded-2xl bg-white p-8 shadow-md">

      <h2 className="mb-6 text-2xl font-bold">
        🎤 Voice Complaint
      </h2>

      {!recording ? (
        <button
          onClick={startRecording}
          className="rounded-xl bg-red-600 px-6 py-3 text-white hover:bg-red-700"
        >
          Start Recording
        </button>
      ) : (
        <button
          onClick={stopRecording}
          className="rounded-xl bg-green-600 px-6 py-3 text-white"
        >
          Stop Recording
        </button>
      )}

      <p className="mt-5 text-lg font-semibold">
        Recording Time : {seconds}s
      </p>

      {audioUrl && (
        <div className="mt-6">

          <audio
            controls
            src={audioUrl}
            className="w-full"
          />

          <button
            onClick={deleteRecording}
            className="mt-5 rounded-xl bg-red-500 px-5 py-2 text-white"
          >
            Delete Recording
          </button>

        </div>
      )}

      {audio && (
        <p className="mt-4 text-green-600">
          Audio Ready : {audio.name}
        </p>
      )}

    </div>
  );
}