"""Check the publicised private Release asset, not a checkout or a local rebuild."""
import hashlib
import json
from pathlib import Path
import subprocess
import sys
from zipfile import ZipFile

TAG = 'production-12-standalone-playtest'
REPO = 'damslegris/PACK-ATTACK-ARENA'
NAME = 'PACK-ATTACK-P12-STANDALONE'
DIGEST = '8bb58180c93d318a3605092c0f40ad38690c111df807d33f69e80fd19a829f5f'
EXPECTED = {'index.html', 'LISEZ-MOI.txt', 'Jeu/matieres.js', 'Jeu/pack-attack.bundle.js',
            'Licences/Kanit-OFL.txt', 'Licences/SpaceMono-OFL.txt', 'Licences/Three-MIT.txt'}

def receive(out):
    if out.resolve().is_relative_to(Path(__file__).resolve().parents[2]):
        raise ValueError('The acceptance player must be outside the repository')
    out.mkdir(parents=True, exist_ok=False)
    info = json.loads(subprocess.check_output(['gh','api',f'repos/{REPO}/releases/tags/{TAG}']))
    assert not info['draft'] and info['target_commitish']=='b80eedfe30a9ba941379ad933d4230989b749664'
    name = NAME + '.zip'
    asset, = [v for v in info['assets'] if v['name']==name]
    assert asset['state']=='uploaded' and asset['digest']=='sha256:'+DIGEST
    subprocess.run(['gh','release','download',TAG,'--repo',REPO,'-p',name,'-D',str(out)],check=True)
    archive = out/name
    assert hashlib.sha256(archive.read_bytes()).hexdigest()==DIGEST
    with ZipFile(archive) as z:
        assert z.testzip() is None and len(z.infolist())==7
        assert set(z.namelist())=={f'{NAME}/{p}' for p in EXPECTED}
        assert sum(i.file_size for i in z.infolist())==42742930
        z.extractall(out)
    print(f'Published asset {asset["id"]}: {archive.stat().st_size} bytes, SHA-256 {DIGEST}, all seven CRCs verified.')

if __name__=='__main__':
    receive(Path(sys.argv[1]))
