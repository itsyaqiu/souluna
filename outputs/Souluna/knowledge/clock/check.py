"""Writes every change of clock in the time zones of the city lists, from Python's copy of the IANA time zone database.
build.cjs compares the rule in src/clock.js with it and keeps the periods the rule cannot see in src/clock.json."""
import json,datetime as D
from pathlib import Path
from zoneinfo import ZoneInfo
S=Path(__file__).resolve().parents[2]/'src';load=lambda n:json.loads((S/n).read_text(encoding='utf8'))
w,u,c=load('world.json'),load('usa.json'),load('china.json');U=D.timezone.utc
def at(z,s):
 x=D.datetime.fromtimestamp(s,U).astimezone(z);return round(x.utcoffset().total_seconds()/60),round(x.dst().total_seconds()/60)
out={}
for name in sorted(set(w['zones'])|set(u['zones'])|{'Asia/Shanghai'}|{x[2] for x in c['region'] if len(x)>3}):
 z=ZoneInfo(name);step=3*86400;s=int(D.datetime(1901,1,1,tzinfo=U).timestamp());end=int(D.datetime(2038,1,1,tzinfo=U).timestamp());v=at(z,s);rows=[[s,*v]]
 while s<end:
  n=at(z,s+step)
  if n!=v:
   lo,hi=s,s+step
   while hi-lo>60:
    m=(lo+hi)//2
    if at(z,m)==v:lo=m
    else:hi=m
   v=at(z,hi);rows.append([round(hi/60)*60,*v])
  s+=step
 out[name]=rows
print(json.dumps(out))
