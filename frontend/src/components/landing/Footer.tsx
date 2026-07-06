import { useTranslation } from "react-i18next";

export default function Footer() {

  const { t } = useTranslation();

  return (

    <footer className="bg-slate-900 py-10 text-white">

      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 text-center lg:flex-row">

        <div>

          <h2 className="text-2xl font-bold">

            🇮🇳 CivicAI

          </h2>

          <p className="mt-2 text-sm text-gray-400">

            {t("footerText")}

          </p>

        </div>

        <div className="flex flex-wrap justify-center gap-8 text-sm text-gray-300">

          <span>{t("home")}</span>

          <span>{t("features")}</span>

          <span>{t("workflow")}</span>

          <span>{t("track")}</span>

        </div>

        <div className="text-sm text-gray-400">

          © 2026 CivicAI

          <br />

          {t("footerRights")}

        </div>

      </div>

    </footer>

  );

}