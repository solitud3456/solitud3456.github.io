/* ============================================================================
   PORTFOLIO ALLEY  —  scene image, overlay text, and clickable hotspots.
   ----------------------------------------------------------------------------
   This file controls everything inside the full-width "The Portfolio Alley"
   background section. You do NOT need to touch the component code to change it.
   ========================================================================== */

/* ---- 1. THE BACKGROUND IMAGE ----
   Put your image at:  public/images/backgrounds/portfolio-alley.png
   If you replace it with a picture of a DIFFERENT shape, also update width &
   height below to the new pixel size (so the hotspots and cropping stay right).
   You can find the size by right-clicking the file → Properties → Details.     */
export const alleyImage = {
  src: '/images/backgrounds/portfolio-alley.png',
  width: 1672, // the image's real pixel width
  height: 941, // the image's real pixel height
}

/* ---- 2. THE SMALL TEXT SHOWN OVER THE SCENE ----
   Keep this short so it doesn't cover the picture. Set either to '' to hide it. */
export const alleyOverlay = {
  title: 'The Portfolio Alley',
  subtitle: 'Choose where to enter.',
}

/* ---- 3. THE 4 CLICKABLE HOTSPOTS ----
   Each hotspot is a RECTANGLE placed on the image using percentages:
       left   -> distance from the LEFT edge   (0% = far left)
       top    -> distance from the TOP edge     (0% = top)
       width  -> how WIDE the clickable area is  (in % of the image width)
       height -> how TALL the clickable area is  (in % of the image height)
   So to move a hotspot RIGHT, increase "left"; to move it DOWN, increase "top".
   To make the clickable area bigger, increase "width" / "height".

   Two link kinds:
       type: 'external'  -> opens "href" in a NEW TAB (Substack / YouTube)
       type: 'section'   -> smooth-scrolls to a section on this page ("target")
   Please keep it to these 4 — they match the objects painted in the image.     */
export const sceneHotspots = [
  {
    id: 'about',
    label: 'Quốc Anh — About Me',
    description: 'Who I am and what I do',
    type: 'section',
    target: '#about',
    left: '39%',
    top: '10%',
    width: '22%',
    height: '42%',
  },
  {
    id: 'rebuildit',
    label: 'ReBuildIt App',
    description: 'My fitness app concept (in Projects)',
    type: 'section',
    target: '#projects',
    left: '37%',
    top: '60%',
    width: '27%',
    height: '28%',
  },
  {
    id: 'moss-iron',
    label: 'Moss & Iron',
    description: 'Read my comic on Substack',
    type: 'external',
    // 👇 PASTE / CHANGE YOUR SUBSTACK LINK HERE
    href: 'https://substack.com/@ordinarymyth1?utm_source=user-menu',
    left: '2%',
    top: '6%',
    width: '28%',
    height: '62%',
  },
  {
    id: 'english-presentation',
    label: 'English Presentation',
    description: 'Watch my classroom presentation on YouTube',
    type: 'external',
    // 👇 PASTE / CHANGE YOUR YOUTUBE LINK HERE
    href: 'https://youtu.be/dkft1adKWa8?si=H95EAGPl-XePgIwL',
    left: '72%',
    top: '23%',
    width: '25%',
    height: '39%',
  },
]
