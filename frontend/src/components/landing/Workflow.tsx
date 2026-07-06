import { useTranslation } from "react-i18next";
import Container from "../ui/Container";
import SectionTitle from "../ui/SectionTitle";

export default function Workflow() {

  const { t } = useTranslation();

  const steps = [
    t("step1"),
    t("step2"),
    t("step3"),
    t("step4"),
    t("step5"),
    t("step6"),
  ];

  return (
    <section
      id="workflow"
      className="bg-slate-50 py-24"
    >
      <Container>

        <SectionTitle
          title={t("workflowTitle")}
          subtitle={t("workflowSubtitle")}
        />

        <div className="grid gap-6 md:grid-cols-3 lg:grid-cols-6">

          {steps.map((step, index) => (

            <div
              key={index}
              className="rounded-2xl bg-white p-6 text-center shadow-md transition duration-300 hover:-translate-y-2 hover:shadow-xl"
            >

              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-blue-700 text-xl font-bold text-white mx-auto">

                {index + 1}

              </div>

              <h3 className="font-semibold leading-7">

                {step}

              </h3>

            </div>

          ))}

        </div>

      </Container>
    </section>
  );
}