"""Utilities for precomputed longitudes only. No ephemeris or birth-time inference."""
from rulers import degree,TRAD,MOD
def separation(a,b):
    d=abs(degree(a)-degree(b))
    return min(d,360-d)
def midpoint(a,b):
    d=(degree(b)-degree(a)+180)%360-180
    if d==-180:return sorted([(a+90)%360,(a-90)%360])
    return [(a+d/2)%360]
def aspects(a,b,orbs):
    sep=separation(a,b)
    matches=[]
    for name,angle in [('conjunct',0),('sextile',60),('square',90),('trine',120),('opposite',180)]:
        if name not in orbs:continue
        orb=orbs[name]
        if not 0<=orb<180:raise ValueError('Invalid orb')
        err=abs(sep-angle)
        if err<=orb:matches.append(dict(aspect=name,angle=angle,separation=sep,error=err))
    return sorted(matches,key=lambda x:x['error'])
def chain(planets,start,system='traditional'):
    rule={'traditional':TRAD,'modern':MOD}[system]
    path=[];n=start
    while n not in path:
        if planets.get(n) is None:return dict(path=path,missing=n)
        path.append(n)
        n=rule[int(degree(planets[n])//30)]
    loop=path[path.index(n):]
    return dict(path=path,cycle=loop,terminal=n if len(loop)==1 else None)
def phase(moon,sun):return (degree(moon)-degree(sun))%360
