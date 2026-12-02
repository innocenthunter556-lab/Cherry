import type { Metadata } from "next";
import { ServicePageLayout } from "@/components/service-page-layout";

export const metadata: Metadata = {
  title: "Corporate Catering",
  description:
    "Corporate catering in Hyderabad — conferences, boardroom lunches, annual days. Punctual, professional service by Sri Chakra Caterers.",
};

export default function CorporateCateringPage() {
  return (
    <ServicePageLayout
      serviceKey="corporate"
      image="/images/banana-leaf-meal.jpg"
      features={[
        {
          title: { en: "Punctual to the minute", te: "నిమిషానికి సమయపాలన", hi: "मिनट पर समयनिष्ठता" },
          body: {
            en: "Your agenda drives our kitchen. Buffets open exactly when your schedule says lunch.",
            te: "మీ షెడ్యూలే మా వంటగదిని నడుపుతుంది. లంచ్ సమయానికి బుఫే ఖచ్చితంగా సిద్ధం.",
            hi: "आपका कार्यक्रम ही हमारी रसोई चलाता है। लंच के समय बुफे ठीक समय पर तैयार।",
          },
        },
        {
          title: { en: "Boxed meals or buffets", te: "బాక్స్డ్ భోజనం లేదా బుఫే", hi: "बॉक्स्ड भोजन या बुफे" },
          body: {
            en: "Individually packed meals for working sessions, or full buffet spreads for town halls.",
            te: "వర్కింగ్ సెషన్‌లకు వ్యక్తిగత ప్యాక్ భోజనం, టౌన్ హాల్‌లకు పూర్తి బుఫే.",
            hi: "वर्किंग सेशन के लिए व्यक्तिगत पैक भोजन, टाउन हॉल के लिए पूरा बुफे।",
          },
        },
        {
          title: { en: "Professional service staff", te: "వృత్తిపరమైన సిబ్బంది", hi: "पेशेवर सेवा कर्मी" },
          body: {
            en: "Uniformed, trained serving teams who understand corporate etiquette.",
            te: "కార్పొరేట్ శిష్టాచారం తెలిసిన యూనిఫాం ధరించిన శిక్షణ పొందిన సర్వింగ్ బృందాలు.",
            hi: "कॉर्पोरेट शिष्टाचार समझने वाली वर्दीधारी, प्रशिक्षित सर्विंग टीमें।",
          },
        },
      ]}
    />
  );
}
