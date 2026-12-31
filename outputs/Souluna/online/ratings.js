// Ratings from the public page. A row holds the rating, reasons, topics, language and day.
// The question and answer are kept only when the visitor ticks the box to share them. No address or birth details.
// Bets shared by visitors: the three votes, the outcome, whether they gave their own numbers, language and day.
import {DurableObject} from 'cloudflare:workers'
const MOST=20000
export class Ratings extends DurableObject{
 constructor(ctx,env){
  super(ctx,env);this.sql=ctx.storage.sql
  this.sql.exec('CREATE TABLE IF NOT EXISTS ratings(id TEXT PRIMARY KEY,day TEXT,rating TEXT,reasons TEXT,topics TEXT,lang TEXT,question TEXT,answer TEXT,better TEXT)')
  this.sql.exec('CREATE TABLE IF NOT EXISTS bets(id TEXT PRIMARY KEY,day TEXT,votes TEXT,result INTEGER,own INTEGER,lang TEXT)')
  this.sql.exec('CREATE TABLE IF NOT EXISTS lived(id TEXT PRIMARY KEY,day TEXT,topics TEXT,lang TEXT,years TEXT)')
 }
 // Rating the same answer again replaces the row, so a changed mind never counts twice.
 save(r){
  const known=this.sql.exec('SELECT 1 FROM ratings WHERE id=?',r.id).toArray().length
  if(!known&&this.sql.exec('SELECT COUNT(*) n FROM ratings').one().n>=MOST)return false
  this.sql.exec('INSERT OR REPLACE INTO ratings VALUES(?,?,?,?,?,?,?,?,?)',r.id,r.day,r.rating,JSON.stringify(r.reasons),JSON.stringify(r.topics),r.lang,r.question,r.answer,r.better)
  return true
 }
 drop(id){this.sql.exec('DELETE FROM ratings WHERE id=?',id);return true}
 saveBet(r){
  const known=this.sql.exec('SELECT 1 FROM bets WHERE id=?',r.id).toArray().length
  if(!known&&this.sql.exec('SELECT COUNT(*) n FROM bets').one().n>=MOST)return false
  this.sql.exec('INSERT OR REPLACE INTO bets VALUES(?,?,?,?,?,?)',r.id,r.day,r.votes,r.result,r.own,r.lang)
  return true
 }
 dropBet(id){this.sql.exec('DELETE FROM bets WHERE id=?',id);return true}
 saveYears(r){
  const known=this.sql.exec('SELECT 1 FROM lived WHERE id=?',r.id).toArray().length
  if(!known&&this.sql.exec('SELECT COUNT(*) n FROM lived').one().n>=MOST)return false
  this.sql.exec('INSERT OR REPLACE INTO lived VALUES(?,?,?,?,?)',r.id,r.day,JSON.stringify(r.topics),r.lang,JSON.stringify(r.years))
  return true
 }
 dropYears(id){this.sql.exec('DELETE FROM lived WHERE id=?',id);return true}
 all(){
  const plain=this.sql.exec('SELECT day,rating,reasons,topics,lang FROM ratings').toArray()
  const shared=this.sql.exec("SELECT * FROM ratings WHERE question!='' ORDER BY day DESC,rowid DESC LIMIT 300").toArray()
  const open=r=>({...r,reasons:JSON.parse(r.reasons),topics:JSON.parse(r.topics)})
  return {rows:plain.map(open),shared:shared.map(open),bets:this.sql.exec('SELECT votes,result,own,lang FROM bets').toArray(),lived:this.sql.exec('SELECT topics,lang,years FROM lived').toArray().map(r=>({...r,topics:JSON.parse(r.topics),years:JSON.parse(r.years)}))}
 }
}
