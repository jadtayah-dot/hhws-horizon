# Placeholders to confirm before launch

Updated after the latest round (colleges renamed, organizer photos + bios added, college &
partner logos added, Education Above All removed, nomination email + multi-nominee + session
suggestions wired). Remaining open items:

| # | Item | Where it shows | Status |
|---|------|----------------|--------|
| 1 | **Agenda** | Agenda tab — "To be announced" placeholder | Intentional until confirmed |
| 2 | **Speakers** | Speakers tab — "Confirmed speakers will be announced here" + Nominate CTA | Intentional until confirmed |
| 3 | **Horizon 2025 summary** | Horizon 2025 tab — bracketed `[month, year]`, `[venue …]`, `[number]`, `[format …]`, etc. highlighted in-place | Replace with confirmed details |
| 4 | **Horizon 2025 photos** | Gallery built from a random sample of your local Day 1 / Day 2 folders (12/day). `npm run import:photos` re-samples; captions optional via `public/images/horizon-2025/manifest.json` | Working; captions optional |
| 5 | **Venue room** | Practical Information — "The specific room will be confirmed" | Pending OVPR |
| 6 | **Form submission destination** | Nominations open a pre-filled email to **flagship_horizon@hbku.edu.qa** (mailto fallback). For automated capture, set `NEXT_PUBLIC_N8N_WEBHOOK_URL` (n8n Webhook → Google Sheet + email forward) — see `src/lib/submit-nomination.ts` | Works now; webhook optional |
| 7 | **Ambient montage video** *(optional)* | Horizon 2025 — `ffmpeg` unavailable at build time, optional Ken-Burns montage skipped (a labelled slot remains) | Optional |

## Resolved this round
- ✅ Four entities renamed to **College of Public Policy / Islamic Studies / Law / Science & Engineering**.
- ✅ **Organizer photos + full bios** added for all five organizers (sourced from hbku.edu.qa).
- ✅ **Dr. Fella Lahmar's affiliation confirmed** (College of Islamic Studies) — "to be confirmed" note removed.
- ✅ **Convening-college logos** (CPP, CIS, CL, Science & Engineering) + **partner logos** (MECC, Earthna). MECC's SVG is served locally from `public/logos/mecc.svg` (the gov site blocks cross-origin hotlinking).
- ✅ **Education Above All (EAA)** removed from the entire site.
- ✅ **Contact email** set to flagship_horizon@hbku.edu.qa (Practical + footer, as mailto links).
- ✅ **Multiple nominees** per submission + **session suggestions** (Panel / Workshop / Training / Keynote).

## Notes
- Organizer photos and college/partner logos are loaded directly from hbku.edu.qa / earthna.qa.
  If any stop displaying (edu/gov sites can add hotlink protection), download them into
  `public/logos/` (as done for MECC) and update the URLs in `src/lib/content.ts`.
