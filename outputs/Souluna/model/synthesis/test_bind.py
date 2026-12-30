from align import bind
for en,a,b,c in [(True,'rest','forest','work'),(False,'休息','共同开销','协作')]:
 rows=[{'text':b},{'text':a},{'text':c},{'text':c}]
 s,ids=bind('user[1] “'+a+'”[99] 「'+c+'」 “invented”',rows,en)
 assert ids=={2} and s.count('[')==1 and '[2]' in s
 s,ids=bind('“'+a+'”',rows[::-1],en)
 assert ids=={3}
 s,ids=bind('“'+a+'”',rows[:1],en)
 assert not ids
print('OK')
