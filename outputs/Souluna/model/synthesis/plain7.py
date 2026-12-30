def focus(msgs,q,prior,clues,en,boundary,attempt):
 system=msgs[0]['content']
 if en:
  system+=' Answer the question directly in the first sentence. If asked for a placement, name the planet and house exactly. Treat symbols as reflections, not evidence of feelings, identities or future events. Say clearly what cannot be inferred. Weave a short exact quote from EACH provided source into the answer. End with one specific question or action that reflects this particular combination. Never invent a missing fact.'
 else:
  system+=' 第一句直接回答问题。问落宫时说清星名和宫位。象征只能用来反思，不能证明别人的心意、身份或未来事件，明确说明推断的局限。每一类给出的资料都要用引号摘取一小段原文并串起来讲清理由。最后给一句可以直接问出口的话或一个贴合这组线索的行动。不编造缺少的事实。'
 if attempt:system+=(' Check each quote against its source.' if en else '逐一核对每处引文。')
 return [dict(role='system',content=system),msgs[-1]]
