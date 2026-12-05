import re,sys
B={'Genesis':'GEN','Exodus':'EXO','Leviticus':'LEV','Numbers':'NUM','Deuteronomy':'DEU','2 Samuel':'2SA','Psalm':'PSA','Psalms':'PSA','Proverbs':'PRO','Isaiah':'ISA','Jeremiah':'JER','Daniel':'DAN','Hosea':'HOS','Micah':'MIC','Jonah':'JON','Zechariah':'ZEC','Malachi':'MAL','Matthew':'MAT','Mark':'MAR','Luke':'LUK','John':'JOH','Acts':'ACT','Romans':'ROM','1 Corinthians':'1CO','Galatians':'GAL','Ephesians':'EPH','Philippians':'PHI','Colossians':'COL','Hebrews':'HEB','James':'JAM','1 Peter':'1PE','1 John':'1JO','Revelation':'REV','Leviticus':'LEV','Ezekiel':'EZE','1 Kings':'1KI','1 Timothy':'1TI'}
V={}
for l in open('/workspace/projects/bible-distill/src/eng-web_vpl.txt',encoding='utf-8'):
  m=re.match(r'(\S+) (\d+):(\d+) (.*)',l.rstrip('\n'))
  if m: V[(m[1],int(m[2]),int(m[3]))]=m[4]
def get(ref):
  m=re.match(r'((?:[1-3] )?[A-Za-z]+) (\d+):(\d+)(?:[-–](?:(\d+):)?(\d+))?$',ref.strip())
  if not m: raise ValueError(ref)
  b=B.get(m[1],m[1]); c=int(m[2]); v1=int(m[3]); c2=int(m[4]) if m[4] else c; v2=int(m[5]) if m[5] else v1
  out=[]; cc,vv=c,v1
  while (cc,vv)<=(c2,v2):
    if (b,cc,vv) in V: out.append(V[(b,cc,vv)]); vv+=1
    else: cc+=1; vv=1
    if cc>c2+1: break
  if not out: raise KeyError(ref)
  return ' '.join(out)
def norm(s): return ' '.join(re.sub(r"[^a-z0-9 ]+",' ',s.lower().replace('’',"'").replace("'",'')).split())
if __name__=='__main__':
  for r in sys.argv[1:]: print(f'[{r}]',get(r))
