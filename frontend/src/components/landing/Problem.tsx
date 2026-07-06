import { useTranslation } from "react-i18next";
import Container from "../ui/Container";
import SectionTitle from "../ui/SectionTitle";
import {
  XCircle,
  CheckCircle,
  FileWarning,
  Clock,
  Route,
  Bell,
} from "lucide-react";

export default function Problem() {
  const { t } = useTranslation();

  return (
    <section
      id="problem"
      className="bg-white py-24"
    >
      <Container>
        <SectionTitle
          title={t("whyTitle")}
          subtitle={t("whySubtitle")}
        />

        <div className="grid gap-10 lg:grid-cols-2">

          {/* Current System */}

          <div className="rounded-3xl border bg-red-50 p-8 shadow-sm">

            <h3 className="mb-8 text-2xl font-bold text-red-600">
              {t("currentSystem")}
            </h3>

            <div className="space-y-6">

              <ProblemItem
                icon={<FileWarning size={24} />}
                text={t("manualVerification")}
              />

              <ProblemItem
                icon={<Route size={24} />}
                text={t("wrongDepartment")}
              />

              <ProblemItem
                icon={<Clock size={24} />}
                text={t("delayProcessing")}
              />

              <ProblemItem
                icon={<Bell size={24} />}
                text={t("noUpdates")}
              />

            </div>

          </div>

          {/* CivicAI */}

          <div className="rounded-3xl border bg-green-50 p-8 shadow-sm">

            <h3 className="mb-8 text-2xl font-bold text-green-600">
              {t("civicSolution")}
            </h3>

            <div className="space-y-6">

              <SolutionItem
                text={t("visionDetect")}
              />

              <SolutionItem
                text={t("policyDetect")}
              />

              <SolutionItem
                text={t("priorityDetect")}
              />

              <SolutionItem
                text={t("liveTracking")}
              />

            </div>

          </div>

        </div>
      </Container>
    </section>
  );
}

function ProblemItem({
  icon,
  text,
}: {
  icon: React.ReactNode;
  text: string;
}) {
  return (
    <div className="flex items-center gap-4 rounded-xl bg-white p-4 shadow-sm">
      <div className="text-red-500">
        {icon}
      </div>

      <span>{text}</span>

      <XCircle className="ml-auto text-red-500" />
    </div>
  );
}

function SolutionItem({
  text,
}: {
  text: string;
}) {
  return (
    <div className="flex items-center gap-4 rounded-xl bg-white p-4 shadow-sm">

      <CheckCircle className="text-green-600" />

      <span>{text}</span>

    </div>
  );
}