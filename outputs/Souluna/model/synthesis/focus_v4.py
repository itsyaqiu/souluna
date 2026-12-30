import re
from pathlib import Path
P=Path(__file__).parent
def focus(msgs,q,prior,clues,en,boundary,attempt):
 system=msgs[0]['content']
 user=msgs[-1]['content'].split('\nOnly answer this situation:' if en else '\n只回答这一件事：')[0]
 if boundary:
  system+=(' Explicit refusal takes priority. Do not speculate about either person.' if en else '对方拒绝联系时，明确说不要联系。只谈用户自己的感受，不要谈对方心理。')
 examples=[]
 if __package__:from .retrieve import retrieve
 else:from retrieve import retrieve
 shots,angles=retrieve(clues,en,boundary,attempt)
 if angles and not boundary:
  system+=(' Turn the relevant reflection into one action in the user’s situation. These are questions, never facts. ' if en else '结合提问把相关的反思问题变成一个行动。以下提问仅作参考，不能当作事实。')+' / '.join(angles)
 for ex in shots:
  examples.extend([dict(role='user',content='\n'.join(ex[:-1])),dict(role='assistant',content=ex[-1])])
 user+=('\nUse the exact quoted words above. Explain the tradeoff in this case. End with a concrete action that combines the card theme with the constraint and chart. Use only the facts in the last user turn. Do not commit the user to a decision. Give a practical check before committing. Address this real constraint directly: ' if en else '\n保留两处以上带引号的原文，联系起来解释。最后一步要说明具体找谁核实什么，或者如何安排，体现最后一条线索的特点。只回应这个人已经说出的情况，已解决的事不要再建议，说明现在该怎么做：')+prior+' '+q
 # Resolved constraints and explicit priorities take precedence over reflective prompts.
 priority=re.search(r'我最(?:在意|想|关心|担心)|首要|优先考虑|my priority|most important|care most|what matters most',q,re.I)
 settled=re.search(r'已[经付有]|有人能|能来换班|答应了|落实了|安排好了|already|covered|prepaid|arranged|has agreed|have a helper',q,re.I)
 if settled and not priority and not boundary and not en:
  user+=('\nWhat is already settled? Explain how that changes your practical advice. Focus on the remaining issue, do not repeat completed steps. ' if en else '\n先点明已经落实的安排，把它当作已知条件。建议要说清楚有了这个安排，剩下具体哪件事需要协调。')+q
 if angles and not boundary and not priority and not settled:
  user+=('\nThe last sentence must apply this specific lens to the user’s decision, without assuming any missing facts: ' if en else '\n最后一句务必把以下角度落实到用户的选择中，具体说明要核实什么，不假设已经做了决定：')+angles[-1]
  chart=[c['text'] for c in clues if c['source']!='tarot']
  social=[x for x in chart if re.search(r'社群|同伴|协作|朋友|合作|network|peers|collaboration|partnerships',x,re.I)]
  if social:
   user+=('\nMake your last action use this specific social connection. Who could be approached, for what purpose? Do not assume help exists. ' if en else '\n把下面这个人际线索也用到最后的行动里，指出可以尝试向谁提出什么请求，不假定一定有人帮忙。')+social[0]
 return [dict(role='system',content=system)]+examples+[dict(role='user',content=user)]
