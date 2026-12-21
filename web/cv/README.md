# CV builder

One content file produces the CV as PDF and Word, in Indonesian (ID) and English (EN).

| File | Purpose |
| --- | --- |
| `content.mjs` | The only source of CV text (profile, experience, skills, portfolio, education) for `id` and `en`. Edit text **only here**. |
| `build.mjs` | Builds the PDFs (ID + EN) with headless Edge. |
| `build-docx.mjs` | Builds the Word `.docx` files (ID + EN) with the `docx` package. |

## Two variants

| Variant | Email | Phone | Formats | Output |
| --- | --- | --- | --- | --- |
| **public** | `mfajarramadhan211+portfolio@gmail.com` | none | PDF | `web/public/cv/`, used by the site's download buttons, committed |
| **apply** | `mfajarramadhan211@gmail.com` | from `CV_PHONE` | PDF and DOCX | `CV_APPLY_DIR`, **outside the repo**, for job applications |

The `+portfolio` alias is deliberate on the public CV: it keeps the phone number off the internet and makes spam traceable. The apply variant uses the real address and a phone number.

## Setup

```bash
cd web
npm install
```

PDF output needs Microsoft Edge at `C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe` (the path is a constant in `build.mjs`). DOCX output does not need Edge.

## Commands

```bash
# Public PDFs -> web/public/cv/ (no environment variables needed)
npm run cv

# Public PDFs, plus apply PDFs
CV_APPLY_DIR="C:/Users/bedev/Documents/CV" CV_PHONE="+62 812-xxxx-xxxx" npm run cv

# Apply Word files (ID + EN)
CV_APPLY_DIR="C:/Users/bedev/Documents/CV" CV_PHONE="+62 812-xxxx-xxxx" npm run cv:docx
```

PowerShell:

```powershell
$env:CV_APPLY_DIR = "C:/Users/bedev/Documents/CV"; $env:CV_PHONE = "+62 812-xxxx-xxxx"; npm run cv:docx
```

Output names: `CV-Muhamad-Fajar-Ramadhan-ID|EN.pdf` and `.docx`.

## Environment variables

| Variable | Used by | Meaning |
| --- | --- | --- |
| `CV_APPLY_DIR` | `build.mjs`, `build-docx.mjs` | Output folder for the apply variant. Keep it outside the repo. |
| `CV_PHONE` | `build.mjs`, `build-docx.mjs` | Phone number printed in the header. Without it the apply variant is skipped. |
| `CV_KEEP_HTML` | `build.mjs` | Optional folder that keeps the HTML the PDF is printed from (layout debugging). |

`build-docx.mjs` writes nothing when `CV_APPLY_DIR` or `CV_PHONE` is empty, so a phone number cannot reach the repository by accident.

## Updating CV content

1. Edit `content.mjs`. Keep ID and EN in step.
2. Check that the site copy in `web/src/data/` (experience, projects, skills) still agrees.
3. Run `npm run cv`, then commit the refreshed PDFs in `web/public/cv/`.
4. For an application, run `npm run cv` and `npm run cv:docx` with the variables above.

## Layout notes

- **PDF:** forced onto one A4 page (`overflow: hidden`). If added text gets clipped, shorten it or reduce font sizes in the `css` constant of `build.mjs`.
- **DOCX:** A4, margins 13 mm top and bottom and 15 mm left and right, Calibri, no tables or text boxes (ATS friendly, easy to edit). Dates are right-aligned with a tab stop. Phone and email are `tel:` and `mailto:` links. Nothing clips automatically, so after adding text open the file in Word and confirm it is still one page.
- PDF uses Segoe UI and DOCX uses Calibri, so line breaks can differ slightly between formats.
