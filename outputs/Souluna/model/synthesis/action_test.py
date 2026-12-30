from probes import *
from engine import infer
from mlx_lm import load
from retrieve import retrieve
model,t=load('work/gemma',adapter_path=str(P/'fourth'))
for _,module in model.named_modules():
 if hasattr(module,'lora_a'):module.scale*=.4
for i,case in enumerate(probes()):
 if i not in (2,3,8,9,10,11,12,13,14,17):continue
 d=payload(*case)
 en=case[2]
 clues=d['clues']
 _,angles=retrieve(clues,en,False,False)
 system='In ONE short sentence, give ONE real-world question to ask a specific person to clarify the decision. Use the reflection to choose what to ask. No introduction, no astrology terms, no predictions.' if en else '只写一句话，建议用户去向一个具体的人核实一个细节。根据最后的反思问题决定问什么。用大白话，不写引言、命理术语或预测。'
 prompt=case[0]+'\n'+'\n'.join(case[1])+'\n'+angles[-1]
 print(i,infer(model,t,[dict(role='system',content=system),dict(role='user',content=prompt)]),flush=True)
