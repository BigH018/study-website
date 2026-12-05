"""Apply reviewer findings for case steps ("CASE-00N:sK" ids), stamp `reviewed` on fully reviewed cases,
and add a section to docs/review-log.md. Run from repo root:
  python apply_case_review.py <date> <findings.json>...   (only entries whose id contains ':' are used)"""
import json, re, sys
date, files = sys.argv[1], sys.argv[2:]
findings = [f for p in files for f in json.load(open(p, encoding='utf-8')) if ':' in f['id']]

def set_path(obj, field, value):
    parts = re.findall(r'[^.\[\]]+', field)
    cur = obj
    for k in parts[:-1]:
        cur = cur[int(k)] if isinstance(cur, list) else cur[k]
    last = parts[-1]
    if isinstance(cur, list): cur[int(last)] = value
    else:
        if last not in cur: raise KeyError(f'{field} not found')
        cur[last] = value

cases, rows = {}, []
for f in findings:
    cid, sid = f['id'].split(':')
    path = f'src/data/cases/{cid.lower()}.json'
    c = cases.setdefault(cid, (path, json.load(open(path, encoding='utf-8')), set()))
    step = next(s for s in c[1]['steps'] if s['id'] == sid)
    c[2].add(sid)
    if f['verdict'] == 'fix':
        for fx in f['fix'] or []: set_path(step, fx['field'], fx['new'])
        change = '; '.join(f"`{fx['field']}` → {json.dumps(fx['new'], ensure_ascii=False)}" for fx in f['fix'] or [])
        rows.append(f"| {f['id']} | fix | {f.get('severity') or '—'} | {f.get('problem') or ''} | {change} | {f.get('basis') or ''} |")
    elif f['verdict'] == 'delete':
        c[1]['steps'] = [s for s in c[1]['steps'] if s['id'] != sid]
        rows.append(f"| {f['id']} | delete | {f.get('severity') or '—'} | {f.get('problem') or ''} | step removed | {f.get('basis') or ''} |")

stamped = []
for cid, (path, data, seen) in cases.items():
    if {s['id'] for s in data['steps']} <= seen:
        data['reviewed'] = date; stamped.append(cid)
    open(path, 'w', encoding='utf-8', newline='\n').write(json.dumps(data, indent=2, ensure_ascii=False) + '\n')

n = len(findings); nfix = sum(f['verdict'] == 'fix' for f in findings); ndel = sum(f['verdict'] == 'delete' for f in findings)
entry = (f"## {date} — Stage 4 pass: intraop case walkthroughs\n\n"
         f"Reviewed {n} case steps: **{n - nfix - ndel} passed, {nfix} fixed, {ndel} deleted**. Stamped `reviewed: {date}`: {', '.join(stamped) or 'none'}.\n\n"
         "| Item ID | Action | Severity | Problem found | Change made | Reference checked |\n|---|---|---|---|---|---|\n"
         + ('\n'.join(rows) if rows else '| — | all passed | — | — | — | — |') + '\n')
log = open('docs/review-log.md', encoding='utf-8').read()
at = log.index('---\n') + 4
log = log[:at] + '\n' + entry + '\n' + log[at:].lstrip('\n')
open('docs/review-log.md', 'w', encoding='utf-8', newline='\n').write(log)
print(f'{n} steps, {nfix} fixed, {ndel} deleted; stamped {stamped}')
