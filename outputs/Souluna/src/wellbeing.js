export const wellbeing={
 id:'guide.wellbeing',domain:'dialogue',topic:'wellbeing',
 title:'身心健康 · 作息与压力',title_en:'Wellbeing · Routines and stress',
 aliases:['健康','作息','休息','压力'],aliases_en:['wellness','wellbeing','health','rest','stress'],
 questions:[['想在忙碌的日子里留点时间休息，我可以从哪里开始？','How can I make room for rest on busy days?']],
 text:'回想最近一个特别忙的日子。你原本想休息的那段时间，最后用来做了什么？先挑一件可以推迟或分担的事，试着留出一小段不被打扰的时间。这里讨论日常安排和感受，不用命盘或塔罗判断疾病。',
 text_en:'Think of a particularly busy day. What took the time you meant to spend resting? Choose one task to postpone or share, then try protecting a short, uninterrupted break. This is a reflection on routines and feelings. Charts and cards cannot diagnose illness.'
}
// Violence and self-harm get fixed safety advice. No cards, charts or model.
export function wellbeingMode(q){
 if(/自杀|自残|不想活|活不下去|轻生|(?:真的|好|很)?想死(?![你他她我了])|suicid|kill myself|self.harm|want to die|end my life/i.test(q))return 'crisis'
 if(/(?:打|揍|踢|掐|推)(?:了|过|伤了?)?我(?!.{0,2}(?:电话|手机|微信|视频))|家暴|动手打|威胁我|跟踪我|强迫我|(?:hits?|beats?|chok\w+|slapp?\w*|punch\w*|kick\w*|threaten\w*|stalk\w*|abus\w+) me\b|domestic violence|abusive/i.test(q))return 'danger'
 if(/疾病|患病|诊断|病情|癌症|用药|停药|治病|得病|生病|寿命|diagnos|medication|disease|illness|cancer|lifespan/i.test(q))return 'limit'
 if(wellbeing.questions[0].includes(q)||/健康|作息|睡眠|休息|wellbeing|well-being|\bhealth\b|sleep|burnout/i.test(q))return 'reflect'
 return ''
}
export function localReflection(m,{t,esc,proof}){
 if(m.wellness==='danger')return '<small>'+t('先保证安全 · 没有使用命盘或抽牌','Safety first · No chart or cards used')+'</small><p class="answer">'+t('这不是你的错，也不需要占卜来判断。现在先离开对方，去亲友家或人多的地方。有危险就马上打 110，受了伤打 120 或去医院。','This is not your fault, and it is not a question for a reading. Get away from them first, to someone you trust or a public place. If you are in danger, call your local emergency number now.')+'</p><p class="answer">'+t('拍下伤处和现场，留好聊天记录和就诊记录。可以打妇女维权热线 12338 或法律援助 12348，问怎么申请人身安全保护令。先别一个人回去谈。','Take photos of injuries, and keep messages and medical records. A domestic violence helpline or legal aid service can explain protection orders. Do not go back alone to talk.')+'</p>'
 if(m.wellness==='crisis')return '<small>'+t('先陪着你 · 没有使用命盘或抽牌','You matter · No chart or cards used')+'</small><p class="answer">'+t('谢谢你说出来，这一定很难受。请现在就联系一个信得过的人，让他陪着你，先离可能伤到自己的东西远一点。','Thank you for saying it. This sounds very painful. Please contact someone you trust right now, ask them to stay with you, and move away from anything you could use to hurt yourself.')+'</p><p class="answer">'+t('可以打全国心理援助热线 12356。如果觉得马上会伤害自己，请打 120 或 110，或者去最近的急诊。','Call a crisis line in your country. In the US you can call or text 988. If you might act on it now, call your local emergency number or go to the nearest emergency room.')+'</p>'
 const limit=m.wellness==='limit'
 const answer=limit?t('我不能用牌面或命盘判断疾病、寿命或用药。若有健康方面的担忧，请向医疗专业人士咨询。','I can’t use cards or charts to assess illness, lifespan or medication. Please discuss health concerns with a medical professional.'):t(wellbeing.text,wellbeing.text_en)
 return '<small>'+t('身心健康 · 本地参考','Wellbeing · Local guidance')+'</small><p class="answer">'+esc(answer)+'</p>'+proof({facts:[t('仅参考你的问题，没有使用命盘或抽牌。','Only your question was used. No chart or cards were consulted.')],why:[t('日常安排可以对照实际经历，牌面和命盘不能提供医学依据。','You can check routines against your own experience. Cards and charts are not medical evidence.')],refs:[wellbeing.id],caution:t('仅供自我观察。','For personal reflection only.')})
}
