import { useState } from "react";
import { ArrowRight, Menu, X } from "lucide-react";
import { motion } from "motion/react";

import imgCrowd from "@/imports/ZikiiSocialPlatformMarketplace/7912f917b6c4dd21da0ecd30c1829ed0b473bc1f.png";
import imgMic from "@/imports/ZikiiSocialPlatformMarketplace/cc0ddb19e3ca5448ade92fd4d453f37c6b39c87f.png";
import imgTickets from "@/imports/ZikiiSocialPlatformMarketplace/6d39673d39cf14bf192dc5df2108c65c66eb9267.png";
import imgStreet from "@/imports/ZikiiSocialPlatformMarketplace/e58a3119c1e107cff3d4f0235e56482c5d042966.png";
import imgClothes from "@/imports/ZikiiSocialPlatformMarketplace/c07aa1c5957ff6de5da58e0f2a5258b93f5fdaaa.png";
import imgGold from "@/imports/ZikiiSocialPlatformMarketplace/237db2e1e7a990c69aa6fc335c342b89f8d38a03.png";
import imgAbout from "@/imports/ZikiiSocialPlatformMarketplace/8c628c2cdf8fdb8286dd05d4be6f86ce51e5c795.png";
import imgMerch from "@/imports/ZikiiSocialPlatformMarketplace/c9d561523b8efa3b852339fcafa155c56839dae8.png";
import imgMusic from "@/imports/ZikiiSocialPlatformMarketplace/13afa1fccd562f696b140d932d0e30d143d8ef50.png";
import imgMeetups from "@/imports/ZikiiSocialPlatformMarketplace/bd2e16dbf6cb8a0f62a70915edbd32a10ebd975f.png";
import imgSocial from "@/imports/ZikiiSocialPlatformMarketplace/54959f962c35c207ead340bf6f7acbe32a8157f1.png";
import logoSvg from "@/imports/ZikiiSocialPlatformMarketplace/logo.svg";

const nav = ["Home", "About", "What we offer", "FAQ"];
const marquee = ["MERCH DROPS", "UNRELEASED ALBUMS", "MEETUP TICKETS", "LAST FRIDAY AUCTIONS", "DIRECT FROM THE ARTIST"];
const offers = [
  ["MERCH AND CLOTHES", "Hoodies, tees, hats, full clothing lines, books and any project fans can actually hold.", imgMerch, ["Limited drops", "Direct from artist"]],
  ["FIRST-DROP MUSIC", "Buy albums and singles before they release anywhere else. First access, first listen, first everything.", imgMusic, ["Pre-release", "Fans first"]],
  ["TICKETS AND MEETUPS", "Grab tickets to meetups, listening sessions, pop-ups and artist travel experiences.", imgMeetups, ["IRL events", "Travel with artist"]],
  ["REAL INTERACTION", "Comment, react, and get replies from the artist's actual page. No PR filter, no middlemen.", imgSocial, ["Social feed", "No middlemen"]],
] as const;
const faqs = [
  ["Who actually sells on Zikii?", "Big-name artists directly — musicians, designers, authors, and creators — not resellers. Every page is run by the artist's own team, so what you see, comment on, and buy is coming straight from them."],
  ["How does buying an album before release work?", "Artists list upcoming albums or singles on their Zikii page ahead of the official release date. You purchase early access, get the tracks the moment the artist unlocks them, and often some exclusive bonus content too."],
  ["What kind of meetups and tickets are these?", "Everything from small listening sessions and pop-up signings to bigger events where an artist is literally booking a group of fans to travel with them somewhere. Ticket details, dates, and spots left are always shown on the event page."],
  ["How does the Last Friday auction work?", "On the last Friday of every month, participating artists list their biggest or rarest pieces — mostly clothing — for live bidding. You place bids in real time, the highest bid at closing wins, and pieces are one-off, so nothing gets restocked afterward."],
  ["Can I actually talk to the artists?", "Yes — that's the whole point of Zikii. Every artist page has a live feed where fans comment and artists reply directly. It's built to feel like a group chat, not a storefront with a contact form."],
  ["Is Zikii free to join?", "Joining and browsing is completely free. You only pay for what you choose to buy — merch, music, tickets, or a winning auction bid."],
];

function scrollTo(id: string) { document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }); }

export default function App() {
  const [menu, setMenu] = useState(false);
  const [openFaq, setOpenFaq] = useState(3);
  return <div className="min-h-screen overflow-x-hidden bg-background text-foreground selection:bg-primary selection:text-primary-foreground">
    <header className="sticky top-0 z-50 border-b-[3px] border-foreground bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-[72px] max-w-[1440px] items-center justify-between px-5 md:px-12">
        <nav className="relative z-10 hidden flex-1 gap-9 text-sm font-bold uppercase md:flex">{nav.map(n => <button key={n} onClick={() => scrollTo(n === "Home" ? "home" : n === "What we offer" ? "offer" : n.toLowerCase())} className="cursor-pointer transition hover:text-primary">{n}</button>)}</nav>
        <button onClick={() => scrollTo("home")} className="cursor-pointer absolute left-1/2 -translate-x-1/2 z-20 flex items-center justify-center h-8 md:h-10">
          <img src={logoSvg} alt="Zikii Logo" className="h-full w-auto" />
        </button>
        <div className="relative z-10 hidden flex-1 justify-end md:flex"><button className="cursor-pointer rounded-full border-2 border-foreground bg-foreground px-6 py-3 text-xs font-bold uppercase text-[#f5eedf] shadow-[0_0_0_0_#171412] transition hover:-translate-y-0.5 hover:shadow-[4px_4px_0_0_#7126d0]">Join the block</button></div>
        <button className="cursor-pointer ml-auto md:hidden" onClick={() => setMenu(!menu)}>{menu ? <X /> : <Menu />}</button>
      </div>
      {menu && <div className="grid gap-3 border-t-2 border-foreground bg-white p-5 text-sm font-bold uppercase md:hidden">{nav.map(n => <button key={n} onClick={() => { setMenu(false); scrollTo(n === "Home" ? "home" : n === "What we offer" ? "offer" : n.toLowerCase()); }} className="cursor-pointer text-left">{n}</button>)}</div>}
    </header>

    <section id="home" className="relative h-[calc(100dvh-72px)] min-h-[680px] max-h-[950px] overflow-hidden bg-[#181a20] px-5 py-16 text-center md:px-20 flex flex-col items-center justify-center">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="absolute left-5 top-6 z-20 rotate-[-2deg] rounded-full border-2 border-foreground bg-[#ffc93c] px-4 py-2 text-xs font-bold md:left-20 md:top-8">★ New here? This is your artist's front door.</motion.div>
      <HeroImage src={imgCrowd} className="left-[-74px] top-[21%] h-[31%] w-[316px] md:left-[-8px] md:top-[16%] md:h-[42%] md:w-[31vw] md:max-w-[453px]" />
      <HeroImage src={imgMic} className="left-[-20px] top-[69%] h-[28%] w-[250px] md:left-0 md:top-[63%] md:h-[39%] md:w-[22vw] md:max-w-[318px]" />
      <HeroImage src={imgTickets} className="left-[155px] top-[68%] h-[29%] w-[260px] md:left-[336px] md:top-[65%] md:h-[39%] md:w-[22vw] md:max-w-[318px]" />
      <HeroImage src={imgStreet} className="right-[-66px] top-[24%] h-[34%] w-[280px] md:right-[-8px] md:top-[20%] md:h-[42%] md:w-[31vw] md:max-w-[453px]" />
      <HeroImage src={imgClothes} className="bottom-[13%] right-[78px] h-[27%] w-[255px] md:bottom-[14%] md:right-[310px] md:h-[39%] md:w-[22vw] md:max-w-[318px]" />
      <HeroImage src={imgGold} className="bottom-[10%] right-[-165px] h-[32%] w-[250px] md:bottom-[14%] md:right-[-52px] md:h-[39%] md:w-[22vw] md:max-w-[318px]" />
      <div className="relative z-10 mx-auto max-w-5xl font-display text-[clamp(4.4rem,12vw,8.75rem)] leading-[.95] text-white"><p>YOUR FAVORITE</p><p className="text-primary">ARTISTS,</p><p>UP CLOSE.</p></div>
      <button onClick={() => scrollTo("offer")} className="relative z-20 mt-8 md:mt-12 rounded-full bg-[#f5eedf] px-7 py-4 text-sm font-bold text-foreground transition hover:scale-105">See what's dropping →</button>
    </section>

    <div className="-my-1 rotate-[-1.2deg] border-y-[3px] border-foreground bg-foreground py-5 text-[#f5eedf]"><motion.div animate={{ x: [0, -650] }} transition={{ repeat: Infinity, duration: 18, ease: "linear" }} className="flex w-max gap-10 font-display text-2xl">{[...marquee, ...marquee, ...marquee].map((m, i) => <span key={i}>{m} <b className="mx-6 text-primary">✦</b></span>)}</motion.div></div>

    <section id="about" className="relative overflow-hidden bg-[#181a20] px-5 py-24 text-white md:px-20 md:py-28">
      <img src={imgAbout} alt="Concert crowd background" className="absolute inset-0 h-full w-full object-cover opacity-35" />
      <div className="relative z-10 mx-auto max-w-7xl">
        <p className="mb-8 text-sm font-bold text-primary">01 - About Zikii</p>
        <h2 className="font-display text-[clamp(3rem,8vw,4.5rem)] leading-[1.05]">NOT A SHOP. A HANGOUT.</h2>
        <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_420px]">
          <div className="space-y-7">
            <h3 className="font-display text-4xl leading-tight">Most platforms put a wall between an artist and the people who show up for them. <span className="text-primary">ZIKII TEARS THAT WALL DOWN.</span></h3>
            <p className="max-w-3xl leading-8 text-[#eee8da]">We built Zikii as a place where big-name artists — musicians, designers, writers, creators of every kind — show up as themselves, not as a brand account. You'll find their merch and clothing lines, their books, and honestly just everything about their work, sitting right next to a comment from a fan they actually replied to.

              It's social first. Casual, loud, a little messy in the best way — like a group chat that turned into a marketplace. Artists post, fans react, drops happen in real time, and once a month things get especially interesting with a live auction nobody wants to miss.</p>
          </div>
          <div className="grid gap-4">
            {[["200+", "Big-name artists running their own space on Zikii — music, fashion, books, and beyond."], ["1ST", "Zikii is often where new albums go live before they hit any streaming platform."], ["LAST FRI", "Every month, one night is reserved for the auction — the artists' biggest, rarest pieces, mostly clothes."]].map(s => <div key={s[0]} className="rounded-[18px] bg-[#181a20] p-6"><b className="font-display text-4xl text-primary">{s[0]}</b><p className="mt-2 text-sm leading-6">{s[1]}</p></div>)}
          </div>
        </div>
      </div>
      <div className="absolute right-[5%] top-[10%] hidden h-[240px] w-[350px] lg:block">
        <motion.div
          whileHover={{ scale: 1.1, rotate: 0 }}
          initial={{ opacity: 0, scale: 0.9, rotate: 6 }}
          animate={{ opacity: 1, scale: 1 }}
          className="absolute left-0 top-[20px] -rotate-3 cursor-pointer bg-[#7126d0] text-[#f5eedf] border-2 border-[#171412] px-[18px] py-[12px] rounded-[14px] font-bold text-[13px] shadow-[6px_6px_0_0_#171412]"
        >
          🎧 First-drop albums
        </motion.div>
        <motion.div
          whileHover={{ scale: 1.1, rotate: 0 }}
          initial={{ opacity: 0, scale: 0.9, rotate: 3 }}
          animate={{ opacity: 1, scale: 1 }}
          className="absolute left-[80px] top-[110px] rotate-3 cursor-pointer bg-[#1e8e5a] text-[#f5eedf] border-2 border-[#171412] px-[18px] py-[12px] rounded-[14px] font-bold text-[13px] shadow-[6px_6px_0_0_#171412]"
        >
          🔨 Last friday auctions
        </motion.div>
        <motion.div
          whileHover={{ scale: 1.1, rotate: 0 }}
          initial={{ opacity: 0, scale: 0.9, rotate: -5 }}
          animate={{ opacity: 1, scale: 1 }}
          className="absolute left-[200px] top-[30px] -rotate-6 cursor-pointer bg-[#f5eedf] text-[#171412] border-2 border-[#171412] px-[18px] py-[12px] rounded-[14px] font-bold text-[13px] shadow-[6px_6px_0_0_#171412]"
        >
          🎟 Meetup tickets
        </motion.div>
      </div>
    </section>

    <section id="offer" className="px-5 py-24 md:px-20"><p className="mb-8 text-sm font-bold text-primary">02 - What We Offer</p><h2 className="mb-12 font-display text-[clamp(3rem,8vw,4.5rem)] leading-[1.05]">EVERYTHING THE ARTIST'S GOT.</h2><div className="grid gap-6 md:grid-cols-2">{offers.map(o => <motion.article whileHover={{ y: -6, scale: 1.01 }} key={o[0]} className="group relative grid min-h-[365px] place-items-center overflow-hidden rounded-[22px] p-8 text-center text-white"><img src={o[2]} alt="" className="absolute inset-0 h-full w-full object-cover transition duration-500 md:group-hover:scale-105" /><div className="absolute inset-0 bg-black/55 md:bg-black/0 transition duration-300 md:group-hover:bg-black/65" /><div className="relative translate-y-0 opacity-100 md:translate-y-6 md:opacity-0 transition duration-300 md:group-hover:translate-y-0 md:group-hover:opacity-100"><h3 className="font-display text-3xl">{o[0]}</h3><p className="mx-auto mt-6 max-w-xl leading-7">{o[1]}</p><div className="mt-8 flex flex-wrap justify-center gap-2">{o[3].map(t => <span key={t} className="rounded-full border-2 border-foreground bg-white px-3 py-1 text-xs font-bold text-foreground">{t}</span>)}</div></div></motion.article>)}</div><div className="mt-10 overflow-hidden rounded-[26px] border-[3px] border-foreground bg-primary p-8 text-[#f5eedf] transition-all duration-300 shadow-[10px_10px_0_0_#171412] md:shadow-[0_0_0_0_#171412] md:hover:-translate-x-[10px] md:hover:-translate-y-[10px] md:hover:shadow-[10px_10px_0_0_#171412] md:flex md:items-center md:justify-between md:p-12"><div><span className="inline-block -rotate-3 rounded-full border-2 border-foreground bg-[#ffc93c] px-3 py-1 text-xs font-bold text-foreground">Happens every month</span><h3 className="mt-5 font-display text-5xl">LAST FRIDAY.<br />THE BIG AUCTION.</h3><p className="mt-4 max-w-2xl leading-7 text-[#ffe3dd]">One night for the biggest pieces — mostly clothes, sometimes one-of-ones. Highest bid wins.</p></div><button className="cursor-pointer mt-8 flex items-center gap-2 rounded-full bg-foreground px-6 py-4 text-sm font-bold md:mt-0">How auctions work <ArrowRight size={16} /></button></div></section>

    <section id="faq" className="bg-[#181a20] px-5 py-24 text-[#f5eedf] md:px-20"><p className="mb-8 text-sm font-bold text-primary">03 - FAQ</p><h2 className="mb-10 font-display text-[clamp(3rem,8vw,4.5rem)]">QUICK QUESTIONS.</h2><div className="max-w-[900px]">{faqs.map((f, i) => <button key={f[0]} onClick={() => setOpenFaq(openFaq === i ? -1 : i)} className="cursor-pointer w-full border-b-2 border-[#3a352e] py-6 text-left"><span className="flex items-center justify-between gap-6 text-xl font-medium"><span>{f[0]}</span><span className={`grid size-8 place-items-center rounded-full border-2 ${openFaq === i ? "border-[#f5eedf] bg-foreground" : "border-[#f5eedf] bg-foreground"}`}>{openFaq === i ? "−" : "+"}</span></span><motion.div initial={false} animate={{ height: openFaq === i ? "auto" : 0, opacity: openFaq === i ? 1 : 0 }} className="overflow-hidden"><p className="pt-4 leading-7 text-[#d8d2c4]">{f[1]}</p></motion.div></button>)}</div></section>

    <footer className="border-t-[3px] border-foreground px-5 py-14 md:px-20"><div className="flex flex-col justify-between gap-10 md:flex-row"><img src={logoSvg} alt="Zikii Logo" className="h-8 w-auto self-start" /><div className="grid gap-10 text-sm sm:grid-cols-3">{["ZIKII:About,What We Offer,FAQ", "FOR ARTISTS:Open your page,Host an auction", "CONNECT:Instagram,Twitter X"].map(col => { const [h, items] = col.split(":"); return <div key={h}><b className="text-xs text-primary">{h}</b>{items.split(",").map(x => { const target = x === "About" ? "about" : x === "What We Offer" ? "offer" : x === "FAQ" ? "faq" : null; if (target) { return <button key={x} onClick={() => scrollTo(target)} className="cursor-pointer block mt-3 text-left opacity-70 hover:opacity-100 hover:text-primary transition">{x}</button> } return <button key={x} onClick={() => scrollTo("home")} className="cursor-pointer block mt-3 text-left opacity-70 hover:opacity-100 hover:text-primary transition">{x}</button> })}</div> })}</div></div><div className="mt-12 flex flex-col justify-between gap-3 text-xs font-medium opacity-55 md:flex-row"><p>© 2026 Zikii. Made for artists and the people who show up for them.</p><p>Based in Kigali.</p></div></footer>
  </div>;
}

function HeroImage({ src, className }: { src: string; className: string }) { return <motion.img src={src} alt="Zikii artist marketplace collage" initial={{ opacity: 0, scale: .95 }} animate={{ opacity: .72, scale: 1 }} transition={{ duration: .7 }} className={`absolute z-0 object-cover ${className}`} />; }
