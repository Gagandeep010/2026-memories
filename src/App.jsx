// import React, { useState } from 'react';
// import { AnimatePresence, motion } from 'framer-motion';
// import { Heart, Sparkles, LockKeyhole, X, ChevronLeft, ChevronRight, MailOpen, MoonStar, ArrowDown, Play } from 'lucide-react';
// import { photos, videos, notes, letter, secretPins, secretHint } from './data';

// function Title({eyebrow,title,sub}){return <div className="section-title"><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{sub&&<p>{sub}</p>}</div>}
// function Intro({onOpen}){return <section className="hero" id="top"><div className="floaters" aria-hidden="true"><i>♡</i><i>✿</i><i>✧</i><i>♥</i><i>❀</i></div><div className="sticker sticker-a">made with<br/>love ♡</div><div className="sticker sticker-b">our year<br/>in little frames</div><div className="hero-copy"><span className="eyebrow">a tiny corner of the internet, just for you</span><h1>Our Little<br/><em>World</em></h1><div className="year">— 2026 —</div><p>Hey Gayu! I made a little something for you.<br/>Come, let's revisit our 2026.</p><button className="primary" onClick={onOpen}>Open our little world <Heart size={16} fill="currentColor"/></button><small>a scrapbook of us, one page at a time</small></div><div className="hero-polaroid"><img src={photos[19].src} alt="A real photo from October 2026"/><span>one of our days ♡</span></div><a className="scroll" href="#memories"><ArrowDown size={15}/> scroll a little</a></section>}
// function PhotoModal({index,setIndex,onClose}){const p=photos[index];return <AnimatePresence><motion.div className="shade" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={onClose}><motion.div className="photo-view" initial={{scale:.9,y:20}} animate={{scale:1,y:0}} exit={{scale:.95}} onClick={e=>e.stopPropagation()}><button className="close" onClick={onClose}><X/></button><button className="prev" onClick={()=>setIndex((index+photos.length-1)%photos.length)}><ChevronLeft/></button><img src={p.src} alt={p.title}/><button className="next" onClick={()=>setIndex((index+1)%photos.length)}><ChevronRight/></button><div className="view-caption"><span>{p.date}</span><h3>{p.title}</h3><p>{p.caption}</p></div></motion.div></motion.div></AnimatePresence>}
// function Memories({onOpen}){return <section className="section blush" id="memories"><Title eyebrow="real moments from our camera rolls" title="Our year, in little frames ♡" sub="I picked a few moments from the photos you shared. Tap any Polaroid to see it bigger."/><div className="photo-grid">{photos.map((p,i)=><motion.button key={p.src} className={`polaroid p${i%6}`} onClick={()=>onOpen(i)} whileHover={{y:-8,rotate:0,scale:1.025}} whileTap={{scale:.97}}><span className="tape"/><img src={p.src} alt={p.title} loading="lazy"/><span className="polaroid-date">{p.date}</span><strong>{p.title}</strong></motion.button>)}</div></section>}
// function VideoMemories(){return <section className="section video-section" id="moving"><Title eyebrow="not every memory stands still" title="A few moments in motion 🎞" sub="I found three videos in your folder and kept them here as little moving memories."/><div className="video-grid">{videos.map(v=><article className="video-card" key={v.src}><video controls preload="metadata" playsInline src={v.src}/><h3>{v.title}</h3></article>)}</div></section>}
// function Notes(){const [open,setOpen]=useState([]);return <section className="section notes-section" id="little"><Title eyebrow="tiny things, huge place in my heart" title="Little things I love about you ♡" sub="Tap a note. There's a little message on the other side."/><div className="notes">{notes.map(([front,back],i)=>{const active=open.includes(i);return <motion.button key={front} className={`note n${i%4}`} onClick={()=>setOpen(old=>active?old.filter(x=>x!==i):[...old,i])} whileHover={{y:-5}}><AnimatePresence mode="wait"><motion.span key={active?'b':'f'} initial={{opacity:0,rotateY:80}} animate={{opacity:1,rotateY:0}} exit={{opacity:0,rotateY:-80}}>{active?back:front}</motion.span></AnimatePresence><small>{active?'tap to turn back':'tap to open ♡'}</small></motion.button>})}</div></section>}
// function Letter(){const [open,setOpen]=useState(false);return <section className="section letter-section" id="letter"><Title eyebrow="a little something from me to you" title="One letter, just for you 💌" sub="Whenever you're ready, open this little envelope."/><button className={`envelope ${open?'opened':''}`} onClick={()=>setOpen(v=>!v)} aria-expanded={open}><div className="paper"><span>dear Gayu,</span><strong>Hey, you. ♡</strong><small>I made a little place for our memories...</small></div><div className="env-back"/><div className="env-flap"/><div className="env-front"/><i><Heart fill="currentColor"/></i></button><p className="envelope-hint">{open?'Your letter is waiting below ♡':'Tap the envelope to open your letter'}</p><AnimatePresence>{open&&<motion.article className="letter-copy" initial={{opacity:0,y:20}} animate={{opacity:1,y:0}}>{letter.map((p,i)=><p key={i}>{p}</p>)}<div className="signature">With love,<br/>Gagan ♡</div></motion.article>}</AnimatePresence></section>}
// function Secret(){const [found,setFound]=useState(false),[pin,setPin]=useState(''),[unlocked,setUnlocked]=useState(false),[wrong,setWrong]=useState(false);return <section className="section secret-section" id="secret"><Title eyebrow="psst… one last thing" title="Somewhere, a secret is waiting ✨" sub="Find the tiny sparkle tucked into this page. It has something meant only for you."/><div className="secret-space"><span>look carefully…</span><button className="sparkle" aria-label="Find the secret note" onClick={()=>setFound(true)}>✦</button><small>the little star is not just decoration</small></div><AnimatePresence>{found&&<motion.div className="shade" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={()=>setFound(false)}><motion.div className="pin-card" initial={{scale:.88,y:20}} animate={{scale:1,y:0}} onClick={e=>e.stopPropagation()}><button className="close" onClick={()=>setFound(false)}><X/></button>{!unlocked?<><div className="lock"><LockKeyhole/></div><span className="eyebrow">you found it!</span><h3>A note, just for you</h3><p>Enter the little number that connects some of our special dates.</p><input inputMode="numeric" maxLength="4" value={pin} onChange={e=>{setPin(e.target.value.replace(/\D/g,'').slice(0,4));setWrong(false)}} onKeyDown={e=>e.key==='Enter'&&secretPins.includes(pin)&&setUnlocked(true)} placeholder="♡  ♡  ♡  ♡"/>{wrong&&<p className="hint">Not quite! Hint: {secretHint}</p>}<button className="primary" onClick={()=>{if(secretPins.includes(pin)){setUnlocked(true);setWrong(false)}else{setPin('');setWrong(true)}}}>Unlock my note ♡</button></>:<div className="unlocked"><MailOpen size={30}/><span className="eyebrow">you unlocked my little secret</span><h3>Just one more thing, Gayu…</h3><p>Out of all the little things this year gave me, I'm grateful that I got to keep making memories with you. No matter how ordinary a day feels, I hope we keep finding our way back to the small moments, the silly laughs, and each other.</p><div className="signature">Always cheering for us,<br/>Gagan ♡</div></div>}</motion.div></motion.div>}</AnimatePresence></section>}
// function Finale(){return <section className="finale"><div className="stars">{Array.from({length:36},(_,i)=><i key={i} style={{left:`${(i*37)%100}%`,top:`${(i*53)%92}%`,animationDelay:`${i%7*.3}s`}}/>)}</div><div><MoonStar size={30}/><span className="eyebrow">to be continued…</span><h2>Into 2027</h2><p>2026 gave us memories.<br/><b>2027 gives us another chapter to write together.</b></p><span className="final-hearts">♡　✧　♡</span><a href="#top">back to the beginning ↑</a></div></section>}
// export default function App(){const [entered,setEntered]=useState(false),[photo,setPhoto]=useState(null);return <div className="app"><header className="nav"><a href="#top">Gagan <b>♡</b> Gayu</a><div><a href="#memories">Our photos</a><a href="#moving">Videos</a><a href="#little">Little things</a><a href="#letter">The letter</a><a href="#secret">A secret</a></div></header>{!entered?<Intro onOpen={()=>{setEntered(true);setTimeout(()=>document.getElementById('memories')?.scrollIntoView({behavior:'smooth'}),150)}}/>:<><div className="welcome">✧ welcome to our little world, Gayu ♡</div><Memories onOpen={setPhoto}/><VideoMemories/><Notes/><Letter/><Secret/><Finale/></>}<footer>MADE WITH A LITTLE EXTRA LOVE · GAGAN ♡ GAYU · 2026</footer>{photo!==null&&<PhotoModal index={photo} setIndex={setPhoto} onClose={()=>setPhoto(null)}/>}</div>}


import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Heart,
  Sparkles,
  LockKeyhole,
  X,
  ChevronLeft,
  ChevronRight,
  MailOpen,
  MoonStar,
  ArrowDown,
  Play,
  Shuffle,
  CalendarDays,
  WandSparkles,
  CheckCircle2
} from 'lucide-react';

import {
  photos,
  videos,
  notes,
  letter,
  secretPins,
  secretHint
} from './data';

function Title({ eyebrow, title, sub }) {
  return (
    <div className="section-title">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {sub && <p>{sub}</p>}
    </div>
  );
}

function Intro({ onOpen }) {
  return (
    <section className="hero" id="top">
      <div className="floaters" aria-hidden="true">
        <i>♡</i>
        <i>✿</i>
        <i>✧</i>
        <i>♥</i>
        <i>❀</i>
      </div>

      <div className="sticker sticker-a">
        made with<br />
        love ♡
      </div>

      <div className="sticker sticker-b">
        our year<br />
        in little frames
      </div>

      <div className="hero-copy">
        <span className="eyebrow">
          a tiny corner of the internet, just for you
        </span>

        <h1>
          Our Little<br />
          <em>World</em>
        </h1>

        <div className="year">— 2026 —</div>

        <p>
          Hey Gayu! I made a little something for you.<br />
          Come, let's revisit our 2026.
        </p>

        <button className="primary" onClick={onOpen}>
          Open our little world
          <Heart size={16} fill="currentColor" />
        </button>

        <small>a scrapbook of us, one page at a time</small>
      </div>

      <div className="hero-polaroid">
        <img src={photos[19].src} alt="A real photo from October 2026" />
        <span>one of our days ♡</span>
      </div>

      <a className="scroll" href="#memories">
        <ArrowDown size={15} />
        scroll a little
      </a>
    </section>
  );
}

function PhotoModal({ index, setIndex, onClose }) {
  const p = photos[index];

  return (
    <AnimatePresence>
      <motion.div
        className="shade"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          className="photo-view"
          initial={{ scale: 0.9, y: 20 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.95 }}
          onClick={e => e.stopPropagation()}
        >
          <button className="close" onClick={onClose}>
            <X />
          </button>

          <button
            className="prev"
            onClick={() =>
              setIndex((index + photos.length - 1) % photos.length)
            }
          >
            <ChevronLeft />
          </button>

          <img src={p.src} alt={p.title} />

          <button
            className="next"
            onClick={() =>
              setIndex((index + 1) % photos.length)
            }
          >
            <ChevronRight />
          </button>

          <div className="view-caption">
            <span>{p.date}</span>
            <h3>{p.title}</h3>
            <p>{p.caption}</p>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

function Memories({ onOpen }) {
  const [month, setMonth] = useState('All');
  const months = ['All', ...new Set(photos.map(p => p.date.split(' ')[0]))];
  const visiblePhotos = month === 'All' ? photos : photos.filter(p => p.date.startsWith(month));

  return (
    <section className="section blush" id="memories">
      <Title eyebrow="real moments from our camera rolls" title="Our year, in little frames ♡" sub="Every picture keeps a tiny piece of a day. Pick a month, then tap any Polaroid to step back into it." />
      <div className="month-filters" aria-label="Filter memories by month">
        {months.map(m => <button key={m} className={month === m ? 'month-chip active' : 'month-chip'} onClick={() => setMonth(m)}>{m === 'All' ? 'All little moments' : m}</button>)}
      </div>
      <motion.div layout className="photo-grid">
        <AnimatePresence mode="popLayout">
          {visiblePhotos.map(p => {
            const i = photos.indexOf(p);
            return <motion.button layout key={p.src} className={`polaroid p${i%6}`} onClick={() => onOpen(i)} whileHover={{y:-8,rotate:0,scale:1.025}} whileTap={{scale:.97}} initial={{opacity:0,y:14}} animate={{opacity:1,y:0}} exit={{opacity:0,scale:.9}}>
              <span className="tape"/><img src={p.src} alt={p.title} loading="lazy"/><span className="polaroid-date">{p.date}</span><strong>{p.title}</strong>
            </motion.button>;
          })}
        </AnimatePresence>
      </motion.div>
      <p className="filter-count">{visiblePhotos.length} little {visiblePhotos.length === 1 ? 'memory' : 'memories'} saved here ♡</p>
    </section>
  );
}

function MemoryPlayground({ onOpen }) {
  const [picked, setPicked] = useState(null);
  const [quiz, setQuiz] = useState(null);
  const [answer, setAnswer] = useState('');
  const [revealed, setRevealed] = useState(false);

  const surprise = () => {
    const index = Math.floor(Math.random() * photos.length);
    setPicked(index);
  };
  const startQuiz = () => {
    const index = Math.floor(Math.random() * photos.length);
    const correct = photos[index].date;
    const pool = [...new Set(photos.map(p => p.date))].filter(d => d !== correct);
    const options = [correct, ...pool.sort(() => Math.random() - .5).slice(0, 3)].sort(() => Math.random() - .5);
    setQuiz({ index, correct, options });
    setAnswer('');
    setRevealed(false);
  };

  return <section className="section playground" id="play">
    <Title eyebrow="a tiny game, just between us" title="Do you remember this day? ✨" sub="A little memory game. No scores to stress about — just a reason to look at these moments again." />
    <div className="playground-grid">
      <article className="play-card surprise-card">
        <div className="play-icon"><Shuffle size={22}/></div>
        <span className="eyebrow">memory roulette</span>
        <h3>Pick a memory for us</h3>
        <p>Let the scrapbook choose a random photo. Maybe it'll bring back a story.</p>
        <button className="secondary-action" onClick={surprise}>Surprise me <Sparkles size={16}/></button>
        {picked !== null && <motion.button className="surprise-result" onClick={() => onOpen(picked)} initial={{opacity:0,y:10}} animate={{opacity:1,y:0}}>
          <img src={photos[picked].src} alt={photos[picked].title}/><span><small>{photos[picked].date}</small><strong>{photos[picked].title}</strong><em>Tap to open this memory ↗</em></span>
        </motion.button>}
      </article>
      <article className="play-card quiz-card">
        <div className="play-icon"><CalendarDays size={22}/></div>
        <span className="eyebrow">little memory quiz</span>
        <h3>When was this one?</h3>
        <p>Look at the photo and guess its date. Let's see how good our memory is.</p>
        {!quiz ? <button className="secondary-action" onClick={startQuiz}>Let's play <WandSparkles size={16}/></button> : <div className="quiz-content">
          <img className="quiz-photo" src={photos[quiz.index].src} alt="Guess the date of this memory"/>
          <div className="quiz-options">{quiz.options.map(option => <button key={option} className={revealed && option === quiz.correct ? 'quiz-option correct' : answer === option ? 'quiz-option selected' : 'quiz-option'} onClick={() => {if(!revealed)setAnswer(option)}}>{option}</button>)}</div>
          {!revealed ? <button className="secondary-action" disabled={!answer} onClick={() => setRevealed(true)}>Check my guess <CheckCircle2 size={16}/></button> : <div className="quiz-feedback">{answer === quiz.correct ? 'You remembered! ♡' : 'A little throwback clue ♡'} <strong>{quiz.correct}</strong><button onClick={startQuiz}>Play again</button></div>}
        </div>}
      </article>
    </div>
  </section>;
}

function VideoMemories() {
  return (
    <section className="section video-section" id="moving">
      <Title
        eyebrow="not every memory stands still"
        title="A few moments in motion 🎞"
        sub="I found three videos in your folder and kept them here as little moving memories."
      />

      <div className="video-grid">
        {videos.map(v => (
          <article className="video-card" key={v.src}>
            <video
              controls
              preload="metadata"
              playsInline
              src={v.src}
              muted
            />
            <h3>{v.title}</h3>
          </article>
        ))}
      </div>
    </section>
  );
}

function Notes() {
  const [open, setOpen] = useState([]);

  return (
    <section className="section notes-section" id="little">
      <Title
        eyebrow="tiny things, huge place in my heart"
        title="Little things I love about you ♡"
        sub="Tap a note. There's a little message on the other side."
      />

      <div className="notes">
        {notes.map(([front, back], i) => {
          const active = open.includes(i);

          return (
            <motion.button
              key={front}
              className={`note n${i % 4}`}
              onClick={() =>
                setOpen(old =>
                  active
                    ? old.filter(x => x !== i)
                    : [...old, i]
                )
              }
              whileHover={{ y: -5 }}
            >
              <AnimatePresence mode="wait">
                <motion.span
                  key={active ? 'b' : 'f'}
                  initial={{ opacity: 0, rotateY: 80 }}
                  animate={{ opacity: 1, rotateY: 0 }}
                  exit={{ opacity: 0, rotateY: -80 }}
                >
                  {active ? back : front}
                </motion.span>
              </AnimatePresence>

              <small>
                {active ? 'tap to turn back' : 'tap to open ♡'}
              </small>
            </motion.button>
          );
        })}
      </div>
    </section>
  );
}

function Letter() {
  const [open, setOpen] = useState(false);

  return (
    <section className="section letter-section" id="letter">
      <Title
        eyebrow="a little something from me to you"
        title="One letter, just for you 💌"
        sub="Whenever you're ready, open this little envelope."
      />

      <button
        className={`envelope ${open ? 'opened' : ''}`}
        onClick={() => setOpen(v => !v)}
        aria-expanded={open}
      >
        <div className="paper">
          <span>dear Gayu,</span>
          <strong>Hey, you. ♡</strong>
          <small>I made a little place for our memories...</small>
        </div>

        <div className="env-back" />
        <div className="env-flap" />
        <div className="env-front" />

        <i>
          <Heart fill="currentColor" />
        </i>
      </button>

      <p className="envelope-hint">
        {open
          ? 'Your letter is waiting below ♡'
          : 'Tap the envelope to open your letter'}
      </p>

      <AnimatePresence>
        {open && (
          <motion.article
            className="letter-copy"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            {letter.map((p, i) => (
              <p key={i}>{p}</p>
            ))}

            <div className="signature">
              With love,<br />
              Gagan ♡
            </div>
          </motion.article>
        )}
      </AnimatePresence>
    </section>
  );
}

function Secret() {
  const [found, setFound] = useState(false);
  const [pin, setPin] = useState('');
  const [unlocked, setUnlocked] = useState(false);
  const [wrong, setWrong] = useState(false);

  return (
    <section className="section secret-section" id="secret">
      <Title
        eyebrow="psst… one last thing"
        title="Somewhere, a secret is waiting ✨"
        sub="Find the tiny sparkle tucked into this page. It has something meant only for you."
      />

      <div className="secret-space">
        <span>look carefully…</span>

        <button
          className="sparkle"
          aria-label="Find the secret note"
          onClick={() => setFound(true)}
        >
          ✦
        </button>

        <small>the little star is not just decoration</small>
      </div>

      <AnimatePresence>
        {found && (
          <motion.div
            className="shade"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setFound(false)}
          >
            <motion.div
              className="pin-card"
              initial={{ scale: 0.88, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              onClick={e => e.stopPropagation()}
            >
              <button
                className="close"
                onClick={() => setFound(false)}
              >
                <X />
              </button>

              {!unlocked ? (
                <>
                  <div className="lock">
                    <LockKeyhole />
                  </div>

                  <span className="eyebrow">you found it!</span>

                  <h3>A note, just for you</h3>

                  <p>
                    Enter the little number that connects some of our special dates.
                  </p>

                  <input
                    inputMode="numeric"
                    maxLength="4"
                    value={pin}
                    onChange={e => {
                      setPin(
                        e.target.value.replace(/\D/g, '').slice(0, 4)
                      );
                      setWrong(false);
                    }}
                    onKeyDown={e =>
                      e.key === 'Enter' &&
                      secretPins.includes(pin) &&
                      setUnlocked(true)
                    }
                    placeholder="♡  ♡  ♡  ♡"
                  />

                  {wrong && (
                    <p className="hint">
                      Not quite! Hint: {secretHint}
                    </p>
                  )}

                  <button
                    className="primary"
                    onClick={() => {
                      if (secretPins.includes(pin)) {
                        setUnlocked(true);
                        setWrong(false);
                      } else {
                        setPin('');
                        setWrong(true);
                      }
                    }}
                  >
                    Unlock my note ♡
                  </button>
                </>
              ) : (
                <div className="unlocked">
                  <MailOpen size={30} />

                  <span className="eyebrow">
                    you unlocked my little secret
                  </span>

                  <h3>Just one more thing, Gayu…</h3>

                  <p>
                    Iss saal ki bohot saari chhoti-badi cheezon mein se, sabse achhi baat ye hai ki mujhe tumhare saath itni saari memories banane ka mauka mila. ❤️

Chahe din kitna bhi ordinary kyun na ho, I hope hum aise hi un chhoti-chhoti khushiyon ko enjoy karte rahein, bina wajah haste rahein, random si baatein karte rahein aur ek dusre ke saath naye moments create karte rahein.

Har din kuch special hona zaroori nahi, kabhi-kabhi tumhare saath bitaye hue simple se moments bhi kaafi hote hain, toh woh bhi mere liye ek achhi memory ban sakti hai.

Aur haan, abhi toh bohot saari memories banana baaki hain, Gayu. Here's to us and everything that's yet to come. ♡
                  </p>

                  <div className="signature">
                    Always cheering for us,<br />
                    Gagan ♡
                  </div>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function Finale() {
  return (
    <section className="finale">
      <div className="stars">
        {Array.from({ length: 36 }, (_, i) => (
          <i
            key={i}
            style={{
              left: `${(i * 37) % 100}%`,
              top: `${(i * 53) % 92}%`,
              animationDelay: `${i % 7 * 0.3}s`
            }}
          />
        ))}
      </div>

      <div>
        <MoonStar size={30} />

        <span className="eyebrow">to be continued…</span>

        <h2>Into 2027</h2>

        <p>
          2026 gave us memories.<br />
          <b>2027 gives us another chapter to write together.</b>
        </p>

        <span className="final-hearts">♡　✧　♡</span>

        <a href="#top">back to the beginning ↑</a>
      </div>
    </section>
  );
}

export default function App() {
  const [entered, setEntered] = useState(false);
  const [photo, setPhoto] = useState(null);

  return (
    <div className="app">
      <header className="nav">
        <a href="#top">
          Gagan <b>♡</b> Gayu
        </a>

        <div>
          <a href="#memories">Our photos</a>
          <a href="#moving">Videos</a>
          <a href="#play">Play</a>
          <a href="#little">Little things</a>
          <a href="#letter">The letter</a>
          <a href="#secret">A secret</a>
        </div>
      </header>

      {!entered ? (
        <Intro
          onOpen={() => {
            setEntered(true);

            setTimeout(
              () =>
                document
                  .getElementById('memories')
                  ?.scrollIntoView({ behavior: 'smooth' }),
              150
            );
          }}
        />
      ) : (
        <>
          <div className="welcome">
            ✧ welcome to our little world, Gayu ♡
          </div>

          <Memories onOpen={setPhoto} />
          <VideoMemories />
          <MemoryPlayground onOpen={setPhoto} />
          <Notes />
          <Letter />
          <Secret />
          <Finale />
        </>
      )}

      <footer>
        MADE WITH A LITTLE EXTRA LOVE · GAGAN ♡ GAYU · 2026
      </footer>

      {photo !== null && (
        <PhotoModal
          index={photo}
          setIndex={setPhoto}
          onClose={() => setPhoto(null)}
        />
      )}
    </div>
  );
} 