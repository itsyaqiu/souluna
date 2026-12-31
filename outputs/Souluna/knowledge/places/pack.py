# Packs the lists for the page: china.json and usa.json.
import json,os
cn=json.load(open('cn_out.json'));us=json.load(open('us_out.json'))
tw=[('台北市','Taipei',25.03,121.57),('新北市','New Taipei',25.01,121.46),('桃园市','Taoyuan',24.99,121.30),('台中市','Taichung',24.15,120.67),('台南市','Tainan',22.99,120.20),('高雄市','Kaohsiung',22.62,120.31),('基隆市','Keelung',25.13,121.74),('新竹市','Hsinchu',24.80,120.97),('新竹县','Hsinchu County',24.83,121.01),('苗栗县','Miaoli',24.56,120.82),('彰化县','Changhua',24.08,120.54),('南投县','Nantou',23.91,120.68),('云林县','Yunlin',23.71,120.54),('嘉义市','Chiayi',23.48,120.45),('嘉义县','Chiayi County',23.46,120.29),('屏东县','Pingtung',22.67,120.49),('宜兰县','Yilan',24.76,121.75),('花莲县','Hualien',23.98,121.60),('台东县','Taitung',22.76,121.14),('澎湖县','Penghu',23.57,119.58),('金门县','Kinmen',24.43,118.32),('连江县（马祖）','Lienchiang (Matsu)',26.16,119.95)]
D=json.load(open('states.json'))
f=lambda x:('%.2f'%x).rstrip('0').rstrip('.')
line=lambda g,deep=0:('>' if deep else '')+'|'.join([g[0],g[1],f(g[2]),f(g[3])])
china=[[p[0],p[1],'\n'.join(l for g in p[2] for l in [line(g),*[line(a,1) for a in g[4]]])] for p in cn]
region=[['香港','Hong Kong','Asia/Hong_Kong','香港|Hong Kong|22.32|114.17'],['澳门','Macau','Asia/Macau','澳门|Macau|22.2|113.55'],['台湾','Taiwan','Asia/Taipei','\n'.join(line(x) for x in tw)]]
fix={'哥伦比亚特区':'华盛顿特区'}
usa=dict(zones=us['zones'],states=[[c,D[c],n,'\n'.join('|'.join([x[0],f(x[1]),f(x[2]),str(x[3]),x[4],str(x[5]//1000) if x[5]>=20000 else '']).rstrip('|') for x in rows)] for c,n,rows in us['states']])
w=lambda n,d:(open(n,'w').write(json.dumps(d,ensure_ascii=False,separators=(',',':'))),print(n,os.path.getsize(n)))
w('china.json',dict(china=china,region=region));w('usa.json',usa)
