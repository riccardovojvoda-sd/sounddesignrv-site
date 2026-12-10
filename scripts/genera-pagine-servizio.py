import json, re, os, glob, unicodedata, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import slug_lavori
W = '/Users/riccardovojvoda/sdrv-pagine-servizio'
TSV = '/private/tmp/claude-501/s/642530928130/scratchpad/doc.tsv'
righe = [l.split('\t', 2) for l in open(TSV).read().split('\n')]
righe = [(a, b == '1', c) for a, b, c in righe]
slugs_prog = {os.path.basename(f)[:-3] for f in glob.glob(W + '/src/progetti/*.md')}
EMMEGI = 'https://youtu.be/vEH0sYZ8MPo'

def slugify(s):
    s = unicodedata.normalize('NFKD', s).encode('ascii', 'ignore').decode().lower()
    return re.sub(r'[^a-z0-9]+', '-', s).strip('-')

# pagine: da H1 che segue una riga "Indirizzo:"
pagine = []
for i, (st, b, t) in enumerate(righe):
    if st == 'HEADING_1' and i + 1 < len(righe) and righe[i + 1][2].startswith('Indirizzo:'):
        pagine.append(i)
pagine.append(len(righe))
avvisi = []
TEMI = ['flax', 'apricot', 'verdigris']
dati = {}
for n in range(len(pagine) - 1):
    blocco = righe[pagine[n]:pagine[n + 1]]
    # taglia la sezione "Pagina Servizi" / "Pagine nuove" che non è di una pagina
    out = []
    for r in blocco:
        if r[0] == 'HEADING_1' and r is not blocco[0]:
            break
        out.append(r)
    blocco = out
    d = {'titolo': blocco[0][2]}
    k = 1
    pre = []
    while k < len(blocco) and blocco[k][0] != 'HEADING_2':
        st, b, t = blocco[k]
        if t.startswith('Indirizzo:'):
            d['indirizzo'] = t.split(':', 1)[1].strip().replace('sounddesignrv.com', '').rstrip('/')
        elif t.startswith('Titolo su Google:'):
            d['titolo_seo'] = t.split(':', 1)[1].strip()
        elif t.startswith('Descrizione su Google:'):
            d['descrizione_seo'] = t.split(':', 1)[1].strip()
        elif t.strip():
            pre.append(t)
        k += 1
    if len(pre) != 1:
        avvisi.append((d['titolo'], 'sottotitolo: %d paragrafi' % len(pre)))
    d['sottotitolo'] = pre[0] if pre else ''
    d['permalink'] = d['indirizzo'] + '/'
    d['chiave'] = 'servizio-' + d['indirizzo'].rstrip('/').split('/')[-1]
    d['testaTema'] = TEMI[n % 3]
    sez = {}
    cur = None
    for st, b, t in blocco[k:]:
        if st == 'HEADING_2':
            cur = t
            sez[cur] = []
        elif t.strip():
            sez[cur].append((st, b, t))
    for h, items in sez.items():
        if h == 'Cosa comprende':
            d['comprende'] = []
            for st, b, t in items:
                if ': ' not in t:
                    avvisi.append((d['titolo'], 'comprende senza due punti: ' + t[:40]))
                    d['comprende'].append({'t': '', 'd': t})
                else:
                    a, c = t.split(': ', 1)
                    d['comprende'].append({'t': a, 'd': c})
        elif h == 'Lavori':
            d['lavori'] = []
            for st, b, t in items:
                m = re.search(r'\s*(https?://\S+)\s*$', t)
                url = m.group(1) if m else ''
                if m:
                    t = t[:m.start()]
                nome, ruolo = t.split(': ', 1) if ': ' in t else (t, '')
                slug = ''
                mm = re.search(r'sounddesignrv\.com/progetti/([^/]+)/', url)
                if mm and mm.group(1) in slugs_prog:
                    slug, url = mm.group(1), ''
                elif mm:
                    avvisi.append((d['titolo'], 'progetto non esistente: ' + url))
                else:
                    c1 = slugify(nome)
                    cand = [s for s in slugs_prog if s == c1 or s == slugify(nome.split(',')[0])]
                    if not cand:
                        # il nome del Doc coincide col nome di brand+titolo? prova per inclusione
                        cand = [s for s in slugs_prog if c1.startswith(s) or s.startswith(c1)]
                    if len(cand) == 1:
                        slug = cand[0]
                    elif len(cand) > 1:
                        avvisi.append((d['titolo'], 'lavoro ambiguo: ' + nome + str(cand)))
                if 'Emmegi' in nome and not url and not slug:
                    url = EMMEGI
                if not slug and not url:
                    avvisi.append((d['titolo'], 'lavoro senza link: ' + nome))
                d['lavori'].append({'nome': nome, 'ruolo': ruolo, 'slug': slug, 'url': url})
            d['lavori'] = slug_lavori.applica(d['lavori'])
        elif h == 'Il kit':
            d['kit'] = [t for st, b, t in items]
        elif h == 'Cosa ricevi':
            d['consegne'] = [t for st, b, t in items]
        elif h.startswith('Come si lavora'):
            d['titoloPassi'] = h
            hasb = any(b for st, b, t in items)
            passi, note = [], []
            for st, b, t in items:
                if hasb and not b:
                    note.append(t)
                elif (not hasb) and re.match(r'(Tempi|I tempi)', t):
                    note.append(t)
                else:
                    passi.append(t)
            d['passi'] = passi
            d['note'] = note
        elif h == 'Domande frequenti':
            dom = []
            if any(st == 'HEADING_3' for st, b, t in items):
                for st, b, t in items:
                    if st == 'HEADING_3':
                        dom.append({'domanda': t, 'risposta': []})
                    else:
                        dom[-1]['risposta'].append(t)
            else:
                for st, b, t in items:
                    if t.endswith('?'):
                        dom.append({'domanda': t, 'risposta': []})
                    else:
                        dom[-1]['risposta'].append(t)
            for q in dom:
                if not q['risposta']:
                    avvisi.append((d['titolo'], 'domanda senza risposta: ' + q['domanda']))
            d['domande'] = dom
        else:
            avvisi.append((d['titolo'], 'sezione non gestita: ' + h))
    for key in ['titolo_seo', 'descrizione_seo', 'comprende', 'lavori', 'consegne', 'passi', 'domande']:
        if not d.get(key):
            avvisi.append((d['titolo'], 'manca ' + key))
    dati[d['indirizzo'].rstrip('/').split('/')[-1]] = d

os.makedirs(W + '/src/pagine-servizio', exist_ok=True)
for slug, d in dati.items():
    open(f'{W}/src/pagine-servizio/{slug}.json', 'w').write(json.dumps(d, ensure_ascii=False, indent=1))
    open(f'{W}/src/pagine-servizio/{slug}.njk', 'w').write('---\nlayout: layouts/servizio.njk\n---\n')
# elenco per il layout (altri servizi) e per la pagina Servizi
elenco = [{'slug': s, 'titolo': d['titolo'], 'url': d['permalink']} for s, d in dati.items()]
open(W + '/src/_data/serviziElenco.json', 'w').write(json.dumps(elenco, ensure_ascii=False, indent=1))
print(len(dati), 'pagine')
for a in avvisi:
    print('AVVISO', a)
for s, d in dati.items():
    print(d['permalink'], len(d['comprende']), len(d['lavori']), len(d['passi']), len(d['note']), len(d['domande']),
          [l['slug'] or ('yt' if l['url'] else '-') for l in d['lavori']])
