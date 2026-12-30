export const wellbeing={
 id:'guide.wellbeing',domain:'dialogue',topic:'wellbeing',
 title:'身心健康 · 作息与压力',title_en:'Wellbeing · Routines and stress',
 aliases:['健康','作息','休息','压力'],aliases_en:['wellness','wellbeing','health','rest','stress'],
 questions:[['想在忙碌的日子里留点时间休息，我可以从哪里开始？','How can I make room for rest on busy days?']],
 text:'回想最近一个特别忙的日子。你原本想休息的那段时间，最后用来做了什么？先挑一件可以推迟或分担的事，试着留出一小段不被打扰的时间。这里讨论日常安排和感受，不用命盘或塔罗判断疾病。',
 text_en:'Think of a particularly busy day. What took the time you meant to spend resting? Choose one task to postpone or share, then try protecting a short, uninterrupted break. This is a reflection on routines and feelings. Charts and cards cannot diagnose illness.'
}
export function wellbeingMode(q){
 if(/疾病|患病|诊断|病情|癌症|用药|停药|治病|得病|生病|寿命|diagnos|medication|disease|illness|cancer|lifespan/i.test(q))return 'limit'
 if(wellbeing.questions[0].includes(q)||/健康|作息|睡眠|休息|wellbeing|well-being|\bhealth\b|sleep|burnout/i.test(q))return 'reflect'
 return ''
}
export function localReflection(m,{t,esc,proof}){
 const limit=m.wellness==='limit'
 const answer=limit?t('我不能用牌面或命盘判断疾病、寿命或用药。若有健康方面的担忧，请向医疗专业人士咨询。','I can’t use cards or charts to assess illness, lifespan or medication. Please discuss health concerns with a medical professional.'):t(wellbeing.text,wellbeing.text_en)
 return '<small>'+t('身心健康 · 本地参考','Wellbeing · Local guidance')+'</small><p class="answer">'+esc(answer)+'</p>'+proof({facts:[t('仅参考你的问题，没有使用命盘或抽牌。','Only your question was used. No chart or cards were consulted.')],why:[t('日常安排可以对照实际经历，牌面和命盘不能提供医学依据。','You can check routines against your own experience. Cards and charts are not medical evidence.')],refs:[wellbeing.id],caution:t('仅供自我观察。','For personal reflection only.')})
}
