from pathlib import Path
from html.parser import HTMLParser
import re, shutil, subprocess, tempfile
root=Path(__file__).resolve().parent
s=(root/'index.html').read_text()
class Check(HTMLParser):
    def __init__(self):super().__init__();self.ids=[]
    def handle_starttag(self,tag,attrs):
        a=dict(attrs)
        if 'id' in a:self.ids.append(a['id'])
c=Check();c.feed(s)
assert len(c.ids)==len(set(c.ids)), 'Duplicate HTML ids'
for source in [s,(root/'motion.js').read_text(),(root/'motion.css').read_text()]:
    for asset in re.findall(r'assets/[^\s\"\'<>`)]+',source):
        if '${' not in asset:assert (root/asset).is_file(),asset
for i,code in enumerate(re.findall(r'<script>(.*?)</script>',s,re.S)):
    with tempfile.NamedTemporaryFile(suffix='.js',mode='w') as f:
        f.write(code);f.flush();subprocess.run(['node','--check',f.name],check=True,capture_output=True)
subprocess.run(['node','--check',str(root/'motion.js')],check=True)
for route in ['huihang','wugong','changchuanbi','ebc','kanas','wusun']:assert f'id:"{route}"' in s
out=root/'dist';out.mkdir(exist_ok=True)
for name in ['index.html','motion.css','motion.js','archives.js']:shutil.copy2(root/name,out/name)
shutil.copytree(root/'assets',out/'assets',dirs_exist_ok=True)
shutil.copytree(root/'vendor',out/'vendor',dirs_exist_ok=True)
print('Build OK: inline and external JavaScript, unique HTML IDs, local assets and gallery route IDs verified.')
