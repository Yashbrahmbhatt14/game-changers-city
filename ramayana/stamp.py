#!/usr/bin/env python3
"""Run after ANY change in ramayana/ and before every push:  python3 ramayana/stamp.py
Gives each script, model and sound a tag made from its content, so phones never mix old and new files."""
import hashlib,pathlib,re
D=pathlib.Path(__file__).parent;h=lambda b:hashlib.sha256(b).hexdigest()[:8]
a=h(b''.join(f.name.encode()+f.read_bytes() for d in('audio','models') for f in sorted((D/d).iterdir())))
g=D/'game.js';s,n=re.subn(r"const VER='\?v=\w+'",f"const VER='?v={a}'",g.read_text(encoding='utf8'));assert n==1;g.write_text(s,encoding='utf8')
i=D/'index.html';s,n=re.subn(r'src="([\w.]+\.js)(\?v=\w+)?"',lambda m:f'src="{m[1]}?v={h((D/m[1]).read_bytes())}"',i.read_text(encoding='utf8'));i.write_text(s,encoding='utf8');print(n,'scripts tagged, assets',a)
