import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ArrowRight, Trophy, CalendarDays, Shield, Goal, X, ChevronLeft, ChevronRight, Expand } from 'lucide-react';
import HomeNews from '../../components/HomeNews';
import HomeSponsors from '../../components/HomeSponsors';
import HomeStandings from './HomeStandings';
import api from '../../services/api';
import { podium, awards, gallery, seasonImage } from '../../data/season2026';
import './season-home.css';

const photos=[...podium.map(p=>({...p,title:p.name,description:p.label+' / KBM League Season 1 2026'})),...awards.map(a=>({...a,title:a.title+' / '+a.name,description:a.club})),...gallery];
function Heading({eyebrow,title,children}) {return <div className="season-heading"><div><span className="public-eyebrow">{eyebrow}</span><h2>{title}</h2></div>{children}</div>;}
export default function Home(){
 const [data,setData]=useState({standings:[],fixtures:[],statistics:null,loading:true});
 const [error,setError]=useState('');
 const [lightbox,setLightbox]=useState(null);
 const dialog=useRef(null),closeButton=useRef(null),previousFocus=useRef(null);
 useEffect(()=>{
  document.title='KBM League | Season 1 2026 - Para Juara';
  let active=true;
  Promise.allSettled([api.get('/league-table'),api.get('/fixtures'),api.get('/statistics')]).then(results=>{
   if(!active)return;
   setData({standings:results[0].status==='fulfilled'?results[0].value.data:[],fixtures:results[1].status==='fulfilled'?results[1].value.data:[],statistics:results[2].status==='fulfilled'?results[2].value.data:null,loading:false});
   if(results.slice(1).some(r=>r.status==='rejected'))setError('Sebagian data musim belum dapat dimuat. Silakan muat ulang halaman.');
  });return()=>{active=false;};
 },[]);
 useEffect(()=>{
  const el=dialog.current;
  if(lightbox===null){if(el.open)el.close();return;}
  if(!el.open){previousFocus.current=document.activeElement;el.showModal();closeButton.current?.focus();}
  const original=document.body.style.overflow;document.body.style.overflow='hidden';
  return()=>{document.body.style.overflow=original;};
 },[lightbox]);
 const close=()=>{setLightbox(null);previousFocus.current?.focus();};
 const navigatePhoto=step=>setLightbox(i=>(i+step+photos.length)%photos.length);
 const finished=data.fixtures.filter(f=>f.status==='completed');
 const summary=data.statistics?.summary;
 const metrics=[[Shield,'Klub peserta',data.standings.length||'-'],[CalendarDays,'Pertandingan selesai',summary?.completed_matches??(finished.length||'-')],[Goal,'Gol sepanjang musim',summary?.total_goals??'-'],[Trophy,'Musim pertama','2026']];
 const selected=lightbox===null?null:photos[lightbox];
 return <div className="season-home">
  <section className="season-hero"><div className="season-hero-photo"><img src={seasonImage('champions')} alt="Karya Muda Probolinggo merayakan gelar juara bersama trofi dan medali" fetchPriority="high" width="1900" height="1025"/></div><div className="season-hero-shade"/><button className="season-photo-open" onClick={()=>setLightbox(0)} aria-label="Lihat foto juara secara penuh"><Expand size={16}/> Lihat foto</button><div className="season-hero-inner"><div className="season-label"><span/> SEASON 1 2026 / TELAH USAI</div><p className="season-hero-overline">Satu musim. Cerita yang akan selalu tinggal.</p><h1>Inilah<br/><em>para juara.</em></h1><p className="season-hero-description">Selamat kepada <strong>Karya Muda Probolinggo</strong>, juara KBM League U-13 Season 1 2026. Terima kasih untuk setiap perjuangan, dukungan, dan cerita di lapangan.</p><div className="hero-actions"><Link className="hero-primary" to="/league-table">Klasemen akhir <ArrowUpRight size={18}/></Link><a className="hero-secondary" href="#penghargaan">Para peraih penghargaan <ArrowRight size={17}/></a></div><div className="season-hero-note"><Trophy size={16}/> Karya Muda Probolinggo <span>CHAMPIONS / 2026</span></div></div></section>
  <div className="season-body"><section className="season-metrics" aria-label="Ringkasan musim">{metrics.map(([Icon,label,value])=><div key={label}><Icon size={23}/><strong>{value}</strong><span>{label}</span></div>)}</section>
  {error&&<p role="alert" className="season-data-error">{error}</p>}
  <section className="season-section" id="podium"><Heading eyebrow="THE WINNERS" title="Tiga nama. Satu panggung."><span className="season-section-note">KBM League U-13 / Season 1 2026</span></Heading><div className="season-podium">{podium.map((team,index)=>{const standing=data.standings.find(r=>r?.team?.id===team.id);return <article className={'season-podium-card rank-'+team.rank} key={team.id}><button className="season-card-photo" onClick={()=>setLightbox(index)} aria-label={'Lihat foto '+team.name}><img src={seasonImage(team.image)} alt={'Penyerahan penghargaan '+team.label+' kepada '+team.name} loading="lazy" width="1200" height="800"/><span className="season-rank">{String(team.rank).padStart(2,'0')}</span><span className="season-enlarge"><Expand size={16}/></span></button><div className="season-podium-copy"><span>{team.label}</span><Link to={'/teams/'+team.id}><h3>{team.name}</h3><ArrowUpRight size={20}/></Link><p>{standing?`${standing.points} poin / ${standing.played} pertandingan`:'KBM League Season 1 2026'}</p></div></article>;})}</div></section>
  <section className="season-section season-awards" id="penghargaan"><Heading eyebrow="INDIVIDUAL AWARDS" title="Mereka memberi warna."><p>Apresiasi untuk dedikasi dan penampilan terbaik sepanjang musim.</p></Heading><div className="season-award-grid">{awards.map((award,index)=><article className="season-award-card" key={award.title}><button className="season-award-photo" onClick={()=>setLightbox(podium.length+index)} aria-label={'Lihat foto '+award.title+' '+award.name}><img src={seasonImage(award.image)} alt={award.name+' menerima penghargaan '+award.title} loading="lazy" width="1200" height="800"/><span><Trophy size={15}/> {award.title}</span><i className="season-enlarge"><Expand size={16}/></i></button><div className="season-award-copy"><small>{award.detail}</small><h3>{award.name}</h3><p>{award.club}</p></div></article>)}</div></section>
  <section className="season-section season-results" id="klasemen-akhir" aria-label="Klasemen akhir">
    <div className="season-standings-main">
      <Heading eyebrow="FINAL STANDINGS" title="Klasemen akhir"><p>Musim 1 2026 / KBM League U-13</p></Heading>
      <HomeStandings standings={data.standings} loading={data.loading}/>
      <Link className="season-outline-button" to="/league-table">Lihat klasemen lengkap</Link>
    </div>
    <aside className="season-evaluation"><span className="public-eyebrow">BEYOND THE SCORE</span><Trophy size={40} aria-hidden="true"/><h2>Musim berakhir.<br/>Perjalanan berlanjut.</h2><p>Telusuri statistik pemain, evaluasi performa tim, dan unduh laporan untuk bekal langkah berikutnya.</p><Link to="/statistics">Jelajahi statistik akhir</Link></aside>
  </section>
  <section className="season-section" id="galeri-penutupan"><Heading eyebrow="CLOSING MOMENTS" title="Yang membuatnya berarti."><a href="https://drive.google.com/drive/folders/1B1_3ve1nZsDhZ4t1zjXyMCtTiiAYLBkL" target="_blank" rel="noopener noreferrer">Dokumentasi lengkap <ArrowUpRight size={16}/></a></Heading><div className="season-gallery">{gallery.map((photo,index)=><button className={'season-gallery-item '+(index===0?'featured':'')} key={photo.image} onClick={()=>setLightbox(podium.length+awards.length+index)}><img src={seasonImage(photo.image)} alt={photo.description} loading="lazy" width="1200" height="800"/><span><strong>{photo.title}</strong><Expand size={18}/></span></button>)}</div></section>
  <section className="season-thanks"><span className="public-eyebrow">TERIMA KASIH, KELUARGA KBM LEAGUE</span><h2>Setiap peran.<br/><em>Satu cerita besar.</em></h2><p>Untuk para pemain, pelatih, ofisial, panitia, orang tua, sponsor, dan seluruh pendukung. Musim pertama ini menjadi berarti karena kalian.</p><div className="season-thanks-actions"><a className="season-solid-button" href="#galeri-penutupan">Lihat momen penutupan</a><Link className="season-outline-button" to="/news">Baca cerita musim ini</Link></div><span className="season-finished">Season 1 2026 selesai / Pendaftaran musim ini ditutup</span></section>
  <HomeNews/><HomeSponsors/></div>
  <dialog ref={dialog} className="season-lightbox" onCancel={event=>{event.preventDefault();close();}} onClick={event=>{if(event.target===event.currentTarget)close();}} onKeyDown={event=>{if(event.key==='ArrowRight'){event.preventDefault();navigatePhoto(1);}if(event.key==='ArrowLeft'){event.preventDefault();navigatePhoto(-1);}}}><button ref={closeButton} className="season-lightbox-close" onClick={close} aria-label="Tutup foto"><X size={23}/></button>{selected&&<><div className="season-lightbox-image"><button onClick={()=>navigatePhoto(-1)} aria-label="Foto sebelumnya"><ChevronLeft/></button><img src={seasonImage(selected.image)} alt={selected.title}/><button onClick={()=>navigatePhoto(1)} aria-label="Foto berikutnya"><ChevronRight/></button></div><div className="season-lightbox-caption"><strong>{selected.title}</strong><p>{selected.description}</p><small>{lightbox+1} / {photos.length}</small></div></>}</dialog>
 </div>;
}
