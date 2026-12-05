import re,sys
sys.path.insert(0,'/workspace/projects/bible-distill'); from v import get,norm
s=open('page.tsx').read()
bad=0;n=0;unref=[]
for m in re.finditer(r'“([^”]+)”(\s*\(([^)]+)\))?',s):
  q=m[1]; ref=m[3]
  if not ref: unref.append(q); continue
  r=re.split(r'[;,]| from ',ref)[0].strip()
  try: t=norm(get(r))
  except Exception as e: print('REFERR',ref,q[:40]); bad+=1; continue
  n+=1
  for part in q.split('...'):
    if norm(part) not in t: bad+=1; print('XX',r,'|',part[:80]); break
print('bible quotes checked',n,'bad',bad)
print('unreferenced quoted phrases:',unref)
src={'Augustine':'src/aug_serm_mount_b1.txt','Chrysostom':'src/chrys_hom15.txt','Didache':'src/didache.txt','Calvin':'src/calvin_calcom31.ix.xli.txt','Westminster':'src/westminster_oaths.txt','Tolstoy':'src/tolstoy_kingdom.txt','Catechism':'src/ccc_newlaw.txt'}
for m in re.finditer(r'<Quote cite="([^"]+)">([^<]+)</Quote>',s):
  k=[k for k in src if k in m[1]][0]; ok=norm(m[2]) in norm(open(src[k],errors='ignore').read())
  print('OK' if ok else 'XX',k,m[2][:60])
for k,ph in [('Catechism','expressed particularly in the Sermon on the Mount'),('Tolstoy','non-resistance to evil by force')]:
  print('OK' if norm(ph) in norm(open(src[k]).read()) else 'XX',k,ph)
