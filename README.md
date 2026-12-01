# Q1 power transistor check (SAIT PA)

A web form that fills in two printable PDF procedure sheets:

- **Part 1**: diagnose Q1 and report to SAIT
- **Part 2**: repair (only if SAIT agrees)

Based on the SAIT PA manual pp. 24-25. Everything runs in the browser. Nothing is uploaded; entries are kept in the browser's local storage on that device.

## Files

| File | Purpose |
|---|---|
| `index.html` | The form and probe diagram |
| `fill.js` | Fills the PDF form fields |
| `pdf-lib.min.js` | PDF library (v1.17.1, MIT), included so there is no external dependency |
| `Part1_Q1_Diagnose_and_Report.pdf`, `Part2_Q1_Repair.pdf` | Blank fillable sheets. They can also be printed or filled by hand |

## Publish on GitHub Pages

1. Create a new repository on GitHub and upload all files in this folder to the root of the repo.
2. Go to **Settings > Pages**.
3. Under **Build and deployment**, set **Source** to *Deploy from a branch*, choose the `main` branch and the `/ (root)` folder, then **Save**.
4. After a minute or two the site is live at `https://<your-username>.github.io/<repo-name>/`.

Open the page from that address. It will not work when `index.html` is opened directly from disk, because browsers block loading the PDFs that way.

Note: Pages sites are public. The sheets include a cropped photo from the SAIT manual (Figure 15).

## Email

The **Email Part 1 / Part 2** buttons fill the PDF and then:

- on phones and browsers that support file sharing, open the share sheet with the PDF attached (pick your mail app);
- otherwise download the PDF and open a pre-addressed email in your default mail app. Browsers cannot attach files to a mailto link, so attach the downloaded PDF yourself.

The page never sends mail itself and nothing leaves the browser until you press Send in your email app. Photos have to be attached by hand.

## Notes

- The field names in the PDFs match the `data-k` names in `index.html`. If a field is added to a PDF, add a matching input in the page.
- Gate-to-source readings show no OK/CHECK flag because the manual only says "about 30 kOhm" and gives no tolerance.
