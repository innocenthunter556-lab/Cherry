-- ============================================================================
-- Sri Chakra Caterers — menu item photos
-- Run AFTER 0003_seed_data.sql. Attaches the generated photo in
-- public/images/menu/<slug>.jpg to every seeded menu item, and fills empty
-- image_alt with the item's tri-lingual name for accessibility.
-- Idempotent: safe to run any number of times.
-- NOTE: images are representative AI placeholders until real photography is
-- uploaded from the admin dashboard (Uploads tab).
-- ============================================================================

update public.menu_items m
set image_url = v.image_url,
    image_alt = case
      when m.image_alt = '{}'::jsonb then m.name
      else m.image_alt
    end
from (values
  ('panakam',            '/images/menu/panakam.jpg'),
  ('majjiga',            '/images/menu/majjiga.jpg'),
  ('rose-milk',          '/images/menu/rose-milk.jpg'),
  ('tender-coconut',     '/images/menu/tender-coconut.jpg'),
  ('idli',               '/images/menu/idli.jpg'),
  ('dosa',               '/images/menu/dosa.jpg'),
  ('poori',              '/images/menu/poori.jpg'),
  ('upma',               '/images/menu/upma.jpg'),
  ('pongal',             '/images/menu/pongal.jpg'),
  ('garelu',             '/images/menu/garelu.jpg'),
  ('mysore-bonda',       '/images/menu/mysore-bonda.jpg'),
  ('veg-manchuria',      '/images/menu/veg-manchuria.jpg'),
  ('paneer-tikka',       '/images/menu/paneer-tikka.jpg'),
  ('chicken-65',         '/images/menu/chicken-65.jpg'),
  ('chilli-chicken',     '/images/menu/chilli-chicken.jpg'),
  ('apollo-fish',        '/images/menu/apollo-fish.jpg'),
  ('pepper-chicken',     '/images/menu/pepper-chicken.jpg'),
  ('veg-kurma',          '/images/menu/veg-kurma.jpg'),
  ('gutti-vankaya',      '/images/menu/gutti-vankaya.jpg'),
  ('bendakaya-fry',      '/images/menu/bendakaya-fry.jpg'),
  ('palak-paneer',       '/images/menu/palak-paneer.jpg'),
  ('paneer-butter-masala','/images/menu/paneer-butter-masala.jpg'),
  ('dal-tadka',          '/images/menu/dal-tadka.jpg'),
  ('tomato-pappu',       '/images/menu/tomato-pappu.jpg'),
  ('aloo-fry',           '/images/menu/aloo-fry.jpg'),
  ('pulihora',           '/images/menu/pulihora.jpg'),
  ('veg-biryani',        '/images/menu/veg-biryani.jpg'),
  ('veg-pulao',          '/images/menu/veg-pulao.jpg'),
  ('daddojanam',         '/images/menu/daddojanam.jpg'),
  ('chicken-biryani',    '/images/menu/chicken-biryani.jpg'),
  ('mutton-biryani',     '/images/menu/mutton-biryani.jpg'),
  ('naan',               '/images/menu/naan.jpg'),
  ('rumali-roti',        '/images/menu/rumali-roti.jpg'),
  ('pulka',              '/images/menu/pulka.jpg'),
  ('parota',             '/images/menu/parota.jpg'),
  ('chicken-curry',      '/images/menu/chicken-curry.jpg'),
  ('mutton-curry',       '/images/menu/mutton-curry.jpg'),
  ('fish-fry',           '/images/menu/fish-fry.jpg'),
  ('egg-curry',          '/images/menu/egg-curry.jpg'),
  ('prawns-fry',         '/images/menu/prawns-fry.jpg'),
  ('live-dosa-counter',  '/images/menu/live-dosa-counter.jpg'),
  ('chaat-counter',      '/images/menu/chaat-counter.jpg'),
  ('pani-puri-counter',  '/images/menu/pani-puri-counter.jpg'),
  ('live-grill-counter', '/images/menu/live-grill-counter.jpg'),
  ('double-ka-meetha',   '/images/menu/double-ka-meetha.jpg'),
  ('gulab-jamun',        '/images/menu/gulab-jamun.jpg'),
  ('semiya-payasam',     '/images/menu/semiya-payasam.jpg'),
  ('bobbatlu',           '/images/menu/bobbatlu.jpg'),
  ('rava-kesari',        '/images/menu/rava-kesari.jpg'),
  ('jilebi',             '/images/menu/jilebi.jpg'),
  ('badushah',           '/images/menu/badushah.jpg'),
  ('filter-coffee',      '/images/menu/filter-coffee.jpg'),
  ('tea',                '/images/menu/tea.jpg')
) as v (slug, image_url)
where m.slug = v.slug;

-- Verification — expect 53:
select count(*) as items_with_images
from public.menu_items
where image_url is not null;
