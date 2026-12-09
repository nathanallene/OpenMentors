"use client";
import {useState,useRef} from 'react';
import {articles,topics} from '../lib/content';
export default function Insights(){
 const [topic,setTopic]=useState('All topics');
 const [article,setArticle]=useState<[string,string]>(['','']);
 const dialog=useRef<HTMLDialogElement>(null);
 const filtered=articles.filter(a=>topic==='All topics'||a[0]===topic);
 return (<><section className="section insights" id="insights"><div className="wrap"><div className="intro"><div><div className="eyebrow">04 / Engineering insights</div><h2>Notes from the<br />world of technology.</h2></div><p>Practical perspectives on building AI systems, developing software, automating workflows and working with embedded hardware.</p></div><div className="filters" role="group" aria-label="Filter insights">{topics.map(t => <button type="button" key={t} className={`filter${topic===t?' active':''}`} aria-pressed={topic===t} onClick={()=>setTopic(t)}>{t}</button>)}</div><div className="articles" id="articles" aria-live="polite">{filtered.length ? filtered.map(([category,title,description]) => <article className="article" key={title}><small>{category}</small><h3>{title}</h3><p>{description}</p><button type="button" className="link" onClick={()=>{setArticle([title, description]); dialog.current?.showModal();}}>Read overview ↗</button></article>) : <p>No articles in this topic yet.</p>}</div></div></section><dialog ref={dialog} className="dialog" aria-labelledby="article-title"><h3 id="article-title">{article[0]}</h3><p>{article[1]} (Article overview; full article not supplied.)</p><form method="dialog"><button className="btn">Close</button></form></dialog></>);
}
