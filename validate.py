#!/usr/bin/env python3
"""Validation du référentiel Bessé-sur-Braye (aucune preuve orpheline requise)."""
import json,re
from pathlib import Path
from datetime import date
from urllib.parse import urlsplit
root=Path(__file__).resolve().parent
def read(name):return json.loads((root/name).read_text(encoding='utf-8'))
def index(seq,name):
    x={i['id']:i for i in seq}
    assert len(x)==len(seq),f'Doublons dans {name}'
    return x
data={k:read('data/'+k+'.json') for k in ('meta','actors','claims','evidence','relations','sources','timeline','content','cards-content','qualification-audit-20261229')}
tx=read('config/taxonomy.json')
a,c,e,r,s,t=[index(data[k],k) for k in ('actors','claims','evidence','relations','sources','timeline')]
m=data['meta']; pid=m['network_center_id']; assert pid in a and a[pid]['categories']==['project']
assert {x['subject_id'] for x in c.values()}==set(a)-{pid} and len(c)==len(a)-1
assert {x['actor_id'] for x in t.values()}==set(a)-{pid} and len(t)==len(c)
assert len({x['url'] for x in s.values()})==len(s)
def valid_date(d):return str(date.fromisoformat(d))==d
def check_sources(ids):assert ids and all(i in s for i in ids),ids
def check_evidence(ids):assert ids and all(i in e for i in ids),ids
for x in a.values():
    assert x['name'] and x['short_name'] and all(i in tx['categories'] for i in x['categories'])
for x in s.values():
    assert urlsplit(x['url']).scheme=='https' and urlsplit(x['url']).netloc
    for f in ('date','collected_at','updated_at'):
        if x.get(f): assert valid_date(x[f]),x
    if x.get('date') and x.get('collected_at'): assert x['date']<=x['collected_at']
for x in e.values():
    check_sources(x['source_ids']); assert x['source_id'] in x['source_ids'] and x['text']
for x in c.values():
    assert x['project_id']==pid and x['value'] in tx['stances'] and x['certainty'] in tx['certainty_levels']
    check_evidence(x['evidence_ids'])
seen=set()
for x in r.values():
    assert x['source_id'] in a and x['target_id'] in a and x['source_id']!=x['target_id']
    assert x['type'] in tx['relation_types'] and x['certainty'] in tx['certainty_levels']
    k=(frozenset((x['source_id'],x['target_id'])),x['type']);assert k not in seen,k;seen.add(k)
    check_evidence(x['evidence_ids'])
claims={x['subject_id']:x for x in c.values()}
for x in t.values():
    assert x['scope'] in ('direct','context','excluded') and x['stance']==claims[x['actor_id']]['value']
    assert x['category'] in {v['id'] for v in tx['timeline']['categories']}
    check_sources(x['source_ids']);check_evidence(x['evidence_ids'])
    assert set(x['source_ids'])<=set(sid for i in x['evidence_ids'] for sid in e[i]['source_ids'])
    assert x['event_type']==tx['timeline']['event_type']
    if x['status']=='confirmed':
        assert x['date_precision']=='day' and valid_date(x['date']) and x['date']<=m['last_updated']
        assert any(x['date'] in (s[i].get('date'),s[i].get('updated_at')) for i in x['source_ids']),x
    else: assert x['status']=='undated' and x['date'] is None
    if x['is_media']:assert x['scope']=='excluded'
for items in (data['content']['milestones'],data['content']['fact_sheet'],data['cards-content']['griefs'],data['cards-content']['vigilance']):
    index(items,'éléments éditoriaux')
    for x in items: 
        check_evidence(x['evidence_ids'])
        if 'source_ids' in x:check_sources(x['source_ids'])
        if 'date' in x: assert valid_date(x['date']) and x['period_precision'] in ('day','month','year') and x['status'] in ('forecast','documented')
audit=data['qualification-audit-20261229']
assert audit['sha256']==m['source_workbook_sha256']
assert {x['excel_row'] for x in audit['review']}==set(range(2,audit['total_rows']+2))
assert all(x['source_id'] in s for x in audit['review'])
for x in audit['review']:check_evidence(x['evidence_ids'])
assert len(s)==audit['total_rows']+len(audit['complementary_sources'])
assert audit['counts']['actors']==len(a)-1 and audit['counts']['relations']==len(r) and audit['counts']['evidence']==len(e)
html=(root/'apps/cards/index.html').read_text(encoding='utf-8')
assert set(re.findall(r'data-tab="([^"]+)"',html))=={'carto','griefs','vigilance','timeline','evolution'}
for mode in ('new','cumulative','stance'):assert f'data-mode="{mode}"' in (root/'assets/js/evolution.js').read_text()
for p in (root/'index.html',root/'apps/cards/index.html',root/'apps/network/index.html'):
    for path in re.findall(r'(?:href|src)="([^"]+)"',p.read_text()):
        if not path.startswith(('http','#')):
            target=(p.parent/path.split('?')[0]).resolve();assert target.exists(),(p,target)
for file in root.glob('data/*.json'): assert not any(k in file.read_text() for k in ('project_fos','project_bethune'))
print(f'VALIDATION OK — {len(a)-1} fiches, {len(r)} relations, {len(e)} preuves, {len(s)} sources, {audit["total_rows"]} lignes, 5 onglets.')
