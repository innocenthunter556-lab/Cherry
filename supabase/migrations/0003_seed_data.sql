-- ============================================================================
-- Sri Chakra Caterers — seed data (menu catalogue, packages, settings)
-- Run AFTER 0001_initial_schema.sql and 0002_rls_and_storage.sql.
-- Safe to re-run: every insert is idempotent (slug / key / url conflicts are
-- skipped), so nothing is duplicated on a second run.
--
-- PRICING POLICY: no prices are invented. All menu items and packages are
-- seeded with price NULL and price_confirmed = false, so the website shows
-- "Price on request" until the owner enters real prices from the admin
-- dashboard. Package contents are marked contents_confirmed = false until
-- the owner reviews them.
-- ============================================================================

-- ---------------------------------------------------------------------------
-- Menu categories (tri-lingual names)
-- ---------------------------------------------------------------------------
insert into public.menu_categories (slug, name, description, sort_order)
values
  ('welcome-drinks',
   '{"en":"Welcome Drinks","te":"స్వాగత పానీయాలు","hi":"स्वागत पेय"}',
   '{"en":"Refreshing traditional drinks served as guests arrive.","te":"అతిథులు వచ్చినప్పుడు అందించే సాంప్రదాయ పానీయాలు.","hi":"मेहमानों के आने पर परोसे जाने वाले पारंपरिक पेय।"}',
   10),
  ('breakfast-tiffins',
   '{"en":"Breakfast & Tiffins","te":"అల్పాహారం & టిఫిన్లు","hi":"नाश्ता और टिफिन"}',
   '{"en":"South Indian breakfast classics, served hot.","te":"వేడి వేడి దక్షిణాది అల్పాహార వంటకాలు.","hi":"गरम दक्षिण भारतीय नाश्ता।"}',
   20),
  ('starters',
   '{"en":"Starters","te":"స్టార్టర్లు","hi":"स्टार्टर"}',
   '{"en":"Crowd-pleasing appetisers, veg and non-veg.","te":"శాకాహార, మాంసాహార రుచికరమైన స్టార్టర్లు.","hi":"शाकाहारी और मांसाहारी स्टार्टर।"}',
   30),
  ('veg-curries',
   '{"en":"Vegetarian Curries","te":"శాకాహార కూరలు","hi":"शाकाहारी सब्जियाँ"}',
   '{"en":"Homestyle Telugu curries and gravies.","te":"ఇంటి రుచితో తెలుగు కూరలు, పులుసులు.","hi":"घर जैसी तेलुगु सब्जियाँ और करी।"}',
   40),
  ('rice-specials',
   '{"en":"Rice Specials","te":"అన్నం విశేషాలు","hi":"चावल स्पेशल"}',
   '{"en":"Biryanis, pulaos and traditional rice dishes.","te":"బిర్యానీలు, పులావ్లు, సాంప్రదాయ అన్న వంటకాలు.","hi":"बिरयानी, पुलाव और पारंपरिक चावल व्यंजन।"}',
   50),
  ('breads',
   '{"en":"Breads","te":"రొట్టెలు","hi":"रोटियाँ"}',
   '{"en":"Fresh tawa and tandoor breads.","te":"తాజా పెనం, తందూర్ రొట్టెలు.","hi":"ताज़ी तवा और तंदूर रोटियाँ।"}',
   60),
  ('non-veg-specials',
   '{"en":"Non-Vegetarian Specials","te":"మాంసాహార విశేషాలు","hi":"मांसाहारी स्पेशल"}',
   '{"en":"Chicken, mutton, fish and egg preparations.","te":"చికెన్, మటన్, చేపలు, గుడ్ల వంటకాలు.","hi":"चिकन, मटन, मछली और अंडे के व्यंजन।"}',
   70),
  ('live-counters',
   '{"en":"Live Counters","te":"లైవ్ కౌంటర్లు","hi":"लाइव काउंटर"}',
   '{"en":"Made-to-order counters at your venue.","te":"మీ వేదిక వద్ద తాజాగా తయారు చేసే కౌంటర్లు.","hi":"आपके स्थल पर ताज़ा बनते काउंटर।"}',
   80),
  ('desserts',
   '{"en":"Sweets & Desserts","te":"స్వీట్లు & డెజర్ట్లు","hi":"मिठाइयाँ और डेज़र्ट"}',
   '{"en":"Traditional sweets to end the meal.","te":"భోజనం ముగింపుకు సాంప్రదాయ తీపి వంటకాలు.","hi":"भोजन के अंत में पारंपरिक मिठाइयाँ।"}',
   90),
  ('beverages',
   '{"en":"Beverages","te":"పానీయాలు","hi":"पेय पदार्थ"}',
   '{"en":"Hot and cold beverages.","te":"వేడి, చల్లని పానీయాలు.","hi":"गरम और ठंडे पेय।"}',
   100)
on conflict (slug) do nothing;

-- ---------------------------------------------------------------------------
-- Menu items — prices intentionally NULL (owner confirms from admin panel)
-- ---------------------------------------------------------------------------
insert into public.menu_items (slug, category_id, name, description, dietary, tags, sort_order)
values
  -- Welcome drinks
  ('panakam', (select id from public.menu_categories where slug='welcome-drinks'),
   '{"en":"Panakam","te":"పానకం","hi":"पानकम"}',
   '{"en":"Traditional jaggery and cardamom cooler.","te":"బెల్లం, ఏలకులతో సాంప్రదాయ పానీయం.","hi":"गुड़ और इलायची का पारंपरिक शरबत।"}',
   'veg', '{"traditional","welcome"}', 1),
  ('majjiga', (select id from public.menu_categories where slug='welcome-drinks'),
   '{"en":"Spiced Buttermilk (Majjiga)","te":"మజ్జిగ","hi":"मसाला छाछ"}',
   '{"en":"Churned buttermilk with curry leaf and ginger.","te":"కరివేపాకు, అల్లంతో మజ్జిగ.","hi":"करी पत्ते और अदरक वाली छाछ।"}',
   'veg', '{"traditional","welcome"}', 2),
  ('rose-milk', (select id from public.menu_categories where slug='welcome-drinks'),
   '{"en":"Rose Milk","te":"రోజ్ మిల్క్","hi":"रोज़ मिल्क"}',
   '{"en":"Chilled milk with rose syrup.","te":"చల్లని పాలలో రోజ్ సిరప్.","hi":"ठंडा दूध रोज़ सिरप के साथ।"}',
   'veg', '{"welcome","kids"}', 3),
  ('tender-coconut', (select id from public.menu_categories where slug='welcome-drinks'),
   '{"en":"Tender Coconut Water","te":"కొబ్బరి నీళ్ళు","hi":"नारियल पानी"}',
   '{"en":"Fresh tender coconut, served in the shell.","te":"తాజా కొబ్బరి నీళ్ళు.","hi":"ताज़ा नारियल पानी।"}',
   'veg', '{"welcome","healthy"}', 4),
  -- Breakfast & tiffins
  ('idli', (select id from public.menu_categories where slug='breakfast-tiffins'),
   '{"en":"Idli","te":"ఇడ్లీ","hi":"इडली"}',
   '{"en":"Steamed rice cakes with chutney and sambar.","te":"చట్నీ, సాంబార్‌తో ఇడ్లీ.","hi":"चटनी और सांभर के साथ इडली।"}',
   'veg', '{"breakfast","classic"}', 1),
  ('dosa', (select id from public.menu_categories where slug='breakfast-tiffins'),
   '{"en":"Dosa","te":"దోస","hi":"डोसा"}',
   '{"en":"Crisp golden crepe, plain or masala.","te":"ప్లెయిన్ లేదా మసాలా దోస.","hi":"प्लेन या मसाला डोसा।"}',
   'veg', '{"breakfast","classic"}', 2),
  ('poori', (select id from public.menu_categories where slug='breakfast-tiffins'),
   '{"en":"Poori","te":"పూరీ","hi":"पूरी"}',
   '{"en":"Puffed wheat bread with potato kurma.","te":"బంగాళాదుంప కూర్మతో పూరీ.","hi":"आलू की सब्ज़ी के साथ पूरी।"}',
   'veg', '{"breakfast"}', 3),
  ('upma', (select id from public.menu_categories where slug='breakfast-tiffins'),
   '{"en":"Upma","te":"ఉప్మా","hi":"उपमा"}',
   '{"en":"Savoury semolina with vegetables.","te":"కూరగాయలతో ఉప్మా.","hi":"सब्ज़ियों वाला उपमा।"}',
   'veg', '{"breakfast"}', 4),
  ('pongal', (select id from public.menu_categories where slug='breakfast-tiffins'),
   '{"en":"Pongal","te":"పొంగల్","hi":"पोंगल"}',
   '{"en":"Rice and moong dal tempered with pepper and ghee.","te":"మిరియాలు, నెయ్యితో పొంగల్.","hi":"काली मिर्च और घी वाला पोंगल।"}',
   'veg', '{"breakfast","traditional"}', 5),
  ('garelu', (select id from public.menu_categories where slug='breakfast-tiffins'),
   '{"en":"Garelu (Medu Vada)","te":"గారెలు","hi":"मेदू वड़ा"}',
   '{"en":"Crisp urad dal vadas.","te":"మినప గారెలు.","hi":"उड़द दाल के कुरकुरे वड़े।"}',
   'veg', '{"breakfast","classic"}', 6),
  ('mysore-bonda', (select id from public.menu_categories where slug='breakfast-tiffins'),
   '{"en":"Mysore Bonda","te":"మైసూర్ బోండా","hi":"मैसूर बोंडा"}',
   '{"en":"Fluffy deep-fried fritters.","te":"మైసూర్ బోండాలు.","hi":"मुलायम तले हुए बोंडे।"}',
   'veg', '{"breakfast"}', 7),
  -- Starters
  ('veg-manchuria', (select id from public.menu_categories where slug='starters'),
   '{"en":"Veg Manchuria","te":"వెజ్ మంచూరియా","hi":"वेज मंचूरियन"}',
   '{"en":"Vegetable dumplings in a garlic-soy glaze.","te":"వెల్లుల్లి-సోయా సాస్‌లో వెజ్ మంచూరియా.","hi":"गार्लिक-सोया सॉस में वेज मंचूरियन।"}',
   'veg', '{"starter","indo-chinese"}', 1),
  ('paneer-tikka', (select id from public.menu_categories where slug='starters'),
   '{"en":"Paneer Tikka","te":"పనీర్ టిక్కా","hi":"पनीर टिक्का"}',
   '{"en":"Smoky grilled cottage cheese.","te":"గ్రిల్ చేసిన పనీర్ టిక్కా.","hi":"ग्रिल्ड पनीर टिक्का।"}',
   'veg', '{"starter","tandoor"}', 2),
  ('chicken-65', (select id from public.menu_categories where slug='starters'),
   '{"en":"Chicken 65","te":"చికెన్ 65","hi":"चिकन 65"}',
   '{"en":"Fiery Hyderabadi fried chicken.","te":"కారంగా ఉండే హైదరాబాదీ చికెన్ 65.","hi":"तेज़ मसालेदार हैदराबादी चिकन 65।"}',
   'non_veg', '{"starter","hyderabadi"}', 3),
  ('chilli-chicken', (select id from public.menu_categories where slug='starters'),
   '{"en":"Chilli Chicken","te":"చిల్లీ చికెన్","hi":"चिली चिकन"}',
   '{"en":"Indo-Chinese classic tossed with peppers.","te":"క్యాప్సికంతో చిల్లీ చికెన్.","hi":"शिमला मिर्च के साथ चिली चिकन।"}',
   'non_veg', '{"starter","indo-chinese"}', 4),
  ('apollo-fish', (select id from public.menu_categories where slug='starters'),
   '{"en":"Apollo Fish","te":"అపోలో ఫిష్","hi":"अपोलो फिश"}',
   '{"en":"Boneless fish in a spicy curry-leaf toss.","te":"కరివేపాకుతో అపోలో ఫిష్.","hi":"करी पत्ते के साथ मसालेदार बोनलेस फिश।"}',
   'non_veg', '{"starter","hyderabadi"}', 5),
  ('pepper-chicken', (select id from public.menu_categories where slug='starters'),
   '{"en":"Pepper Chicken","te":"పెప్పర్ చికెన్","hi":"पेप्पर चिकन"}',
   '{"en":"Black-pepper crusted chicken fry.","te":"మిరియాల రుచితో పెప్పర్ చికెన్.","hi":"काली मिर्च वाला चिकन फ्राई।"}',
   'non_veg', '{"starter"}', 6),
  -- Vegetarian curries
  ('veg-kurma', (select id from public.menu_categories where slug='veg-curries'),
   '{"en":"Veg Kurma","te":"వెజ్ కూర్మ","hi":"वेज कॉर्मा"}',
   '{"en":"Mixed vegetables in a coconut-cashew gravy.","te":"కొబ్బరి-జీడిపప్పు గ్రేవీలో కూర్మ.","hi":"नारियल-काजू ग्रेवी में मिक्स्ड वेज।"}',
   'veg', '{"curry"}', 1),
  ('gutti-vankaya', (select id from public.menu_categories where slug='veg-curries'),
   '{"en":"Gutti Vankaya","te":"గుత్తి వంకాయ","hi":"भरवां बैंगन"}',
   '{"en":"Stuffed brinjal in a peanut-sesame masala.","te":"పల్లీలు-నువ్వుల మసాలాతో గుత్తి వంకాయ.","hi":"मूंगफली-तिल मसाले में भरवां बैंगन।"}',
   'veg', '{"curry","andhra"}', 2),
  ('bendakaya-fry', (select id from public.menu_categories where slug='veg-curries'),
   '{"en":"Bendakaya Fry","te":"బెండకాయ ఫ్రై","hi":"भिंडी फ्राई"}',
   '{"en":"Crisp okra stir-fry.","te":"బెండకాయ వేపుడు.","hi":"कुरकुरी भिंडी फ्राई।"}',
   'veg', '{"fry"}', 3),
  ('palak-paneer', (select id from public.menu_categories where slug='veg-curries'),
   '{"en":"Palak Paneer","te":"పాలక్ పనీర్","hi":"पालक पनीर"}',
   '{"en":"Cottage cheese in spinach gravy.","te":"పాలకూర గ్రేవీలో పనీర్.","hi":"पालक की ग्रेवी में पनीर।"}',
   'veg', '{"curry","north-indian"}', 4),
  ('paneer-butter-masala', (select id from public.menu_categories where slug='veg-curries'),
   '{"en":"Paneer Butter Masala","te":"పనీర్ బటర్ మసాలా","hi":"पनीर बटर मसाला"}',
   '{"en":"Rich tomato-butter gravy with paneer.","te":"టమాటా-వెన్న గ్రేవీలో పనీర్.","hi":"टमाटर-मक्खन ग्रेवी में पनीर।"}',
   'veg', '{"curry","north-indian"}', 5),
  ('dal-tadka', (select id from public.menu_categories where slug='veg-curries'),
   '{"en":"Dal Tadka","te":"దాల్ తడ్కా","hi":"दाल तड़का"}',
   '{"en":"Yellow lentils tempered with garlic and cumin.","te":"వెల్లుల్లి, జీలకర్ర తాలింపుతో పప్పు.","hi":"लहसुन-जीरे के तड़के वाली दाल।"}',
   'veg', '{"dal"}', 6),
  ('tomato-pappu', (select id from public.menu_categories where slug='veg-curries'),
   '{"en":"Tomato Pappu","te":"టమాట పప్పు","hi":"टमाटर दाल"}',
   '{"en":"Andhra-style tomato dal.","te":"ఆంధ్రా స్టైల్ టమాట పప్పు.","hi":"आंध्रा स्टाइल टमाटर दाल।"}',
   'veg', '{"dal","andhra"}', 7),
  ('aloo-fry', (select id from public.menu_categories where slug='veg-curries'),
   '{"en":"Aloo Fry","te":"ఆలూ ఫ్రై","hi":"आलू फ्राई"}',
   '{"en":"Golden potato stir-fry with curry leaves.","te":"కరివేపాకుతో ఆలూ వేపుడు.","hi":"करी पत्ते के साथ आलू फ्राई।"}',
   'veg', '{"fry"}', 8),
  -- Rice specials
  ('pulihora', (select id from public.menu_categories where slug='rice-specials'),
   '{"en":"Pulihora","te":"పులిహోర","hi":"पुलिहोरा"}',
   '{"en":"Tamarind rice with peanuts and curry leaves.","te":"చింతపండు పులిహోర పల్లీలతో.","hi":"इमली के चावल मूंगफली के साथ।"}',
   'veg', '{"traditional","andhra"}', 1),
  ('veg-biryani', (select id from public.menu_categories where slug='rice-specials'),
   '{"en":"Vegetable Biryani","te":"వెజిటేబుల్ బిర్యానీ","hi":"वेजिटेबल बिरयानी"}',
   '{"en":"Fragrant dum biryani with seasonal vegetables.","te":"కూరగాయలతో దం బిర్యానీ.","hi":"मौसमी सब्ज़ियों की दम बिरयानी।"}',
   'veg', '{"biryani"}', 2),
  ('veg-pulao', (select id from public.menu_categories where slug='rice-specials'),
   '{"en":"Veg Pulao","te":"వెజ్ పులావ్","hi":"वेज पुलाव"}',
   '{"en":"Mildly spiced rice with vegetables.","te":"కూరగాయలతో పులావ్.","hi":"सब्ज़ियों वाला हल्का पुलाव।"}',
   'veg', '{"rice"}', 3),
  ('daddojanam', (select id from public.menu_categories where slug='rice-specials'),
   '{"en":"Curd Rice (Daddojanam)","te":"దద్ధోజనం","hi":"दही चावल"}',
   '{"en":"Tempered curd rice, a meal-time essential.","te":"తాలింపు పెట్టిన పెరుగన్నం.","hi":"तड़का लगा दही चावल।"}',
   'veg', '{"traditional"}', 4),
  ('chicken-biryani', (select id from public.menu_categories where slug='rice-specials'),
   '{"en":"Chicken Biryani","te":"చికెన్ బిర్యానీ","hi":"चिकन बिरयानी"}',
   '{"en":"Hyderabadi dum biryani with tender chicken.","te":"హైదరాబాదీ దం చికెన్ బిర్యానీ.","hi":"हैदराबादी दम चिकन बिरयानी।"}',
   'non_veg', '{"biryani","hyderabadi"}', 5),
  ('mutton-biryani', (select id from public.menu_categories where slug='rice-specials'),
   '{"en":"Mutton Biryani","te":"మటన్ బిర్యానీ","hi":"मटन बिरयानी"}',
   '{"en":"Slow-cooked mutton layered with saffron rice.","te":"కుంజుదు బియ్యంతో మటన్ బిర్యానీ.","hi":"केसरिया चावल के साथ मटन बिरयानी।"}',
   'non_veg', '{"biryani","hyderabadi"}', 6),
  -- Breads
  ('naan', (select id from public.menu_categories where slug='breads'),
   '{"en":"Naan","te":"నాన్","hi":"नान"}',
   '{"en":"Buttered tandoor naan.","te":"వెన్న పూసిన నాన్.","hi":"मक्खन लगी तंदूरी नान।"}',
   'veg', '{"bread"}', 1),
  ('rumali-roti', (select id from public.menu_categories where slug='breads'),
   '{"en":"Rumali Roti","te":"రుమాలి రోటి","hi":"रुमाली रोटी"}',
   '{"en":"Paper-thin handkerchief roti.","te":"పలుచటి రుమాలి రోటి.","hi":"पतली रुमाली रोटी।"}',
   'veg', '{"bread","hyderabadi"}', 2),
  ('pulka', (select id from public.menu_categories where slug='breads'),
   '{"en":"Pulka","te":"పుల్కా","hi":"फुलका"}',
   '{"en":"Soft whole-wheat phulka.","te":"మెత్తని గోధుమ పుల్కా.","hi":"नरम गेहूं की फुलका।"}',
   'veg', '{"bread"}', 3),
  ('parota', (select id from public.menu_categories where slug='breads'),
   '{"en":"Parota","te":"పరోటా","hi":"परोटा"}',
   '{"en":"Flaky layered parota.","te":"పొరల పొరల పరోటా.","hi":"परतदार परोटा।"}',
   'veg', '{"bread"}', 4),
  -- Non-veg specials
  ('chicken-curry', (select id from public.menu_categories where slug='non-veg-specials'),
   '{"en":"Chicken Curry (Kodi Kura)","te":"కోడి కూర","hi":"चिकन करी"}',
   '{"en":"Village-style spicy chicken curry.","te":"ఊరిస్టైల్ కోడి కూర.","hi":"देसी स्टाइल मसालेदार चिकन करी।"}',
   'non_veg', '{"curry","andhra"}', 1),
  ('mutton-curry', (select id from public.menu_categories where slug='non-veg-specials'),
   '{"en":"Mutton Curry","te":"మటన్ కూర","hi":"मटन करी"}',
   '{"en":"Slow-simmered mutton in a rich gravy.","te":"రిచ్ గ్రేవీలో మటన్ కూర.","hi":"गाढ़ी ग्रेवी में मटन करी।"}',
   'non_veg', '{"curry"}', 2),
  ('fish-fry', (select id from public.menu_categories where slug='non-veg-specials'),
   '{"en":"Fish Fry (Chepala Vepudu)","te":"చేపల వేపుడు","hi":"फिश फ्राई"}',
   '{"en":"Andhra-style spiced fish fry.","te":"ఆంధ్రా స్టైల్ చేపల వేపుడు.","hi":"आंध्रा स्टाइल मसाला फिश फ्राई।"}',
   'non_veg', '{"fry","andhra"}', 3),
  ('egg-curry', (select id from public.menu_categories where slug='non-veg-specials'),
   '{"en":"Egg Curry","te":"గుడ్లు పులుసు","hi":"अंडा करी"}',
   '{"en":"Boiled eggs in an onion-tomato gravy.","te":"ఉల్లి-టమాటా పులుసులో గుడ్లు.","hi":"प्याज़-टमाटर ग्रेवी में अंडे।"}',
   'non_veg', '{"curry"}', 4),
  ('prawns-fry', (select id from public.menu_categories where slug='non-veg-specials'),
   '{"en":"Prawns Fry","te":"రొయ్యల వేపుడు","hi":"झींगा फ्राई"}',
   '{"en":"Spicy shallow-fried prawns.","te":"కారంగా రొయ్యల వేపుడు.","hi":"मसालेदार झींगा फ्राई।"}',
   'non_veg', '{"fry"}', 5),
  -- Live counters
  ('live-dosa-counter', (select id from public.menu_categories where slug='live-counters'),
   '{"en":"Live Dosa Counter","te":"లైవ్ దోస కౌంటర్","hi":"लाइव डोसा काउंटर"}',
   '{"en":"Dosas made to order at your venue.","te":"వేదిక వద్ద తాజాగా దోసలు.","hi":"स्थल पर ताज़ा बने डोसे।"}',
   'veg', '{"live"}', 1),
  ('chaat-counter', (select id from public.menu_categories where slug='live-counters'),
   '{"en":"Chaat Counter","te":"చాట్ కౌంటర్","hi":"चाट काउंटर"}',
   '{"en":"Bhel, sev puri and more, made live.","te":"బేల్, సేవ్ పూరీ లైవ్‌గా.","hi":"भेल, सेव पूरी लाइव।"}',
   'veg', '{"live"}', 2),
  ('pani-puri-counter', (select id from public.menu_categories where slug='live-counters'),
   '{"en":"Pani Puri Counter","te":"పానీ పూరీ కౌంటర్","hi":"पानी पूरी काउंटर"}',
   '{"en":"Flavoured waters and crisp puris.","te":"రుచికరమైన పానీ పూరీ.","hi":"फ्लेवर्ड पानी और कुरकुरी पूरियाँ।"}',
   'veg', '{"live"}', 3),
  ('live-grill-counter', (select id from public.menu_categories where slug='live-counters'),
   '{"en":"Live Grill (BBQ)","te":"లైవ్ గ్రిల్","hi":"लाइव ग्रिल"}',
   '{"en":"Charcoal-grilled kebabs at the venue.","te":"వేదిక వద్ద గ్రిల్ కబాబ్‌లు.","hi":"स्थल पर चारकोल ग्रिल्ड कबाब।"}',
   'non_veg', '{"live"}', 4),
  -- Sweets & desserts
  ('double-ka-meetha', (select id from public.menu_categories where slug='desserts'),
   '{"en":"Double ka Meetha","te":"డబుల్ కా మీఠా","hi":"डबल का मीठा"}',
   '{"en":"Hyderabadi bread pudding with saffron milk.","te":"హైదరాబాదీ డబుల్ కా మీఠా.","hi":"केसरिया दूध वाली हैदराबादी मिठाई।"}',
   'veg', '{"dessert","hyderabadi"}', 1),
  ('gulab-jamun', (select id from public.menu_categories where slug='desserts'),
   '{"en":"Gulab Jamun","te":"గులాబ్ జామున్","hi":"गुलाब जामुन"}',
   '{"en":"Soft khoya dumplings in sugar syrup.","te":"చక్కెర పాకంలో గులాబ్ జామున్.","hi":"चाशनी में नरम गुलाब जामुन।"}',
   'veg', '{"dessert"}', 2),
  ('semiya-payasam', (select id from public.menu_categories where slug='desserts'),
   '{"en":"Semiya Payasam","te":"సేమియా పాయసం","hi":"सेवई खीर"}',
   '{"en":"Vermicelli kheer with cardamom.","te":"ఏలకులతో సేమియా పాయసం.","hi":"इलायची वाली सेवई खीर।"}',
   'veg', '{"dessert"}', 3),
  ('bobbatlu', (select id from public.menu_categories where slug='desserts'),
   '{"en":"Bobbatlu","te":"బొబ్బట్టు","hi":"पूरण पोळी"}',
   '{"en":"Sweet dal-stuffed flatbread with ghee.","te":"నెయ్యితో బొబ్బట్టు.","hi":"घी के साथ मीठी दाल भरी पोळी।"}',
   'veg', '{"dessert","traditional"}', 4),
  ('rava-kesari', (select id from public.menu_categories where slug='desserts'),
   '{"en":"Rava Kesari","te":"రవ్వ కేసరి","hi":"रवा केसरी"}',
   '{"en":"Semolina halwa with saffron.","te":"కుంకుమపువ్వుతో రవ్వ కేసరి.","hi":"केसर वाला सूजी हलवा।"}',
   'veg', '{"dessert"}', 5),
  ('jilebi', (select id from public.menu_categories where slug='desserts'),
   '{"en":"Jilebi","te":"జిలేబీ","hi":"जलेबी"}',
   '{"en":"Hot syrupy jilebis.","te":"వేడి వేడి జిలేబీలు.","hi":"गरम चाशनी वाली जलेबी।"}',
   'veg', '{"dessert"}', 6),
  ('badushah', (select id from public.menu_categories where slug='desserts'),
   '{"en":"Badushah","te":"బాదుషా","hi":"बादशाह"}',
   '{"en":"Flaky glazed sweet.","te":"బాదుషా స్వీట్.","hi":"परतदार मीठा बादशाह।"}',
   'veg', '{"dessert"}', 7),
  -- Beverages
  ('filter-coffee', (select id from public.menu_categories where slug='beverages'),
   '{"en":"Filter Coffee","te":"ఫిల్టర్ కాఫీ","hi":"फिल्टर कॉफी"}',
   '{"en":"Strong South Indian filter coffee.","te":"దక్షిణాది ఫిల్టర్ కాఫీ.","hi":"दक्षिण भारतीय फिल्टर कॉफी।"}',
   'veg', '{"hot"}', 1),
  ('tea', (select id from public.menu_categories where slug='beverages'),
   '{"en":"Tea","te":"టీ","hi":"चाय"}',
   '{"en":"Masala chai.","te":"మసాలా టీ.","hi":"मसाला चाय।"}',
   'veg', '{"hot"}', 2)
on conflict (slug) do nothing;

-- ---------------------------------------------------------------------------
-- Packages — price_per_plate NULL until the owner confirms real pricing
-- ---------------------------------------------------------------------------
insert into public.packages (slug, name, tagline, description, min_guests,
  is_non_veg_available, includes_live_counters, highlights, sort_order)
values
  ('classic-veg-feast',
   '{"en":"Classic Veg Feast","te":"క్లాసిక్ శాకాహార విందు","hi":"क्लासिक शाकाहारी भोज"}',
   '{"en":"A complete traditional vegetarian spread.","te":"సంపూర్ణ సాంప్రదాయ శాకాహార విందు.","hi":"संपूर्ण पारंपरिक शाकाहारी भोज।"}',
   '{"en":"Ideal for pujas, small functions and family gatherings.","te":"పూజలు, చిన్న వేడుకలు, కుటుంబ సమావేశాలకు అనుకూలం.","hi":"पूजा, छोटे कार्यक्रमों और पारिवारिक समारोहों के लिए उपयुक्त।"}',
   50, false, false,
   '[{"en":"Welcome drink","te":"స్వాగత పానీయం","hi":"स्वागत पेय"},{"en":"2 starters","te":"2 స్టార్టర్లు","hi":"2 स्टार्टर"},{"en":"4 veg curries & fries","te":"4 కూరలు, వేపుళ్ళు","hi":"4 सब्जियाँ"},{"en":"Rice, sambar, rasam, curd","te":"అన్నం, సాంబార్, రసం, పెరుగు","hi":"चावल, सांभर, रसम, दही"},{"en":"1 sweet","te":"1 స్వీట్","hi":"1 मिठाई"}]'::jsonb,
   10),
  ('premium-veg-celebration',
   '{"en":"Premium Veg Celebration","te":"ప్రీమియం శాకాహార వేడుక","hi":"प्रीमियम शाकाहारी उत्सव"}',
   '{"en":"An elevated vegetarian menu with live counters.","te":"లైవ్ కౌంటర్లతో ప్రత్యేక శాకాహార మెనూ.","hi":"लाइव काउंटरों के साथ विशेष शाकाहारी मेनू।"}',
   '{"en":"Suited for engagements, birthdays and receptions.","te":"నిశ్చితార్థాలు, పుట్టినరోజులు, రిసెప్షన్‌లకు తగినది.","hi":"सगाई, जन्मदिन और रिसेप्शन के लिए उपयुक्त।"}',
   100, false, true,
   '[{"en":"2 welcome drinks","te":"2 స్వాగత పానీయాలు","hi":"2 स्वागत पेय"},{"en":"4 starters incl. paneer tikka","te":"పనీర్ టిక్కాతో 4 స్టార్టర్లు","hi":"पनीर टिक्का सहित 4 स्टार्टर"},{"en":"6 veg curries & fries","te":"6 కూరలు, వేపుళ్ళు","hi":"6 सब्जियाँ"},{"en":"Veg biryani & pulao","te":"వెజ్ బిర్యానీ, పులావ్","hi":"वेज बिरयानी और पुलाव"},{"en":"Live dosa or chaat counter","te":"లైవ్ దోస లేదా చాట్ కౌంటర్","hi":"लाइव डोसा या चाट काउंटर"},{"en":"2 sweets & dessert","te":"2 స్వీట్లు, డెజర్ట్","hi":"2 मिठाइयाँ और डेज़र्ट"}]'::jsonb,
   20),
  ('grand-non-veg-spread',
   '{"en":"Grand Non-Veg Spread","te":"గ్రాండ్ మాంసాహార విందు","hi":"ग्रैंड मांसाहारी भोज"}',
   '{"en":"Hyderabadi biryanis and non-veg delicacies.","te":"హైదరాబాదీ బిర్యానీలు, మాంసాహార రుచులు.","hi":"हैदराबादी बिरयानी और मांसाहारी व्यंजन।"}',
   '{"en":"For weddings and grand celebrations.","te":"వివాహాలు, ఘన వేడుకలకు.","hi":"शादियों और भव्य समारोहों के लिए।"}',
   100, true, true,
   '[{"en":"Welcome drinks","te":"స్వాగత పానీయాలు","hi":"स्वागत पेय"},{"en":"Veg & non-veg starters","te":"శాకాహార, మాంసాహార స్టార్టర్లు","hi":"वेज और नॉन-वेज स्टार्टर"},{"en":"Chicken & mutton biryani","te":"చికెన్, మటన్ బిర్యానీ","hi":"चिकन और मटन बिरयानी"},{"en":"Non-veg curries","te":"మాంసాహార కూరలు","hi":"नॉन-वेज करी"},{"en":"Full veg spread included","te":"పూర్తి శాకాహార విందు కూడా","hi":"पूरा शाकाहारी भोज भी"},{"en":"2 sweets & dessert","te":"2 స్వీట్లు, డెజర్ట్","hi":"2 मिठाइयाँ और डेज़र्ट"}]'::jsonb,
   30)
on conflict (slug) do nothing;

-- ---------------------------------------------------------------------------
-- Package contents (links packages to menu items; skipped if already linked)
-- ---------------------------------------------------------------------------
insert into public.package_items (package_id, menu_item_id, sort_order)
select p.id, m.id, v.sort_order
from (values
  -- Classic Veg Feast
  ('classic-veg-feast', 'panakam', 1),
  ('classic-veg-feast', 'veg-manchuria', 2),
  ('classic-veg-feast', 'gutti-vankaya', 3),
  ('classic-veg-feast', 'bendakaya-fry', 4),
  ('classic-veg-feast', 'veg-kurma', 5),
  ('classic-veg-feast', 'dal-tadka', 6),
  ('classic-veg-feast', 'pulihora', 7),
  ('classic-veg-feast', 'daddojanam', 8),
  ('classic-veg-feast', 'gulab-jamun', 9),
  -- Premium Veg Celebration
  ('premium-veg-celebration', 'rose-milk', 1),
  ('premium-veg-celebration', 'paneer-tikka', 2),
  ('premium-veg-celebration', 'veg-manchuria', 3),
  ('premium-veg-celebration', 'palak-paneer', 4),
  ('premium-veg-celebration', 'paneer-butter-masala', 5),
  ('premium-veg-celebration', 'gutti-vankaya', 6),
  ('premium-veg-celebration', 'veg-biryani', 7),
  ('premium-veg-celebration', 'veg-pulao', 8),
  ('premium-veg-celebration', 'naan', 9),
  ('premium-veg-celebration', 'live-dosa-counter', 10),
  ('premium-veg-celebration', 'double-ka-meetha', 11),
  ('premium-veg-celebration', 'rava-kesari', 12),
  -- Grand Non-Veg Spread
  ('grand-non-veg-spread', 'tender-coconut', 1),
  ('grand-non-veg-spread', 'chicken-65', 2),
  ('grand-non-veg-spread', 'apollo-fish', 3),
  ('grand-non-veg-spread', 'paneer-tikka', 4),
  ('grand-non-veg-spread', 'chicken-biryani', 5),
  ('grand-non-veg-spread', 'mutton-biryani', 6),
  ('grand-non-veg-spread', 'chicken-curry', 7),
  ('grand-non-veg-spread', 'mutton-curry', 8),
  ('grand-non-veg-spread', 'fish-fry', 9),
  ('grand-non-veg-spread', 'veg-kurma', 10),
  ('grand-non-veg-spread', 'rumali-roti', 11),
  ('grand-non-veg-spread', 'double-ka-meetha', 12),
  ('grand-non-veg-spread', 'gulab-jamun', 13)
) as v (package_slug, item_slug, sort_order)
join public.packages p on p.slug = v.package_slug
join public.menu_items m on m.slug = v.item_slug
where not exists (
  select 1 from public.package_items pi
  where pi.package_id = p.id and pi.menu_item_id = m.id
);

-- ---------------------------------------------------------------------------
-- Site settings (business card shown in footer/contact; admin-editable)
-- NOTE: phone number pending owner confirmation — update from the admin
-- dashboard (settings tab) once confirmed.
-- ---------------------------------------------------------------------------
insert into public.site_settings (key, value)
values
  ('business',
   '{"name":"Sri Chakra Caterers","phone":"+91 90002 26809","phone_confirmed":false,"whatsapp":"+91 90002 26809","area":"Nandihills / Kothapet","city":"Hyderabad","state":"Telangana","country":"India","service_radius_km":50}'::jsonb)
on conflict (key) do nothing;

-- ---------------------------------------------------------------------------
-- Gallery — two representative AI placeholders until real photography is
-- uploaded from the admin dashboard (image uploads tab).
-- ---------------------------------------------------------------------------
insert into public.gallery (title, image_url, alt_text, kind, is_representative, sort_order)
select v.title, v.image_url, v.alt_text, v.kind::public.gallery_kind, true, v.sort_order
from (values
  ('{"en":"Banana Leaf Meal","te":"అరటి ఆకు విందు","hi":"केले के पत्ते का भोजन"}'::jsonb,
   '/images/banana-leaf-meal.jpg',
   '{"en":"Traditional vegetarian meal served on a banana leaf","te":"అరటి ఆకులో సాంప్రదాయ శాకాహార భోజనం","hi":"केले के पत्ते पर पारंपरिक शाकाहारी भोजन"}'::jsonb,
   'food', 1),
  ('{"en":"Festive Spread","te":"పండుగ విందు","hi":"पारंपरिक भोज"}'::jsonb,
   '/images/sadya-spread.jpg',
   '{"en":"A grand festive catering spread","te":"ఘనమైన పండుగ విందు","hi":"भव्य उत्सव भोज"}'::jsonb,
   'traditional', 2)
) as v (title, image_url, alt_text, kind, sort_order)
where not exists (
  select 1 from public.gallery g where g.image_url = v.image_url
);
