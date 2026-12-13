# Mediqo visual assets

The patient site uses two generated editorial images:

- `frontend/src/assets/mediqo-care-team.webp` — hero image. Prompt: “Three diverse healthcare professionals in a bright contemporary clinic, grouped on the right with quiet negative space on the left for the headline; soft natural light, realistic editorial photography, no text or logos.”
- `frontend/src/assets/mediqo-consultation.webp` — About, Contact, and sign in pages. Prompt: “A South Asian woman doctor listening to a patient in a warm contemporary consultation room; candid horizontal editorial healthcare photograph, soft window light, no text or logos.”

Both were generated with the built-in image tool and converted to WebP for the site. The six existing doctor cutouts in the specialty cards are illustrative imagery. Bookable doctor profiles continue to come from the API and must be added through the admin dashboard using real doctor details.

The existing logo, CTA illustration, and six specialty portraits also have WebP copies. The app imports those copies to reduce image transfer size while keeping the original PNG assets in the repository.
