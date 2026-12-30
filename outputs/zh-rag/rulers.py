"""Read an existing tropical chart. Input longitudes are absolute degrees [0,360)."""
import math,json,sys
SIGNS='Aries Taurus Gemini Cancer Leo Virgo Libra Scorpio Sagittarius Capricorn Aquarius Pisces'.split()
CN='白羊 金牛 双子 巨蟹 狮子 处女 天秤 天蝎 射手 摩羯 水瓶 双鱼'.split()
TRAD='Mars Venus Mercury Moon Sun Mercury Venus Mars Jupiter Saturn Saturn Jupiter'.split()
MOD=TRAD[:7]+['Pluto','Jupiter','Saturn','Uranus','Neptune']
ZH=dict(zip('Sun Moon Mercury Venus Mars Jupiter Saturn Uranus Neptune Pluto'.split(),'太阳 月亮 水星 金星 火星 木星 土星 天王星 海王星 冥王星'.split()))
def degree(x):
    if type(x) not in (int,float) or not math.isfinite(x) or not 0<=x<360:
        raise ValueError('Expected longitude in [0,360)')
    return x
def read_chart(chart):
    mode=chart['rulership']
    rulers={'traditional':TRAD,'modern':MOD}[mode]
    system=chart['house_system']
    if system=='whole_sign':
        base=int(degree(chart['asc'])//30)
        cusps=[(base+i)%12*30 for i in range(12)]
    elif system=='provided_cusps':
        cusps=[degree(c) for c in chart['cusps']]
        if len(cusps)!=12 or len(set(cusps))!=12 or sum(cusps[i]<cusps[i-1] for i in range(12))!=1:
            raise ValueError('Expected 12 distinct cusps in zodiac order')
    else:raise ValueError(system)
    out=[]
    for i,c in enumerate(cusps):
        s=int(c//30)
        r=rulers[s]
        row=dict(house=i+1,cusp=c,sign=SIGNS[s],sign_zh=CN[s]+'座',ruler=r,ruler_zh=ZH[r],rulership=mode,house_system=system)
        pos=chart['planets'].get(r)
        if pos is not None:
            pos=degree(pos)
            j=int(pos//30)
            h=max(range(12),key=lambda k: -((pos-cusps[k])%360))+1
            row.update(longitude=pos,degree_in_sign=pos%30,ruler_sign=SIGNS[j],ruler_sign_zh=CN[j]+'座',ruler_house=h)
        else:row.update(ruler_house=None,warning='Missing longitude / 缺少星体黄经')
        out.append(row)
    return out
if __name__=='__main__':
    with open(sys.argv[1],encoding='utf8') as f:print(json.dumps(read_chart(json.load(f)),ensure_ascii=False,indent=2))
