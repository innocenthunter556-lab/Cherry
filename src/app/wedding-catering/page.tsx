import type { Metadata } from "next";
import { ServicePageLayout } from "@/components/service-page-layout";

export const metadata: Metadata = {
  title: "Wedding Catering",
  description:
    "Multi-day wedding catering in Hyderabad — banana-leaf service, live counters, traditional sweets. Sri Chakra Caterers, Kothapet.",
};

export default function WeddingCateringPage() {
  return (
    <ServicePageLayout
      serviceKey="wedding"
      image="/images/sadya-spread.jpg"
      features={[
        {
          title: {
            en: "Multi-day celebration menus",
            te: "బహుళ-రోజుల వేడుక మెనూలు",
            hi: "बहु-दिवसीय उत्सव मेनू",
          },
          body: {
            en: "Pellikuthuru, mehendi, muhurtham and reception — each event gets its own menu, planned with your family.",
            te: "పెళ్లికూతురు, మెహందీ, ముహూర్తం, రిసెప్షన్ — ప్రతి ఈవెంట్‌కు మీ కుటుంబంతో ప్లాన్ చేసిన ప్రత్యేక మెనూ.",
            hi: "पेल్లिकूतुरू, मेहंदी, मुहूर्त और रिसेप्शन — हर समारोह का अपना मेनू, आपके परिवार के साथ बनाया गया।",
          },
        },
        {
          title: {
            en: "Banana leaf & buffet service",
            te: "అరటి ఆకు & బుఫే సేవ",
            hi: "केला-पत्ता व बुफे सेवा",
          },
          body: {
            en: "Traditional leaf service for the ceremony, elegant buffet lines for the reception — or both.",
            te: "వేడుకకు సాంప్రదాయ ఆకు వడ్డన, రిసెప్షన్‌కు అందమైన బుఫే — లేదా రెండూ.",
            hi: "समारोह के लिए पारंपरिक पत्ते की सेवा, रिसेप्शन के लिए सुंदर बुफे — या दोनों।",
          },
        },
        {
          title: {
            en: "Live counters & sweets",
            te: "లైవ్ కౌంటర్లు & తీపులు",
            hi: "लाइव काउंटर और मिठाइयाँ",
          },
          body: {
            en: "Dosa, chaat and filter coffee counters, plus a traditional sweet stall your guests will remember.",
            te: "దోస, చాట్, ఫిల్టర్ కాఫీ కౌంటర్లు, మీ అతిథులు గుర్తుంచుకునే సాంప్రదాయ స్వీట్స్ స్టాల్.",
            hi: "डोसा, चाट और फ़िल्टर कॉफ़ी काउंटर, साथ में पारंपरिक मिठाई स्टॉल जो मेहमान याद रखेंगे।",
          },
        },
      ]}
    />
  );
}
