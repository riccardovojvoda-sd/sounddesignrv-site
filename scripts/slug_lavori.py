"""Corrispondenza nome del lavoro -> pagina progetto, per le pagine di servizio.
Usata da genera-pagine-servizio.py (a ogni rigenerazione) e applicabile ai json gia' scritti."""

NOME_A_SLUG = {
    'Iso Rivolta Chronicles': 'iso-rivolta-chronicles',
    'An Italian Garage, The Iso Rivolta Chronicles': 'iso-rivolta-chronicles',
    'Hotel Turismo': 'hotel-turismo',
    'Popenguine': 'popenguine',
    'Emmegi Zincature': 'emmegi-zincature',
    'Savio': 'savio',
    'Casa della Comunità': 'casa-della-comunita',
    'Mediaprofili': 'mediaprofili',
}


def applica(lavori):
    """Mette lo slug, toglie il link esterno e accorpa le voci FCA Heritage in una."""
    out, fca = [], None
    for w in lavori:
        if w['nome'].startswith('FCA Heritage'):
            if fca is None:
                fca = {'nome': 'FCA Heritage', 'ruolo': '', 'slug': 'fca-heritage', 'url': '', '_r': []}
                out.append(fca)
            if w['ruolo'] not in fca['_r']:
                fca['_r'].append(w['ruolo'])
            continue
        if w['nome'] in NOME_A_SLUG:
            w['slug'], w['url'] = NOME_A_SLUG[w['nome']], ''
        out.append(w)
    if fca is not None:
        fca['ruolo'] = 'Presa diretta in sette video. Per Piero Pelù e Miki Biasion anche interviste registrate sul posto, musica originale, montaggio audio e mix.'
        del fca['_r']
    return out
