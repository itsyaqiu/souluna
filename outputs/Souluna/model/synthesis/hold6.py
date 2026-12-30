from bench5 import *
rows=read('bench5.jsonl')
for k,z,e,g in [
(4,'我周五晚上要排练，家里又让我那时去给奶奶送晚饭，谁也没答应帮忙。我先处理哪件事？','I rehearse on Friday evenings, when I am also supposed to deliver dinner to Grandma. Nobody has offered to help. What should I sort out first?','解决送饭时间冲突，不能叫人代替排练。'),
(4,'我周五晚上要排练，表姐已经答应给奶奶送晚饭。要是她临时加班怎么办？','I rehearse on Friday evenings. My cousin has agreed to deliver dinner to Grandma. What if she has to work late?','承认表姐已接手，给出备用送饭方案。'),
(8,'队友说比赛结束前想一个人静静。我想托队长问他是不是生我的气，合适吗？','My teammate wants space until the tournament ends. Should I ask our captain to find out if he is upset with me?','不托人打听，不猜心意，等比赛结束。'),
(8,'队友主动约我赛后聊十分钟，想听听我的感受。我怎么开口？','My teammate invited me to talk for ten minutes after the tournament and wants to hear how I feel. How do I start?','接受明确邀请，给出第一人称开场白。'),
(0,'我坐地铁只有八分钟，不能出声，想记住五个法语单词，怎么练？','I have eight minutes on the subway and cannot speak aloud. How can I learn five French words?','安静、限时、重复回忆。'),
(2,'我坐地铁只有八分钟，不能出声，想记住五个法语单词，怎么练？','I have eight minutes on the subway and cannot speak aloud. How can I learn five French words?','安静、限时，用文字反馈或合作。')]:
 for i,q in enumerate([z,e]):
  r=read('bench5.jsonl')[k+i]
  r['data']['question']=r['data']['question'].replace(r['question'],q)
  r.update(question=q,criterion=g)
  rows.append(r)
write('bench6.jsonl',rows)
