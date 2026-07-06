import { Menu, X } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useState } from "react";

export default function Navbar() {
  const navigate = useNavigate();

  const { t, i18n } = useTranslation();

  const [menuOpen, setMenuOpen] = useState(false);

  function scrollTo(id: string) {
    const section = document.getElementById(id);

    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
      });

      setMenuOpen(false);
    }
  }

  return (
    <nav className="sticky top-0 z-50 border-b bg-white shadow-md">

      <div className="flex h-20 items-center px-6 lg:px-10">

        {/* Logo */}

        <div
          className="flex cursor-pointer items-center gap-3"
          onClick={() => navigate("/")}
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-700 text-lg text-white">

            🇮🇳

          </div>

          <div>

            <h1 className="text-xl font-bold text-blue-900">

              CivicAI

            </h1>

            <p className="text-[11px] text-gray-500">

              AI Powered Civic Complaint Portal

            </p>

          </div>

        </div>

        {/* Desktop Menu */}

        <div className="ml-auto hidden items-center gap-8 xl:gap-10 lg:flex">

          <button
            onClick={() => scrollTo("hero")}
            className="font-medium transition hover:text-blue-700"
          >
            {t("home")}
          </button>

          <button
            onClick={() => scrollTo("features")}
            className="font-medium transition hover:text-blue-700"
          >
            {t("features")}
          </button>

          <button
            onClick={() => scrollTo("workflow")}
            className="font-medium transition hover:text-blue-700"
          >
            {t("workflow")}
          </button>

          <button
            onClick={() => scrollTo("problem")}
            className="font-medium transition hover:text-blue-700"
          >
            {t("whyCivicAI")}
          </button>

          <button
            onClick={() => navigate("/track")}
            className="font-medium transition hover:text-blue-700"
          >
            {t("track")}
          </button>

          <button
            onClick={() => navigate("/login")}
            className="font-medium transition hover:text-blue-700"
          >
            {t("login")}
          </button>

          <select
            value={i18n.language}
            onChange={(e) => i18n.changeLanguage(e.target.value)}
            className="rounded-lg border border-gray-300 px-3 py-2"
          >
            <option value="en">English</option>

            <option value="hi">हिन्दी</option>

          </select>

          <button
            onClick={() => navigate("/report")}
            className="rounded-xl bg-blue-700 px-5 py-3 font-semibold text-white shadow transition hover:bg-blue-800"
          >
            {t("report")}
          </button>

        </div>

        {/* Mobile Menu Button */}

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="ml-auto lg:hidden"
        >
          {menuOpen ? <X size={30} /> : <Menu size={30} />}
        </button>

      </div>

      {/* Mobile Menu */}

      {menuOpen && (

        <div className="border-t bg-white lg:hidden">

          <div className="flex flex-col gap-5 p-6">

            <button
              onClick={() => scrollTo("hero")}
              className="text-left"
            >
              {t("home")}
            </button>

            <button
              onClick={() => scrollTo("features")}
              className="text-left"
            >
              {t("features")}
            </button>

            <button
              onClick={() => scrollTo("workflow")}
              className="text-left"
            >
              {t("workflow")}
            </button>

            <button
              onClick={() => scrollTo("problem")}
              className="text-left"
            >
              {t("whyCivicAI")}
            </button>

            <button
              onClick={() => {
                navigate("/track");
                setMenuOpen(false);
              }}
              className="text-left"
            >
              {t("track")}
            </button>

            <button
              onClick={() => {
                navigate("/login");
                setMenuOpen(false);
              }}
              className="text-left"
            >
              {t("login")}
            </button>

            <select
              value={i18n.language}
              onChange={(e) => i18n.changeLanguage(e.target.value)}
              className="rounded-lg border p-3"
            >
              <option value="en">English</option>

              <option value="hi">हिन्दी</option>

            </select>

            <button
              onClick={() => {
                navigate("/report");
                setMenuOpen(false);
              }}
              className="rounded-xl bg-blue-700 py-3 font-semibold text-white"
            >
              {t("report")}
            </button>

          </div>

        </div>

      )}

    </nav>
  );
}