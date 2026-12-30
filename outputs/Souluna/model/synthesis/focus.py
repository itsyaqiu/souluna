import re
from pathlib import Path
P=Path(__file__).parent
def focus(msgs,q,prior,clues,en,boundary,attempt,follow=False,again=False):
 system=msgs[0]['content']
 user=msgs[-1]['content'].split('\nOnly answer this situation:' if en else '\n只回答这一件事：')[0]
 if boundary:
  system+=(' Explicit refusal takes priority. Do not speculate about either person.' if en else '对方拒绝联系时，明确说不要联系。只谈用户自己的感受，不要谈对方心理。')
 examples=[]
 if __package__:from .retrieve import retrieve
 else:from retrieve import retrieve
 shots,_=retrieve(clues,en,boundary,attempt)
 for ex in shots:
  examples.extend([dict(role='user',content='\n'.join(ex[:-1])),dict(role='assistant',content=ex[-1])])
 single=len({c['source'] for c in clues})<2
 user+=('\nUse the exact quoted words above. Explain the tradeoff in this case. End with a concrete action that combines the card theme with the constraint and chart. Use only the facts in the last user turn. Do not commit the user to a decision. Give a practical check before committing. Address this real constraint directly: ' if en else ('\n引用上面带引号的原文来解释。' if single else '\n保留两处以上带引号的原文，联系起来解释。')+'最后一步要说明具体找谁核实什么，或者如何安排，体现最后一条线索的特点。只回应这个人已经说出的情况，已解决的事不要再建议，说明现在该怎么做：')+prior+' '+q
 # Resolved constraints and explicit priorities take precedence over reflective prompts.
 priority=re.search(r'我最(?:在意|想|关心|担心)|首要|优先考虑|my priority|most important|care most|what matters most',q,re.I)
 settled=re.search(r'已[经付有]|有人能|能来换班|答应了|落实了|安排好了|already|covered|prepaid|arranged|has agreed|have a helper',q,re.I)
 if settled and not priority and not boundary and not en:
  user+=('\nWhat is already settled? Explain how that changes your practical advice. Focus on the remaining issue, do not repeat completed steps. ' if en else '\n先点明已经落实的安排，把它当作已知条件。建议要说清楚有了这个安排，剩下具体哪件事需要协调。')+q
 if again:
  user+=('\nYour earlier advice has been given. Offer a different next step that the user has not heard yet.' if en else '\n之前的建议已经说过了。这次换一个用户还没听过的下一步，不要重复原来的说法。')
 if attempt and not follow:
  card=[re.search('[「“](.+?)[」”]',l) for l in user.split('\n') if l.startswith(('牌面 · ','Tarot · '))]
  if card and card[-1]:user+=('\nYou must quote the card phrase “'+card[-1][1]+'” exactly.' if en else '\n这次一定要原样引用牌面的「'+card[-1][1]+'」。')
 if follow:
  user+=('\nThis is a follow-up. Respond to what the user just said first, then give the next step. ' if en else '\n这是追问。先回应用户刚说的新情况，再说下一步。')+q
 system+=(' End with advice by default. Ask one question only if you cannot advise without the answer. Never ask about something the user already told you and never repeat an earlier question.' if en else '默认用建议收尾。只有缺了某个信息就没法给建议时，才在最后问一个具体问题。用户已经说过的事不要再问，之前问过的问题也不要重复。')
 return [dict(role='system',content=system)]+examples+[dict(role='user',content=user)]
