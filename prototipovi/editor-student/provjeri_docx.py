"""Provjera serijalizacije. Pokreni nakon node checks.cjs dist provjera.docx."""
from pathlib import Path
import sys
import zipfile
import posixpath
from xml.etree import ElementTree as ET

file = Path(sys.argv[1] if len(sys.argv)>1 else 'provjera.docx')
w = '{http://schemas.openxmlformats.org/wordprocessingml/2006/main}'
with zipfile.ZipFile(file) as z:
    assert z.testzip() is None
    paths = set(z.namelist())
    for name in paths:
        if name.endswith(('.rels', '.xml')):
            root = ET.fromstring(z.read(name))
            if name.endswith('.rels'):
                for rel in root:
                    if rel.attrib.get('TargetMode')!='External':
                        target = posixpath.normpath(posixpath.join(posixpath.dirname(posixpath.dirname(name)),rel.attrib['Target']))
                        assert target in paths, (name, target)
    doc = ET.fromstring(z.read('word/document.xml'))
    text = ''.join(el.text or '' for el in doc.iter(w+'t'))
    assert 'Čćžšđ i znakovi < & >' in text
    assert len(list(doc.iter(w+'tc'))) == 4 and len(list(doc.iter(w+'drawing'))) == 1
    assert next(doc.iter(w+'footnoteReference')).attrib[w+'id']=='1'
    notes=ET.fromstring(z.read('word/footnotes.xml'))
    assert 'Tekst fusnote čćžšđ & <test>' in ''.join(notes.itertext())
    assert 'PAGE' in z.read('word/footer1.xml').decode()
    assert next(doc.iter(w+'spacing')).attrib[w+'line']=='360'
    assert next(doc.iter(w+'pgSz')).attrib[w+'w']=='11906'
    styles = ET.fromstring(z.read('word/styles.xml'))
    assert next(styles.iter(w+'rFonts')).attrib[w+'ascii']=='Times New Roman'
    assert next(styles.iter(w+'sz')).attrib[w+'val']=='24'
    assert 'word/media/slika1.png' in paths
    print('OK · DOCX, veze, stilovi, hrvatski znakovi, tablica, slika, fusnota i broj stranice')

