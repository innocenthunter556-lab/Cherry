import type { Metadata } from "next";
import { ServicePageLayout } from "@/components/service-page-layout";

export const metadata: Metadata = {
  title: "Birthday Catering",
  description:
    "Birthday catering in Hyderabad — kid-friendly counters, chaat stalls, festive spreads. Sri Chakra Caterers, Kothapet.",
};

export default function BirthdayCateringPage() {
  return (
    <ServicePageLayout
      serviceKey="birthday"
      image="/images/sadya-spread.jpg"
      features={[
        {
          title: { en: "Kid-approved counters", te: "పిల్లలకు ఇష్టమైన కౌంటర్లు", hi: "बच्चों के पसंदीदा काउंटर" },
          body: {
            en: "Mini dosas, chaat, and sweet corners designed to delight younger guests first.",
            te: "మినీ దోసలు, చాట్, స్వీట్ కార్నర్‌లు — ముందుగా చిన్నారులను ఆకట్టుకునేలా.",
            hi: "मिनी डोसा, चाट और मिठाई कार्नर — सबसे पहले छोटे मेहमानों के लिए।",
          },
        },
        {
          title: { en: "Any size, any venue", te: "ఏ స్థాయి అయినా, ఏ వేదిక అయినా", hi: "कोई भी आकार, कोई भी स्थल" },
          body: {
            en: "From a 20-guest home party to a 500-guest banquet — same care, same freshness.",
            te: "20 మంది ఇంటి పార్టీ నుండి 500 మంది బ్యాంక్వెట్ వరకు — అదే శ్రద్ధ, అదే తాజాదనం.",
            hi: "20 मेहमानों की घरेलू पार्टी से 500 के बैंक्वेट तक — वही ध्यान, वही ताज़गी।",
          },
        },
        {
          title: { en: "Festive presentation", te: "వేడుక అలంకరణ", hi: "उत्सव प्रस्तुति" },
          body: {
            en: "Decorated serving counters and themed plating that match your celebration.",
            te: "మీ వేడుకకు తగ్గ అలంకరించిన సర్వింగ్ కౌంటర్లు, థీమ్ ప్లేటింగ్.",
            hi: "आपके उत्सव से मेल खाते सजे सर्विंग काउंटर और थीम प्लेटिंग।",
          },
        },
      ]}
    />
  );
}
