import type { Metadata } from "next";
import { ServicePageLayout } from "@/components/service-page-layout";

export const metadata: Metadata = {
  title: "Traditional Functions",
  description:
    "Catering for seemantham, upanayanam, gruhapravesham and festivals in Hyderabad — vedic-menu cooking by Sri Chakra Caterers.",
};

export default function TraditionalFunctionsPage() {
  return (
    <ServicePageLayout
      serviceKey="traditional"
      image="/images/banana-leaf-meal.jpg"
      features={[
        {
          title: { en: "Ritual-appropriate cooking", te: "ఆచారాలకు తగిన వంట", hi: "अनुष्ठान-अनुरूप पाककला" },
          body: {
            en: "Satvik preparation, no onion-garlic options, and timings that respect your muhurtham.",
            te: "సాత్విక వంట, ఉల్లి-వెల్లుల్లి లేని ఎంపికలు, మీ ముహూర్తానికి తగిన సమయాలు.",
            hi: "सात्विक भोजन, बिना प्याज़-लहसुन विकल्प, और आपके मुहूर्त के अनुरूप समय।",
          },
        },
        {
          title: { en: "Banana leaf service", te: "అరటి ఆకు వడ్డన", hi: "केला-पत्ता परोसना" },
          body: {
            en: "Authentic leaf service with the full traditional order of courses — done the proper way.",
            te: "సాంప్రదాయ క్రమంలో అంతస్తులతో అసలు ఆకు వడ్డన — సరైన పద్ధతిలో.",
            hi: "पारंपरिक क्रम के साथ प्रामाणिक पत्ते की सेवा — सही तरीके से।",
          },
        },
        {
          title: { en: "Festival menus", te: "పండుగ మెనూలు", hi: "त्योहार मेनू" },
          body: {
            en: "Ugadi, Sankranti, Bonalu, Diwali — seasonal dishes made for each festival's meaning.",
            te: "ఉగాది, సంక్రాంతి, బోనాలు, దీపావళి — ప్రతి పండుగ భావానికి తగిన వంటకాలు.",
            hi: "उगादि, संक्रांति, बोनालु, दीवाली — हर त्योहार के भाव के अनुरूप व्यंजन।",
          },
        },
      ]}
    />
  );
}
