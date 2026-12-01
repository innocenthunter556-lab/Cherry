import type { Metadata } from "next";
import { ServicePageLayout } from "@/components/service-page-layout";

export const metadata: Metadata = {
  title: "Outdoor Catering",
  description:
    "Outdoor catering across Hyderabad — farmhouse gatherings, garden parties, open-ground events. Full kitchen at your venue.",
};

export default function OutdoorCateringPage() {
  return (
    <ServicePageLayout
      serviceKey="outdoor"
      image="/images/sadya-spread.jpg"
      features={[
        {
          title: { en: "We bring the kitchen", te: "వంటగదిని మేమే తెస్తాము", hi: "रसोई हम लाते हैं" },
          body: {
            en: "Mobile cooking stations, water and power planning — your venue needs nothing.",
            te: "మొబైల్ వంట స్టేషన్లు, నీరు మరియు విద్యుత్ ఏర్పాట్లు — మీ వేదికకు ఏమీ అవసరం లేదు.",
            hi: "मोबाइल कुकिंग स्टेशन, पानी और बिजली की व्यवस्था — आपके स्थल को कुछ नहीं चाहिए।",
          },
        },
        {
          title: { en: "Anywhere in Hyderabad", te: "హైదరాబాద్‌లో ఎక్కడైనా", hi: "हैदराबाद में कहीं भी" },
          body: {
            en: "Farmhouses, terraces, gardens, open grounds — we serve where you celebrate.",
            te: "ఫార్మ్‌హౌస్‌లు, టెర్రస్‌లు, తోటలు, బహిరంగ మైదానాలు — మీరు జరుపుకునే చోటే సేవ.",
            hi: "फ़ार्महाउस, छत, बगीचे, खुले मैदान — जहाँ आप मनाएं, वहाँ सेवा।",
          },
        },
        {
          title: { en: "Weather-smart planning", te: "వాతావరణానికి తగిన ప్రణాళిక", hi: "मौसम-समझदार योजना" },
          body: {
            en: "Covered counters, backup plans and hot-holding that keeps food perfect outdoors.",
            te: "కప్పిన కౌంటర్లు, బ్యాకప్ ప్రణాళికలు, బయట ఆహారం వేడిగా ఉంచే ఏర్పాట్లు.",
            hi: "ढके काउंटर, बैकअप योजना और बाहर भी खाना गर्म रखने का इंतज़ाम।",
          },
        },
      ]}
    />
  );
}
