# midnight-invaders-data-detective



Repository of Remnants (2006 – 2046) — Data Detective side challenge application built by team Midnight\_Invaders for La Nuit de l'Info 2026.



Overview



Data Detective helps museum curators and reviewers inspect heritage records, detect data anomalies, simulate anomaly fixes, and record justified decisions across four connected views:



Dashboard (index.html): High-level summary of valid exhibits, overall data reliability percentage, exhibit counts per museum wing (2006-2016, 2017-2026, 2027-2046), recent alerts, and the active calculation rule.



Data Inspector (inspector.html): Import custom datasets or run integrity checks on the active dataset, inspect flagged anomalies and full archive rows, and record a review decision with a mandatory reason.



Simulation (simulation.html): Reproduce specific anomaly scenarios (Duplicate Entry, Missing Data, Inconsistent Data), compare original vs. corrected counts, read explanations, and log decisions.



Decision History (decisions.html): Chronological audit log of every saved decision, including decision status, anomaly context, written justification, timestamp, decision ID, and record count delta.



Running the App Locally



Because this application runs in the browser with no required build step:



Clone or download the repository containing:



index.html



inspector.html



simulation.html



decisions.html



data-detective.css



data-detective.js



data-detective-ui.js



README.md



Open index.html directly in a modern web browser, or serve the folder using a local static server (for example, npx serve or python -m http.server).



How to Use the Website



1\. View the Dashboard (index.html)



Check the number of Valid exhibits and Data reliability bar.



Review exhibit distribution across the Museum wings (2006-2016, 2017-2026, 2027-2046).



Check Recent alerts or select Open inspector → to examine issues in detail.



2\. Import and Inspect Data (inspector.html)



In Import your data, either:



Paste CSV, TSV, or JSON directly into the text area,



Click Upload file to select a .csv, .tsv, .json, or .txt file (up to 1 MB and 5,000 rows), or



Click Load example to populate a sample dataset with anomalies and analyze it immediately.



Click Download CSV to export your text (or the active dataset if the box is empty).



Click Export CSV or Export PDF (top right) to download a report with Records submitted, Anomalies, Integrity rate and the Detected anomalies list. The report follows the selected language.



Click Analyze my data to parse, validate, and set your dataset as active across the app (or click ▶ Run Analysis to re-run checks and refresh the timestamp).



Review Records submitted, Anomalies, Integrity rate, Detected anomalies, and the Archive records table.



To return to the built-in museum sample at any time, click Use museum sample.



Expected Columns \& Validation Rules



Columns: id, title, year, wing, source (common English/French column aliases such as titre/nom, annee/année, and aile are also supported; if wing is left blank for a valid year in 2006–2046, the matching wing is inferred).



Validity criteria: An exhibit is counted as valid only when it has a non-empty, unique id, a non-empty title, and a valid integer year between 2006 and 2046 matching its museum wing.



3\. Run Anomaly Simulations (simulation.html)



Choose an anomaly type: Duplicate Entry, Missing Data, or Inconsistent Data.



Click Launch Simulation ▶.



If you imported data, the simulation runs on its valid rows only (at least 2 are needed, otherwise the museum sample is used).



Compare Original result and Corrected result, and read the Explanation for how the anomaly affects counts and how the fix behaves.



4\. Log Decisions \& Check History (inspector.html, simulation.html, decisions.html)



Under Your decision, enter a clear Reason explaining why you accept or defer the correction (a non-empty reason is required before saving).



Click Accept correction or Leave to verify.



Open Decision History (decisions.html) to review all recorded decisions and justifications.



On the Decision History page, use Export CSV or Export PDF to download the log, or Clear history (click twice to confirm) to erase it. Exports follow the selected language.



5\. Theme \& Language Controls



Use the sun/moon button in the top bar to switch between light (default) and dark themes.



Use the EN / FR button in the top bar to toggle interface labels and messages between English and French.



Data Storage Note



Custom imported datasets (dd\_user\_dataset\_v1), decision logs (midnight\_invaders\_data\_detective\_log\_v1), theme (dd\_theme), and language (dd\_lang) are currently stored locally in your browser via localStorage. Clearing browser storage or switching browsers/devices will reset locally stored items unless a backend/database integration is added.

