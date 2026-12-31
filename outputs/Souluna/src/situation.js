// Where someone stands now. The charts cannot show it, so it comes from their own words or from a button.
// 'settled' = immigrated, 'done' = already abroad / married, 'not' = not yet, 'ask' = unknown.
const PLACE='国外|海外|境外|美国|加拿大|英国|澳洲|澳大利亚|新西兰|日本|韩国|新加坡|德国|法国|荷兰|欧洲|香港'
const rules={
 abroad:{topics:['abroad','study','move'],
  settled:/(?:已经|早就|早已)(?:移民|定居|入籍|拿到?(?:了)?(?:绿卡|永居|身份|国籍))|移民(?:了|过来|好?几年|[\d一二两三四五六七八九十]+ ?年)|(?:拿到了|有了|持有|我有|拿到(?=(?:绿卡|永居|国籍)了))(?:绿卡|永居|国籍)|入籍了|\bi(?:'ve|’ve| have)? (?:already )?immigrated|\b(?:i have|i've got|i’ve got|got) (?:a |my )?(?:green card|permanent residen\w+|citizenship)|\bi(?:'m| am|’m) (?:already )?(?:a )?(?:citizen|permanent resident)/i,
  not:/(?<!有)(?:还没|还没有|没有?|从没|未)(?:出过国|出国|出去|移民)|(?:人|我)(?:还|现在)*在国内|\b(?:haven't|have not|never) (?:\w+ )?(?:moved|gone|left|been) (?:abroad|overseas)|still in my home country|(?:什么时候|哪年|几时).{0,4}(?:能|可以|会)?(?:出国|出去|移民)|能(?:不能)?出国/i,
  done:new RegExp('(?:已经|早就|早已)(?:出国|出来|移民|留学|在|到|来|搬到)(?:了|(?:'+PLACE+'))|出国(?:了|好?几年|[\\d一二两三四五六七八九十]+ ?年)|(?:人|我|一直|目前|现在)(?:已经|现在|目前|就|都)*在(?:'+PLACE+')|(?:来|到|搬到|移民到)(?:'+PLACE+').{0,6}(?:了|年)|\\bi(?:\'m| am|’m) (?:already |now |currently )*(?:living |working |studying )?(?:abroad|overseas)|\\bi(?:\'ve|’ve| have)? (?:already )?(?:moved|live|lived|work|study) (?:abroad|overseas)|already (?:abroad|overseas|moved|immigrated)','i')},
 marriage:{topics:['marriage'],
  not:/未婚|(?:还没有?|没)结婚|单身|男朋友|女朋友|男友|女友|\b(?:not married|unmarried|single|boyfriend|girlfriend|fianc)|(?:什么时候|哪年|几岁|能|会|想|要不要|该不该).{0,6}结婚|(?:should|will|when).{0,12}(?:get married|marry)/i,
  done:/已婚|(?:已经|早就)结婚|结婚(?:了|好?几年|[\d一二两三四五六七八九十]+ ?年)|我(?:的)?(?:老公|老婆|丈夫|妻子|太太)|\bmy (?:husband|wife)\b|\b(?:i'm|i’m|i am|we're|we’re|we are) (?:already )?married|been married/i}
}
// "Have I already moved, or will I later?" is a question, not a statement.
const asking=/(?:是否|是不是|有没有|会不会)(?:已经|早就)?|(?:已经|了)[^，。,.]{0,8}(?:还是|吗|没有?[？?]?$)|\b(?:have|did|am|are) (?:i|we)\b/i
export const situationOf=keys=>Object.keys(rules).find(k=>rules[k].topics.some(x=>keys.includes(x)))
export function said(q,kind){
 const r=rules[kind]
 return !r?null:r.not.test(q)?'not':asking.test(q)?null:r.settled?.test(q)?'settled':r.done.test(q)?'done':null
}
export const choices=(kind,t)=>({abroad:[['not',t('还没出去','Not abroad yet')],['done',t('已经在国外','Already abroad')],['settled',t('已经移民定居','Immigrated and settled')]],marriage:[['not',t('还没结婚','Not married')],['done',t('已经结婚','Married')]]})[kind]
