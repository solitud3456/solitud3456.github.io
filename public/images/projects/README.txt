PUT YOUR PROJECT IMAGES HERE
============================

Drop your project pictures in this folder (this is: public/images/projects/).

Recommended: .jpg or .png, around 800x600 pixels, under ~300 KB each so the
site stays fast.

To USE an image, open:   src/data/portfolioData.js
Find the "projects" list, and set the "image" line to your file, for example:

    image: '/images/projects/moss-and-iron.jpg',

(Always start the path with  /images/projects/  — do NOT include "public".)

The data file already expects these file names (you can rename them, just keep
the data file matching):
    moss-and-iron.jpg
    presentation.jpg
    rebuildit.jpg
    translation.jpg
    creative-samples.jpg
    ai-experiments.jpg

If an image is missing, the card still works — it just shows a dark "M&I"
placeholder until you add the picture.
