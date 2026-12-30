"""Reader ratings, kept in one file on this computer. Nothing here sends data anywhere."""
import json,os,re,threading,time
from pathlib import Path
FILE=Path(os.environ.get('SOULUNA_RATINGS') or Path(__file__).resolve().parents[3]/'work/ratings/ratings.jsonl')
REASONS={'off','vague','wrong','chart','hard','stiff'}
lock=threading.Lock()
def parse(line):
    try:
        row=json.loads(line)
        return row if isinstance(row,dict) and row.get('rating') in ('good','bad') and isinstance(row.get('id'),str) else None
    except ValueError:return None
def lines(file):
    return [x for x in file.read_text(encoding='utf8').split('\n') if x.strip()] if file.exists() else []
def write(file,rows):
    """Replace the file in one step, so a crash cannot leave half of it."""
    file.parent.mkdir(parents=True,exist_ok=True)
    new=file.with_suffix('.tmp')
    with os.fdopen(os.open(new,os.O_WRONLY|os.O_CREAT|os.O_TRUNC,0o600),'w',encoding='utf8') as f:
        f.write(''.join(x+'\n' for x in rows));f.flush();os.fsync(f.fileno())
    os.replace(new,file)
def text(value,size,need=False):
    if not isinstance(value,str) or need and not value.strip():raise ValueError()
    return value.strip()[:size]
def clean(d):
    """Keep only the named fields, so birth details cannot slip in with the rest."""
    if not re.fullmatch(r'[\w-]{8,64}',text(d.get('id'),80,True)) or d.get('rating') not in ('good','bad'):raise ValueError()
    bad=d['rating']=='bad'
    return dict(id=d['id'],time=time.strftime('%Y-%m-%d %H:%M'),rating=d['rating'],
        reasons=[x for x in d.get('reasons',[]) if x in REASONS] if bad else [],better=text(d.get('better',''),2000) if bad else '',
        question=text(d.get('question'),600,True),answer=text(d.get('answer'),6000,True),
        history=[dict(q=text(x.get('q',''),300),a=text(x.get('a',''),600)) for x in d.get('history',[])[:3]],
        facts=[{k:text(x[k],500) for k in ('source','text','card') if x.get(k)} for x in d.get('facts',[])[:30]],
        topics=[text(x,30) for x in d.get('topics',[])[:12]],language='en' if d.get('language')=='en' else 'zh',
        engine=text(d.get('engine',''),80),translated=d.get('translated') is True)
def count(rows):
    kinds=[r['rating'] for r in map(parse,rows) if r]
    return dict(good=kinds.count('good'),bad=kinds.count('bad'))
def listing(file=None):
    with lock:return dict(rows=[r for r in map(parse,lines(file or FILE)) if r][::-1])
def handle(data,file=None):
    """{'save':{...}}, {'remove':id} or {'clear':true}. Lines that cannot be read are left alone, except by clear."""
    file=file or FILE
    with lock:
        if data.get('clear') is True:
            if file.exists():file.unlink()
            return dict(good=0,bad=0)
        row=clean(data['save']) if 'save' in data else None
        key=row['id'] if row else text(data['remove'],80,True)
        rows=[x for x in lines(file) if (parse(x) or {}).get('id')!=key]
        if row:rows.append(json.dumps(row,ensure_ascii=False))
        write(file,rows)
        return count(rows)
