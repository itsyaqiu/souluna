"""Rating file tests. They use a temporary folder and never touch real ratings."""
import json,stat,sys,tempfile
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parent))
from ratings import handle,listing
with tempfile.TemporaryDirectory() as d:
    f=Path(d)/'new/ratings.jsonl'
    row=lambda i='a'*8,**k:dict(dict(id=i,rating='good',question='我的事业怎么样？',answer='比较稳。'),**k)
    assert listing(f)=={'rows':[]}
    assert handle(dict(save=row(birth={'day':'1990-06-15'},lat=39.9,facts=[dict(source='bazi',text='日主壬水',ts=1)])),f)==dict(good=1,bad=0)
    assert '1990-06-15' not in f.read_text() and '39.9' not in f.read_text() and '"ts"' not in f.read_text(),'birth details must never be stored'
    assert stat.S_IMODE(f.stat().st_mode)==0o600
    # Rating the same answer again replaces it. Reasons belong to a bad rating only.
    assert handle(dict(save=row(rating='bad',reasons=['vague','made-up'],better='先说大方向')),f)==dict(good=0,bad=1)
    r=listing(f)['rows'];assert len(r)==1 and r[0]['reasons']==['vague'] and r[0]['better']=='先说大方向'
    assert handle(dict(save=row(rating='good',reasons=['vague'],better='x')),f)==dict(good=1,bad=0)
    assert listing(f)['rows'][0]['reasons']==[] and listing(f)['rows'][0]['better']==''
    for wrong in (row(rating='ok'),row('../../x'),row(answer=''),row(question=None),dict(id='a'*8,rating='good')):
        try:handle(dict(save=wrong),f)
        except (ValueError,TypeError):continue
        raise AssertionError(wrong)
    # A damaged line is skipped when reading and kept when writing.
    f.write_text(f.read_text()+'{half a line\n');handle(dict(save=row('b'*8)),f)
    assert '{half a line' in f.read_text() and [x['id'][0] for x in listing(f)['rows']]==['b','a']
    assert handle(dict(remove='a'*8),f)==dict(good=1,bad=0) and handle(dict(clear=True),f)==dict(good=0,bad=0) and not f.exists()
print('PASS ratings')
