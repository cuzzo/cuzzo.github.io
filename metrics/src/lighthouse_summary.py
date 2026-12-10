"""python3 metrics/src/lighthouse_summary.py -> metrics/data/lighthouse.json
The scores of the newest Lighthouse run of each page (run `npm run perf` first)."""
import glob
import json
import os

runs = sorted(glob.glob('.lighthouseci/*.report.json'), key=os.path.getmtime)
pages = {}
for path in runs:
    report = json.load(open(path))
    audits = report['audits']
    pages[report['requestedUrl'].split('8123', 1)[1]] = {
        **{key: round(cat['score'] * 100) for key, cat in report['categories'].items() if key != 'agentic-browsing'},
        'cls': round(audits['cumulative-layout-shift']['numericValue'], 3),
        'bytes': int(audits['total-byte-weight']['numericValue']),
    }
out = {'generatedBy': 'npm run perf && python3 metrics/src/lighthouse_summary.py', 'preset': 'desktop', 'pages': pages}
json.dump(out, open('metrics/data/lighthouse.json', 'w'), indent=1)
print(json.dumps(pages, indent=1))
