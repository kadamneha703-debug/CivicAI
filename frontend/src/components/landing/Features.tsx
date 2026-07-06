import { useTranslation } from "react-i18next";
import FeatureCard from "../ui/FeatureCard";
import Container from "../ui/Container";
import SectionTitle from "../ui/SectionTitle";

export default function Features() {

  const { t } = useTranslation();

  return (

    <section
      id="features"
      className="py-24 bg-slate-50"
    >

      <Container>

        <SectionTitle
          title={t("featuresTitle")}
          subtitle={t("featuresSubtitle")}
        />

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">

          <FeatureCard
            icon="📷"
            title={t("visionTitle")}
            description={t("visionDesc")}
          />

          <FeatureCard
            icon="🎤"
            title={t("voiceTitle")}
            description={t("voiceDesc")}
          />

          <FeatureCard
            icon="📍"
            title={t("routingTitle")}
            description={t("routingDesc")}
          />

          <FeatureCard
            icon="🧠"
            title={t("agentsTitle")}
            description={t("agentsDesc")}
          />

          <FeatureCard
            icon="📲"
            title={t("trackingTitle")}
            description={t("trackingDesc")}
          />

          <FeatureCard
            icon="📊"
            title={t("analyticsTitle")}
            description={t("analyticsDesc")}
          />

        </div>

      </Container>

    </section>

  );

}