import re
src=open('/home/claude/aa/fleet80.py').read()
ns={m[1]:eval('('+m[2]+')') for m in re.finditer(r"(\w+)=E\(([^()]*)\)",src)}
F_,H_,A_,S_,L_,G_='Front','Heck','Allrad','Straße','Semi-Slick','Gelände'
ns.update(F_=F_,H_=H_,A_=A_,S_=S_,L_=L_,G_=G_,E=lambda *a:a); out=[]
q=lambda x:"'"+x.replace("'","’")+"'"
for l in src.split('\n'):
    if not l.startswith("car('"): continue
    m=re.match(r"car\(('\w+',(?:'[^']*'|\"[^\"]*\"),'[^']*',\d+,\d,\w+,\w+,[\d.]+,[\d.]+,[\d.]+,\d+)",l); h=eval('('+m[1]+')',ns); s=re.search(r"sp=(E\([^()]*\)|\w+)",l); s=eval(s[1],ns) if s else None
    id,ort,name,bj,st,an,re_,ps,sec,v,ha=h
    out.append(f"  A({q(id)}, {q(ort)}, {q(name)}, {bj}, {st}, {q(an)}, {q(re_)}, [{ps}, {sec:g}, {v}], {ha}"+(f", [{q(s[0])}, {q(s[1])}, {q(s[2])}, {s[3]}, {q(s[4])}]" if s else '')+"),")
print(len(out))
p='/home/claude/p5gv5yshgj-hub.github.io/asphalt-asse/daten.js'; d=open(p).read()
d=d.replace("const ausTempo = v => Math.round(60 + 39 * (v - 137) / 213), ausSprint = s => Math.round(60 + 39 * Math.log(19 / s) / Math.log(19 / 2.8));","const im = x => Math.max(60, Math.min(99, Math.round(x))), ausTempo = v => im(60 + 39 * (v - 137) / 213), ausSprint = s => im(60 + 39 * Math.log(19 / s) / Math.log(19 / 2.8));")
d=d.replace("'Heck', 'Straße', [94, 95, 97]","'Heck', 'Straße', [97, 98, 99]")
i=d.index("  E('wolfram71'"); d=d[:i]+'\n'.join(out)+'\n'+d[i:]
open(p,'w').write(d)
