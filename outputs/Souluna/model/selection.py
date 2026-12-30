import mlx.core as mx
from topics import choose
def select(model,tok,q,options,en):
 m=choose(q,options,en)
 ids=tok.apply_chat_template(m,tokenize=True,add_generation_prompt=True)
 scores=model(mx.array([ids]))[0,-1]
 a=[tok.encode(v,add_special_tokens=False)[0] for v in 'ABC']
 return int(mx.argmax(scores[mx.array(a)]).item())
