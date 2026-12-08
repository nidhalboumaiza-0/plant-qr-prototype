import React, { useEffect, useMemo, useRef, useState } from 'react'
import Illustration from './Illustration.jsx'
import { Drop, Sun, Ruler, Calendar, Leaf, Check, Home, Tag, Qr } from './Icons.jsx'
import { getPlant, listPlants } from './api.js'

const T = {
  ar: {
    brand: 'دليل النباتات', welcome: 'مرحباً', choose: 'اختر لغتك', tagline: 'اعرف نبتتك بمسحة واحدة',
    water: 'الري', sun: 'الشمس', height: 'الارتفاع', season: 'الموسم', price: 'السعر',
    about: 'عن النبتة', care: 'نصائح العناية', more: 'نباتات أخرى',
    outdoor: 'خارجي', indoor: 'داخلي', both: 'داخلي وخارجي',
    scanned: 'رمز النبتة', proto: 'نموذج تجريبي • بيانات توضيحية',
    loading: 'جاري التحميل…', nf: 'لم نجد هذه النبتة', nfSub: 'تأكد من الرمز وحاول مرة أخرى.',
    lang: 'اللغة', unit: 'م', cur: 'ر.ق', low: 'قليل', mid: 'متوسط', high: 'عالٍ',
  },
  en: {
    brand: 'Plant Guide', welcome: 'Welcome', choose: 'Choose your language', tagline: 'Know your plant in one scan',
    water: 'Watering', sun: 'Sunlight', height: 'Height', season: 'Season', price: 'Price',
    about: 'About this plant', care: 'Care tips', more: 'More plants',
    outdoor: 'Outdoor', indoor: 'Indoor', both: 'Indoor & outdoor',
    scanned: 'Plant code', proto: 'Prototype • sample data',
    loading: 'Loading…', nf: 'We could not find this plant', nfSub: 'Check the code and try again.',
    lang: 'Language', unit: 'm', cur: 'QAR', low: 'Low', mid: 'Medium', high: 'High',
  },
}

const idFromHash = () => {
  const m = /^#p-(\d+)$/.exec(window.location.hash)
  return m ? m[1] : listPlants()[0].id
}

function Meter({ level, Icon, label }) {
  return (
    <div className="meter" role="img" aria-label={label}>
      {[1, 2, 3].map((i) => (
        <span key={i} className={i <= level ? 'on' : ''}><Icon size={15} /></span>
      ))}
    </div>
  )
}

function Fact({ Icon, label, value, children }) {
  return (
    <div className="fact">
      <div className="ficon"><Icon size={22} /></div>
      <div className="flabel">{label}</div>
      <div className="fvalue">{value}</div>
      {children}
    </div>
  )
}

function Skeleton({ t }) {
  return (
    <div className="skel" aria-busy="true" aria-label={t.loading}>
      <div className="hero skelhero"><div className="sk sk-art" /><div className="sk sk-l1" /><div className="sk sk-l2" /></div>
      <div className="wrap">
        <div className="facts">{[0, 1, 2, 3].map((i) => <div key={i} className="fact sk sk-fact" />)}</div>
        <div className="sk sk-p" /><div className="sk sk-p short" />
      </div>
    </div>
  )
}

function LanguageScreen({ onPick, onFirst }) {
  return (
    <main className="lang-screen" dir="rtl">
      <svg className="leafbg" viewBox="0 0 400 400" fill="none" stroke="rgba(255,255,255,.10)" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
        <path d="M60 360C60 200 160 60 340 40 340 220 240 340 70 350" /><path d="M60 360C120 260 190 170 290 90" /><path d="M30 250c-10-60 20-110 80-140 10 60-20 120-70 150" />
      </svg>
      <div className="lang-inner">
        <div className="logo"><Leaf size={44} /></div>
        <h1 className="lang-title"><span>{T.ar.welcome}</span><span className="en" dir="ltr">Welcome</span></h1>
        <p className="lang-sub">{T.ar.choose} <span className="dot">•</span> <span dir="ltr">Choose your language</span></p>
        <div className="lang-btns">
          <button className="lbtn" onClick={() => onPick('ar')} autoFocus>
            <span className="lbig">العربية</span><span className="lsmall">Arabic</span>
          </button>
          <button className="lbtn" onClick={() => onPick('en')}>
            <span className="lbig" dir="ltr">English</span><span className="lsmall">الإنجليزية</span>
          </button>
        </div>
      </div>
      <div className="proto">نموذج تجريبي • Prototype</div>
    </main>
  )
}

function PlantScreen({ lang, setLang, id, goTo }) {
  const t = T[lang]
  const [state, setState] = useState({ status: 'loading', plant: null })
  const topRef = useRef(null)
  const nf = useMemo(() => new Intl.NumberFormat(lang === 'ar' ? 'ar-EG' : 'en-US'), [lang])

  useEffect(() => {
    let alive = true
    setState({ status: 'loading', plant: null })
    getPlant(id).then((plant) => alive && setState({ status: 'ok', plant }))
      .catch(() => alive && setState({ status: 'error', plant: null }))
    window.scrollTo({ top: 0 })
    return () => { alive = false }
  }, [id])

  const p = state.plant
  const others = listPlants().filter((x) => x.id !== id)

  return (
    <div className="plant-screen" ref={topRef}>
      <header className="topbar">
        <div className="brand"><span className="blogo"><Leaf size={20} /></span>{t.brand}</div>
        <div className="seg" role="group" aria-label={t.lang}>
          <button className={lang === 'ar' ? 'on' : ''} onClick={() => setLang('ar')} aria-pressed={lang === 'ar'}>العربية</button>
          <button className={lang === 'en' ? 'on' : ''} onClick={() => setLang('en')} aria-pressed={lang === 'en'}>English</button>
        </div>
      </header>

      {state.status === 'loading' && <Skeleton t={t} />}

      {state.status === 'error' && (
        <div className="wrap notfound"><h2>{t.nf}</h2><p>{t.nfSub}</p></div>
      )}

      {state.status === 'ok' && p && (
        <>
          <section className="hero">
            <div className="halo" />
            <div className="art"><Illustration plant={p} size={230} /></div>
            <h1>{p.name[lang]}</h1>
            <div className="sci" dir="ltr">{p.sci}</div>
            <div className="chips">
              <span className="chip">{p.place === 'both' ? <Home size={16} /> : p.place === 'indoor' ? <Home size={16} /> : <Leaf size={16} />}{t[p.place]}</span>
              <span className="chip price"><Tag size={16} />{lang === 'ar' ? `${nf.format(p.price)} ${t.cur}` : `${t.cur} ${nf.format(p.price)}`}</span>
            </div>
          </section>

          <div className="wrap">
            <section className="facts" aria-label="facts">
              <Fact Icon={Drop} label={t.water} value={p.water[lang]}>
                <Meter level={p.waterLevel} Icon={Drop} label={`${t.water}: ${[t.low, t.mid, t.high][p.waterLevel - 1]}`} />
              </Fact>
              <Fact Icon={Sun} label={t.sun} value={p.sun[lang]}>
                <Meter level={p.sunLevel} Icon={Sun} label={`${t.sun}: ${[t.low, t.mid, t.high][p.sunLevel - 1]}`} />
              </Fact>
              <Fact Icon={Ruler} label={t.height} value={`${nf.format(p.heightM[0])}–${nf.format(p.heightM[1])} ${t.unit}`} />
              <Fact Icon={Calendar} label={t.season} value={p.season[lang]} />
            </section>

            <section className="block">
              <h2>{t.about}</h2>
              <p className="desc">{p.desc[lang]}</p>
            </section>

            <section className="block">
              <h2>{t.care}</h2>
              <ul className="tips">
                {p.tips[lang].map((x) => (<li key={x}><span className="tick"><Check size={16} /></span>{x}</li>))}
              </ul>
            </section>

            <section className="block">
              <h2>{t.more}</h2>
              <div className="scroller" tabIndex={0}>
                {others.map((o) => (
                  <button key={o.id} className="mini" onClick={() => goTo(o.id)}>
                    <Illustration plant={o} size={96} />
                    <b>{o.name[lang]}</b>
                    <span>{lang === 'ar' ? `${nf.format(o.price)} ${t.cur}` : `${t.cur} ${nf.format(o.price)}`}</span>
                  </button>
                ))}
              </div>
            </section>

            <footer className="foot">
              <div className="code"><Qr size={18} /><span>{t.scanned}</span><b dir="ltr">#{p.id}</b></div>
              <div className="protoline">{t.proto}</div>
            </footer>
          </div>
        </>
      )}
    </div>
  )
}

export default function App() {
  const [lang, setLang] = useState(null)
  const [id, setId] = useState(idFromHash)

  useEffect(() => {
    const on = () => setId(idFromHash())
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])

  useEffect(() => {
    const l = lang || 'ar'
    document.documentElement.lang = l
    document.documentElement.dir = l === 'ar' ? 'rtl' : 'ltr'
  }, [lang])

  const goTo = (pid) => { window.location.hash = `p-${pid}` }

  return (
    <div className="app">
      {lang === null
        ? <LanguageScreen onPick={setLang} />
        : <PlantScreen lang={lang} setLang={setLang} id={id} goTo={goTo} />}
    </div>
  )
}
