import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Container from "../ui/Container";

export default function Hero() {
  const navigate = useNavigate();
  const { t } = useTranslation();

  return (
    <section
      id="hero"
      className="bg-gradient-to-b from-blue-50 to-white py-12 md:py-16 lg:py-24"
    >
      <Container>
        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-2 lg:gap-24">

          {/* Left */}

          <div className="text-center lg:text-left">

            <div className="mb-6 inline-flex items-center rounded-full bg-blue-100 px-4 py-2 text-xs font-semibold text-blue-700 sm:text-sm">

              🇮🇳 {t("heroTop")}

            </div>

            <h1 className="text-4xl font-extrabold leading-tight text-slate-900 sm:text-5xl lg:text-6xl">

              {t("heroTitle1")}

              <br />

              <span className="text-blue-700">

                {t("heroTitle2")}

              </span>

            </h1>

            <p className="mx-auto mt-8 max-w-2xl text-base leading-8 text-gray-600 md:text-lg lg:mx-0">

              {t("heroDescription")}

            </p>

            {/* Buttons */}

            <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:justify-center lg:justify-start">

              <button
                onClick={() => navigate("/report")}
                className="rounded-xl bg-blue-700 px-8 py-4 font-semibold text-white shadow-lg transition duration-300 hover:-translate-y-1 hover:bg-blue-800"
              >
                📷 {t("report")}
              </button>

              <button
                onClick={() => navigate("/track")}
                className="rounded-xl border-2 border-blue-700 px-8 py-4 font-semibold text-blue-700 transition duration-300 hover:bg-blue-700 hover:text-white"
              >
                📍 {t("track")}
              </button>

            </div>

            {/* Stats */}

            <div className="mt-12 grid grid-cols-2 gap-5 md:grid-cols-4">

              <StatCard
                value="15+"
                label={t("departments")}
              />

              <StatCard
                value="24×7"
                label={t("monitoring")}
              />

              <StatCard
                value="AI"
                label={t("automation")}
              />

              <StatCard
                value="100%"
                label={t("digital")}
              />

            </div>

          </div>

          {/* Right */}

          <div className="flex justify-center">

            <div className="w-full max-w-lg rounded-3xl border border-slate-300 bg-white p-6 shadow-2xl">

              <h2 className="mb-6 text-center text-3xl font-bold text-blue-800">

                {t("liveDashboard")}

              </h2>

              <DashboardRow
                title={t("roadDamage")}
                status={t("highPriority")}
              />

              <DashboardRow
                title={t("garbage")}
                status={t("assigned")}
              />

              <DashboardRow
                title={t("streetLight")}
                status={t("processing")}
              />

              <DashboardRow
                title={t("waterLeakage")}
                status={t("resolved")}
              />

              <div className="mt-8 rounded-2xl bg-blue-700 p-6 text-center text-white">

                <h3 className="text-lg font-bold">

                  {t("aiProcessing")}

                </h3>

                <p className="mt-3 text-sm">

                  {t("visionCompleted")}

                </p>

                <p className="text-sm">

                  {t("speechCompleted")}

                </p>

                <p className="text-sm">

                  {t("departmentCompleted")}

                </p>

              </div>

            </div>

          </div>

        </div>
      </Container>
    </section>
  );
}

function StatCard({
  value,
  label,
}: {
  value: string;
  label: string;
}) {
  return (
    <div className="rounded-2xl bg-white p-5 text-center shadow transition duration-300 hover:-translate-y-1 hover:shadow-lg">

      <h2 className="text-2xl font-bold text-blue-700 sm:text-3xl">

        {value}

      </h2>

      <p className="mt-2 text-xs text-gray-600 sm:text-sm">

        {label}

      </p>

    </div>
  );
}

function DashboardRow({
  title,
  status,
}: {
  title: string;
  status: string;
}) {
  return (
    <div className="mb-4 flex items-center justify-between rounded-xl bg-slate-100 p-4">

      <p className="text-sm font-semibold sm:text-base">

        {title}

      </p>

      <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700 sm:text-sm">

        {status}

      </span>

    </div>
  );
}