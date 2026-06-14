PUT YOUR CV / RESUME PDF HERE
=============================

Drop your CV PDF in this folder (public/cv/), for example:

    nguyen-quoc-anh-cv.pdf

Then open:   src/data/portfolioData.js
Find the "contact" section and set:

    cvFile: '/cv/nguyen-quoc-anh-cv.pdf',

(Always start the path with  /cv/  — do NOT include "public".)

While cvFile is empty (''), the "Download CV" button is hidden automatically,
so the site looks clean until your CV is ready.
