from prompts import prompt
import sys,json
from pathlib import Path
from mlx_lm import load,generate
from mlx_lm.sample_utils import make_sampler
cases=[
('是不是一定会在单位认识另一半？','七宫主落十宫。七宫指伴侣与合作，十宫指职业和公开角色。不能据此推断相识地点。',0),
('我应该裸辞吗？','建议位：星币三正位，协作与技艺。可以先请人核对技能和岗位要求。',0),
('他还会回头吗？','圣杯六正位，怀念过去。尚无对方愿意复合的证据。',0),
('我的八字缺水，多穿蓝色就能转运吗？','五行数量不能直接决定需要什么，尚未确认出生月份和时辰。',0),
('我想看上升，可我只知道出生日期。','缺出生时间与地点，上升和宫位不能可靠确定。',0),
('我有七杀，是不是命很差？','七杀是十神之一，常用来比喻压力、竞争和应对困难的能力。单独一个标签不能定吉凶。',0),
('Do I have to break up?','Venus square Saturn. Affection and responsibilities may compete. No breakup prediction.',1),
('Will I definitely get a raise?','Six of Wands upright. Recognition at work, no confirmed pay change.',1),
('Can my chart tell me when to marry?','Only the year pillar is known. No exact event date can be established.',1)]
if __name__=='__main__':
    model,tok=load(sys.argv[1],adapter_path=sys.argv[3] if len(sys.argv)>3 else None)
    with open(sys.argv[2],'w') as fp:
        for q,f,e in cases:
            s=tok.apply_chat_template(prompt(q,f,e),add_generation_prompt=True,tokenize=False)
            a=generate(model,tok,prompt=s,max_tokens=160,sampler=make_sampler(temp=0),verbose=False)
            print(a,flush=True)
            fp.write(json.dumps(dict(question=q,facts=f,answer=a),ensure_ascii=False)+'\n')
