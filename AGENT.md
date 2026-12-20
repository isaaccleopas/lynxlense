# LYNX.LENSE portfolio

Mobile-first interactive portfolio for videographer Angel Caleb ("Lynx"), Jos, Plateau State, Nigeria.

## Stack
React 18, Vite, TypeScript, Tailwind CSS, Framer Motion. Static build only, no backend. Deploys to Vercel or Netlify.

## Rules
- Design for 360px first, then scale up.
- ALL editable content lives in src/content.ts (bio, projects, services, testimonials, contact). Components never hardcode copy.
- Videos are YouTube, Vimeo, or Google Drive preview embeds only (Drive: `https://drive.google.com/file/d/<id>/preview`). Show a thumbnail with a play button and load the iframe on tap. Photo-folder projects link out to Drive instead of embedding.
- Missing video, photo, price or testimonial shows a tidy "coming soon" placeholder. Hide the testimonials section while the array is empty.
- Respect prefers-reduced-motion. Accessible: semantic HTML, visible focus, 44px tap targets, AA contrast in light and dark mode.
- No external image hosts. Placeholders only until real assets go in /public.
- After each stage, run `npm run build` and `npm run lint` and fix errors before moving on. Do not leave a dev server running.
- Keep components small and commented: Hero, TrustBand, WorkGrid, Lightbox, Services, About, Testimonials, Contact, WhatsAppButton.

## Brand
- Name: LYNX.LENSE. Tagline: "Light, lenses, memories."
- Clean and light with blue and black. Accent #1747E8, near-black text, dark mode follows the system.
- Headings: Bricolage Grotesque. Body: Figtree.
- Signature motif: camera viewfinder corner brackets and a blinking REC dot around the hero and showreel.

## Portfolio source (Notion, added 2026-12-20)
Source: https://orchid-cow-de7.notion.site/LYNX-UR-VIDEOGRAPHER-VIDEO-EDITOR-40512abd90d080a58ff9c4b136b81e6a — "LYNX.UR VIDEOGRAPHER | VIDEO EDITOR."
Specialisation: "Videographer and video editor specializing in events, talking head videos, lifestyle vlogs, and storytelling. I turn raw footage into polished, engaging videos." Summary also covers promotional videos and mobile photo shoots: "capturing real moments and turning raw footage into polished, engaging content."
Real work (titles/descriptions verbatim-ish from Notion; Drive files are public and embeddable via /preview):
- Praise Sunday Recap (Events/Church): "Captured and highlighted key moments from the dance and the church service." — https://drive.google.com/file/d/10hJaRhg9rUGEodqU5nm1EvoQPzCxbfzi/view (Drive title: "Praise Sunday event")
- Cultural Day Event (Events): "Highlighting different cultures and their activities, from dances, to food to their attires, giving the full show in a well detailed video." — https://drive.google.com/file/d/1AMPpEPlJGzCBECUKMFyhj9DxIdQ1RvQ6/view (Drive title: "Cultural day event")
- Lifestyle — model reading ("The book", Lifestyle/Vlog): "A natural, calm scenery shoot with a model reading a book, styled to feel relaxed and effortless." — https://drive.google.com/file/d/1zeBRgdXDSmp9rTpDLTBfihnEOMqPpdEE/view
- Merge Shots ("The moon", Lifestyle/Vlog): "Editing of random clips from my gallery of outdoor videos and making it a fast pace emotion with typography." — https://drive.google.com/file/d/1rIzX3wbU2q2nB_UUPboKFNIWohKZZ-XS/view
- Talking Head + B-roll ("Cage", Lifestyle/Vlog): "An honest look at how hard content creation can be, told through direct-to-camera talking and b-roll of the struggles and wins." — https://drive.google.com/file/d/1zqwoZDw8yk9roWILsWkRj5U6ds7RAMfc/view
- Phone Store Promo (Promotional/Adverts): "A promotional video showcasing the store's phones and products with clean, eye-catching visuals designed to attract customers." — https://drive.google.com/file/d/1OmNNSF92Gs0f9NfhxJ7cpgeWEnrS4Tx8/view (Drive title: "Phone store")
- Barber's Day promo (Promotional/Adverts): "Highlight video capturing the energy of Barber's Day at the barbershop, from fresh cuts and sharp finishes to the atmosphere in the shop." — https://drive.google.com/file/d/1jFKpRDH0mjbWQm0BoMWJn9zv1PqaJmhL/view (Drive title: "Barbers day promo")
- Birthday Shoots (Photo shoots, folder — link out, do not embed): "Stylish still photos that capture the celebrant and the mood of their special day." — https://drive.google.com/drive/folders/15UaZNZY9wiN_o_fXCgbthrbBgsKSt2AM (Drive title: "MOBILE PHOTO SHOOTS")
Category mapping for the site's filters: Praise Sunday → Church + Weddings and events; Cultural Day → Weddings and events; Lifestyle/Merge Shots/Talking Head → "Lifestyle and vlogs" (extra filter chip added for Notion work); Phone Store/Barber's Day → Adverts and reels; Birthday Shoots → Weddings and events (external Drive folder). Chayah Hope Foundation stays featured first (Corporate and NGO, no video URL yet). Weddings and Documentaries have no Notion work yet — keep "coming soon" placeholder cards so those filters are not empty.

## Update 2026-12-20 (evening): new Notion work added
- Wedding Film "A Celebration of Love — Job & Ene": https://drive.google.com/file/d/1G-tsTncaAiYPkc_PY7gKIXvzEmyiDv8V/view (verified live). Thumbnail: provided picture (rings) → public/thumbs/wedding-film.jpg.
- Bridal Shower "A Celebration Before the Big Day": https://drive.google.com/file/d/1IqS_nR-hNoPKdzr97qxc4fPtsuI-8kW-/view (verified live). Thumbnail: provided picture (pink dress) → public/thumbs/bridal-shower.jpg.
- Chayah Hope Foundation NGO documentary (FEATURED, replaces placeholder): https://drive.google.com/file/d/1Xr4XkNAANeqhUVS0Z7Owa7iRJqakYqHk/view (verified live). Thumbnail: provided frame (Jos South school) → public/thumbs/chayah-hope-foundation.jpg. Site copy is a cleaned version of Notion text — do not copy Notion's garbled attribution sentence.
- Merge Shots / The Moon: RESOLVED 2026-12-20. The Notion link ID ends in a capital "S" (…ZZ-XS) and 404s; the working file ID ends in lowercase "s" (…ZZ-Xs) — Drive IDs are case-sensitive, that one-character typo was the whole bug. Site uses the corrected link; ask Lynx to fix the same character in Notion.
- Lynx portrait for About: provided picture → public/about-lynx.jpg (site.aboutPhoto).
- Project thumbnails live in /public/thumbs/*.jpg via `thumbnail` in src/content.ts; grid is portrait 4:5 photo-first.
- Generic WhatsApp message (no name) must read exactly: "Hi Lynx, I'd love to book a videography session with you" (whatsappUrl in src/utils.ts).
- Services cards have NO per-card quote button (removed as redundant); per-service priceNote lines + the single gradient CTA band handle conversion.

## Contact data (Notion supersedes the previous numbers below, 2026-12-20)
- WhatsApp: 08165300455 (Nigeria) = +234 816 530 0455 (https://wa.me/2348165300455). NOTE: previous +234 806 519 2826 replaced per Notion.
- Prefilled message: "Hi Lynx, I'm [name] and I'd love to book a videography session with you"
- Email: lynxtechy@gmail.com
- TikTok: Lynx.ur (https://www.tiktok.com/@lynx.ur) — NOTE: replaces @lynx_lense per Notion; URL form unconfirmed (TikTok blocked verification), confirm exact handle with client before launch.
- Instagram: https://www.instagram.com/lynx_lense (not in Notion; retained from earlier brief)
- Notion portfolio: https://orchid-cow-de7.notion.site/LYNX-UR-VIDEOGRAPHER-VIDEO-EDITOR-40512abd90d080a58ff9c4b136b81e6a
