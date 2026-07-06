import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

export default function CTA() {

  const navigate = useNavigate();

  const { t } = useTranslation();

  return (

    <section className="bg-gradient-to-r from-blue-700 to-blue-900 py-24 text-center text-white">

      <div className="mx-auto max-w-5xl px-6">

        <h2 className="text-4xl font-bold lg:text-5xl">

          {t("ctaTitle")}

        </h2>

        <p className="mx-auto mt-6 max-w-3xl text-lg text-blue-100">

          {t("ctaSubtitle")}

        </p>

        <button

          onClick={() => navigate("/report")}

          className="mt-10 rounded-xl bg-white px-10 py-4 text-lg font-semibold text-blue-700 shadow-lg transition hover:scale-105"

        >

          {t("ctaButton")}

        </button>

      </div>

    </section>

  );

}