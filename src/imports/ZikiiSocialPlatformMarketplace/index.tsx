import imgFrame37666 from "./7912f917b6c4dd21da0ecd30c1829ed0b473bc1f.png";
import imgFrame37665 from "./cc0ddb19e3ca5448ade92fd4d453f37c6b39c87f.png";
import imgFrame37668 from "./6d39673d39cf14bf192dc5df2108c65c66eb9267.png";
import imgFrame37670 from "./e58a3119c1e107cff3d4f0235e56482c5d042966.png";
import imgFrame37667 from "./c07aa1c5957ff6de5da58e0f2a5258b93f5fdaaa.png";
import imgFrame37664 from "./237db2e1e7a990c69aa6fc335c342b89f8d38a03.png";
import imgHero from "./8c628c2cdf8fdb8286dd05d4be6f86ce51e5c795.png";
import imgCardMerch from "./c9d561523b8efa3b852339fcafa155c56839dae8.png";
import imgCardMerch1 from "./13afa1fccd562f696b140d932d0e30d143d8ef50.png";
import imgCardMerch2 from "./bd2e16dbf6cb8a0f62a70915edbd32a10ebd975f.png";
import imgCardMerch3 from "./54959f962c35c207ead340bf6f7acbe32a8157f1.png";
import logoImage from "./logo.svg";

function Frame1() {
  return (
    <div className="[word-break:break-word] content-stretch flex font-['Space_Grotesk:Medium',sans-serif] font-medium gap-[36px] items-center leading-[normal] relative shrink-0 text-[#171412] text-[14px] whitespace-nowrap">
      <p className="relative shrink-0">HOME</p>
      <p className="relative shrink-0">ABOUT</p>
      <p className="relative shrink-0">WHAT WE OFFER</p>
      <p className="relative shrink-0">FAQ</p>
    </div>
  );
}

function Frame() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0">
      <p className="[word-break:break-word] font-['Post_No_Bills_Jaffna_ExtraBold:Regular',sans-serif] leading-[0] not-italic relative shrink-0 text-[0px] text-black tracking-[-0.408px] whitespace-nowrap">
        <img src={logoImage} alt="logo" />
        {/* <span className="leading-[22px] text-[40px]">ZIKII</span>
        <span className="leading-[22px] text-[#7126d0] text-[40px]">.</span> */}
      </p>
    </div>
  );
}

function Logo() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-[325px]" data-name="logo">
      <Frame />
    </div>
  );
}

function BtnJoin() {
  return (
    <div className="bg-[#171412] content-stretch flex items-center justify-center px-[22px] py-[12px] relative rounded-[100px] shrink-0" data-name="btn-join">
      <div aria-hidden className="absolute border-2 border-[#171412] border-solid inset-0 pointer-events-none rounded-[100px]" />
      <p className="[word-break:break-word] font-['Space_Grotesk:Bold',sans-serif] font-bold leading-[normal] relative shrink-0 text-[#f5eedf] text-[13px] whitespace-nowrap">JOIN THE BLOCK</p>
    </div>
  );
}

function NavLinks() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center justify-between min-w-px relative" data-name="nav-links">
      <Frame1 />
      <Logo />
      <BtnJoin />
    </div>
  );
}

function Navbar() {
  return (
    <div className="bg-white h-[72px] relative shrink-0 w-full" data-name="navbar">
      <div aria-hidden className="absolute border-[#171412] border-b-3 border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between px-[48px] relative size-full">
          <NavLinks />
        </div>
      </div>
    </div>
  );
}

function Frame4() {
  return (
    <div className="absolute h-[380px] left-0 top-[-21px] w-[453px]">
      <div aria-hidden className="absolute inset-0 pointer-events-none">
        <img alt="" className="absolute max-w-none object-cover size-full" src={imgFrame37666} />
        <div className="absolute bg-[rgba(24,26,32,0.4)] inset-0" />
      </div>
    </div>
  );
}

function Frame3() {
  return (
    <div className="h-[350px] relative shrink-0 w-[318px]">
      <div aria-hidden className="absolute inset-0 pointer-events-none">
        <img alt="" className="absolute max-w-none object-cover size-full" src={imgFrame37665} />
        <div className="absolute bg-[rgba(24,26,32,0.4)] inset-0" />
      </div>
    </div>
  );
}

function Frame6() {
  return (
    <div className="h-[350px] relative shrink-0 w-[318px]">
      <div aria-hidden className="absolute inset-0 pointer-events-none">
        <img alt="" className="absolute max-w-none object-cover size-full" src={imgFrame37668} />
        <div className="absolute bg-[rgba(24,26,32,0.4)] inset-0" />
      </div>
    </div>
  );
}

function Frame8() {
  return (
    <div className="absolute content-stretch flex gap-[18px] items-center left-[-53px] top-[376px]">
      <Frame3 />
      <Frame6 />
    </div>
  );
}

function Frame9() {
  return (
    <div className="absolute h-[540px] left-[-117px] top-[220px] w-[545px]">
      <Frame4 />
      <Frame8 />
    </div>
  );
}

function Frame7() {
  return (
    <div className="absolute h-[380px] left-[-80px] top-[10px] w-[453px]">
      <div aria-hidden className="absolute inset-0 pointer-events-none">
        <img alt="" className="absolute max-w-none object-cover size-full" src={imgFrame37670} />
        <div className="absolute bg-[rgba(24,26,32,0.4)] inset-0" />
      </div>
    </div>
  );
}

function Frame5() {
  return (
    <div className="h-[350px] relative shrink-0 w-[318px]">
      <div aria-hidden className="absolute inset-0 pointer-events-none">
        <img alt="" className="absolute max-w-none object-cover size-full" src={imgFrame37667} />
        <div className="absolute bg-[rgba(24,26,32,0.4)] inset-0" />
      </div>
    </div>
  );
}

function Frame2() {
  return (
    <div className="h-[350px] relative shrink-0 w-[318px]">
      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgFrame37664} />
    </div>
  );
}

function Frame10() {
  return (
    <div className="absolute content-stretch flex gap-[18px] items-center left-[-177px] top-[408px]">
      <Frame5 />
      <Frame2 />
    </div>
  );
}

function Frame11() {
  return (
    <div className="absolute h-[552px] left-[1178px] top-[224px] w-[453px]">
      <Frame7 />
      <Frame10 />
    </div>
  );
}

function Headline() {
  return (
    <div className="[word-break:break-word] absolute content-stretch flex flex-col font-['Anton:Regular',sans-serif] items-center justify-center leading-[0.95] left-[97px] not-italic right-[63px] text-[140px] top-[89px] whitespace-nowrap" data-name="headline">
      <p className="relative shrink-0 text-white">YOUR FAVORITE</p>
      <p className="relative shrink-0 text-[#7126d0]">ARTISTS,</p>
      <p className="relative shrink-0 text-white">UP CLOSE.</p>
    </div>
  );
}

function HeroCta() {
  return (
    <div className="absolute bg-[#f5eedf] content-stretch flex items-center justify-center left-[609px] px-[28px] py-[16px] rounded-[100px] top-[609px]" data-name="hero-cta">
      <p className="[word-break:break-word] font-['Space_Grotesk:Bold',sans-serif] font-bold leading-[normal] relative shrink-0 text-[#171412] text-[15px] whitespace-nowrap">{`See what's dropping →`}</p>
    </div>
  );
}

function BadgePill() {
  return (
    <div className="absolute flex h-[40.858px] items-center justify-center left-[82px] top-[69px] w-[283.909px]">
      <div className="-rotate-2 flex-none">
        <div className="bg-[#ffc93c] content-stretch flex items-center px-[14px] py-[8px] relative rounded-[999px]" data-name="badge-pill">
          <div aria-hidden className="absolute border-2 border-[#171412] border-solid inset-0 pointer-events-none rounded-[999px]" />
          <p className="[word-break:break-word] font-['Space_Grotesk:Bold','Noto_Sans:Bold','Noto_Sans_Math:Regular','Noto_Sans_Symbols:Bold','Noto_Sans_Symbols2:Regular',sans-serif] font-bold leading-[normal] relative shrink-0 text-[#171412] text-[12px] whitespace-nowrap">{`★ New here? This is your artist's front door.`}</p>
        </div>
      </div>
    </div>
  );
}

function Hero() {
  return (
    <div className="bg-[#181a20] h-[966.858px] overflow-clip relative shrink-0 w-[1440px]" data-name="hero">
      <Frame9 />
      <Frame11 />
      <Headline />
      <HeroCta />
      <BadgePill />
    </div>
  );
}

function Marquee() {
  return (
    <div className="flex h-[99.142px] items-center justify-center relative shrink-0 w-full">
      <div className="flex-none rotate-[-1.2deg] w-full">
        <div className="bg-[#171412] relative w-full" data-name="marquee">
          <div className="[word-break:break-word] content-stretch flex gap-[48px] items-center leading-[normal] overflow-clip py-[18px] relative rounded-[inherit] size-full whitespace-nowrap">
            <p className="font-['Anton:Regular',sans-serif] not-italic relative shrink-0 text-[#f5eedf] text-[22px]">MERCH DROPS</p>
            <p className="font-['Anton:Regular','Noto_Sans:Regular','Noto_Sans_Math:Regular','Noto_Sans_Symbols:Regular','Noto_Sans_Symbols2:Regular',sans-serif] relative shrink-0 text-[#7126d0] text-[16px]" style={{ fontVariationSettings: '"CTGR" 0, "wdth" 100, "wght" 400' }}>
              ✦
            </p>
            <p className="font-['Anton:Regular',sans-serif] not-italic relative shrink-0 text-[#f5eedf] text-[22px]">UNRELEASED ALBUMS</p>
            <p className="font-['Anton:Regular','Noto_Sans:Regular','Noto_Sans_Math:Regular','Noto_Sans_Symbols:Regular','Noto_Sans_Symbols2:Regular',sans-serif] relative shrink-0 text-[#7126d0] text-[16px]" style={{ fontVariationSettings: '"CTGR" 0, "wdth" 100, "wght" 400' }}>
              ✦
            </p>
            <p className="font-['Anton:Regular',sans-serif] not-italic relative shrink-0 text-[#f5eedf] text-[22px]">MEETUP TICKETS</p>
            <p className="font-['Anton:Regular','Noto_Sans:Regular','Noto_Sans_Math:Regular','Noto_Sans_Symbols:Regular','Noto_Sans_Symbols2:Regular',sans-serif] relative shrink-0 text-[#7126d0] text-[16px]" style={{ fontVariationSettings: '"CTGR" 0, "wdth" 100, "wght" 400' }}>
              ✦
            </p>
            <p className="font-['Anton:Regular',sans-serif] not-italic relative shrink-0 text-[#f5eedf] text-[22px]">LAST FRIDAY AUCTIONS</p>
            <p className="font-['Anton:Regular','Noto_Sans:Regular','Noto_Sans_Math:Regular','Noto_Sans_Symbols:Regular','Noto_Sans_Symbols2:Regular',sans-serif] relative shrink-0 text-[#7126d0] text-[16px]" style={{ fontVariationSettings: '"CTGR" 0, "wdth" 100, "wght" 400' }}>
              ✦
            </p>
            <p className="font-['Anton:Regular',sans-serif] not-italic relative shrink-0 text-[#f5eedf] text-[22px]">DIRECT FROM THE ARTIST</p>
            <p className="font-['Anton:Regular','Noto_Sans:Regular','Noto_Sans_Math:Regular','Noto_Sans_Symbols:Regular','Noto_Sans_Symbols2:Regular',sans-serif] relative shrink-0 text-[#7126d0] text-[16px]" style={{ fontVariationSettings: '"CTGR" 0, "wdth" 100, "wght" 400' }}>
              ✦
            </p>
            <p className="font-['Anton:Regular',sans-serif] not-italic relative shrink-0 text-[#f5eedf] text-[22px]">MERCH DROPS</p>
            <p className="font-['Anton:Regular','Noto_Sans:Regular','Noto_Sans_Math:Regular','Noto_Sans_Symbols:Regular','Noto_Sans_Symbols2:Regular',sans-serif] relative shrink-0 text-[#7126d0] text-[16px]" style={{ fontVariationSettings: '"CTGR" 0, "wdth" 100, "wght" 400' }}>
              ✦
            </p>
            <p className="font-['Anton:Regular',sans-serif] not-italic relative shrink-0 text-[#f5eedf] text-[22px]">UNRELEASED ALBUMS</p>
            <p className="font-['Anton:Regular','Noto_Sans:Regular','Noto_Sans_Math:Regular','Noto_Sans_Symbols:Regular','Noto_Sans_Symbols2:Regular',sans-serif] relative shrink-0 text-[#7126d0] text-[16px]" style={{ fontVariationSettings: '"CTGR" 0, "wdth" 100, "wght" 400' }}>
              ✦
            </p>
            <p className="font-['Anton:Regular',sans-serif] not-italic relative shrink-0 text-[#f5eedf] text-[22px]">MEETUP TICKETS</p>
          </div>
          <div aria-hidden className="absolute border-[#171412] border-b-3 border-solid border-t-3 inset-0 pointer-events-none" />
        </div>
      </div>
    </div>
  );
}

function YellowLine() {
  return <div className="bg-[#7126d0] h-[3px] relative shrink-0 w-[24px]" data-name="yellow-line" />;
}

function Eyebrow() {
  return (
    <div className="absolute content-stretch flex gap-[12px] items-center left-[80px] top-[100px]" data-name="eyebrow">
      <YellowLine />
      <p className="[word-break:break-word] font-['Space_Grotesk:Medium',sans-serif] font-medium leading-[normal] relative shrink-0 text-[#7126d0] text-[13px] whitespace-nowrap">01 - About Zikii</p>
    </div>
  );
}

function AboutLeft() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[28px] items-start min-w-px relative text-white" data-name="about-left">
      <p className="font-['Anton:Regular',sans-serif] leading-[0] not-italic relative shrink-0 text-[34px] w-full">
        <span className="leading-[1.25]">{`Most platforms put a wall between an artist and the people who show up for them. `}</span>
        <span className="leading-[1.25] text-[#7126d0]">ZIKII TEARS THAT WALL DOWN.</span>
      </p>
      <p className="font-['Space_Grotesk:Regular',sans-serif] font-normal leading-[1.75] relative shrink-0 text-[16px] w-full">We built Zikii as a place where big-name artists show up as themselves, not as a brand account. You will find their merch and clothing lines, their books, and everything about their work, sitting next to a comment from a fan they actually replied to.</p>
      <p className="font-['Space_Grotesk:Regular',sans-serif] font-normal leading-[1.75] relative shrink-0 text-[16px] w-full">It is social first. Casual, loud, a little messy in the best way - like a group chat that turned into a marketplace. Artists post, fans react, drops happen in real time, and once a month things get especially interesting with a live auction nobody wants to miss.</p>
    </div>
  );
}

function StatCard() {
  return (
    <div className="bg-[#181a20] relative rounded-[18px] shrink-0 w-full" data-name="stat-card-1">
      <div className="[word-break:break-word] content-stretch flex flex-col gap-[8px] items-start p-[24px] relative size-full">
        <p className="font-['Anton:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#7126d0] text-[32px] whitespace-nowrap">200+</p>
        <p className="font-['Space_Grotesk:Regular',sans-serif] font-normal leading-[1.65] min-w-full relative shrink-0 text-[14px] text-white w-[min-content]">Big-name artists running their own space on Zikii - music, fashion, books, and beyond.</p>
      </div>
    </div>
  );
}

function StatCard1() {
  return (
    <div className="bg-[#181a20] relative rounded-[18px] shrink-0 w-full" data-name="stat-card-2">
      <div className="[word-break:break-word] content-stretch flex flex-col gap-[8px] items-start p-[24px] relative size-full">
        <p className="font-['Anton:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#7126d0] text-[32px] whitespace-nowrap">1ST</p>
        <p className="font-['Space_Grotesk:Regular',sans-serif] font-normal leading-[1.65] min-w-full relative shrink-0 text-[14px] text-white w-[min-content]">Zikii is often where new albums go live before they hit any streaming platform.</p>
      </div>
    </div>
  );
}

function StatCard2() {
  return (
    <div className="bg-[#181a20] relative rounded-[18px] shrink-0 w-full" data-name="stat-card-3">
      <div className="[word-break:break-word] content-stretch flex flex-col gap-[8px] items-start p-[24px] relative size-full">
        <p className="font-['Anton:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#7126d0] text-[32px] whitespace-nowrap">LAST FRI</p>
        <p className="font-['Space_Grotesk:Regular',sans-serif] font-normal leading-[1.65] min-w-full relative shrink-0 text-[14px] text-white w-[min-content]">{`Every month, one night is reserved for the auction - the artist's biggest, rarest pieces, mostly clothes.`}</p>
      </div>
    </div>
  );
}

function AboutRight() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-[420px]" data-name="about-right">
      <StatCard />
      <StatCard1 />
      <StatCard2 />
    </div>
  );
}

function AboutSplit() {
  return (
    <div className="absolute content-stretch flex gap-[72px] items-start left-[80px] top-[289px] w-[1280px]" data-name="about-split">
      <AboutLeft />
      <AboutRight />
    </div>
  );
}

function Sticker1() {
  return (
    <div className="absolute flex h-[57.815px] items-center justify-center left-[324px] top-0 w-[152.355px]">
      <div className="-rotate-5 flex-none">
        <div className="bg-[#f5eedf] content-stretch drop-shadow-[6px_6px_0px_#171412] flex items-center px-[18px] py-[14px] relative rounded-[14px]" data-name="sticker-2">
          <div aria-hidden className="absolute border-2 border-[#171412] border-solid inset-0 pointer-events-none rounded-[14px]" />
          <p className="[word-break:break-word] font-['Space_Grotesk:Bold',sans-serif] font-bold leading-[normal] relative shrink-0 text-[#171412] text-[13px] whitespace-nowrap">🎟 Meetup tickets</p>
        </div>
      </div>
    </div>
  );
}

function Sticker2() {
  return (
    <div className="absolute flex h-[54.306px] items-center justify-center left-[83px] top-[115px] w-[181.11px]">
      <div className="flex-none rotate-3">
        <div className="bg-[#1e8e5a] content-stretch drop-shadow-[6px_6px_0px_#171412] flex items-center px-[18px] py-[14px] relative rounded-[14px]" data-name="sticker-3">
          <div aria-hidden className="absolute border-2 border-[#171412] border-solid inset-0 pointer-events-none rounded-[14px]" />
          <p className="[word-break:break-word] font-['Space_Grotesk:Bold',sans-serif] font-bold leading-[normal] relative shrink-0 text-[#f5eedf] text-[13px] whitespace-nowrap">🔨 Last friday auctions</p>
        </div>
      </div>
    </div>
  );
}

function StickersArea() {
  return (
    <div className="absolute h-[230.018px] left-[940px] top-[50px] w-[656px]" data-name="stickers-area">
      <Sticker1 />
      <Sticker2 />
    </div>
  );
}

function Sticker() {
  return (
    <div className="absolute flex h-[61.896px] items-center justify-center left-[772px] top-[103px] w-[167.805px]">
      <div className="flex-none rotate-6">
        <div className="bg-[#6c3ef4] content-stretch drop-shadow-[6px_6px_0px_#171412] flex items-center px-[18px] py-[14px] relative rounded-[14px]" data-name="sticker-1">
          <div aria-hidden className="absolute border-2 border-[#171412] border-solid inset-0 pointer-events-none rounded-[14px]" />
          <p className="[word-break:break-word] font-['Space_Grotesk:Bold',sans-serif] font-bold leading-[normal] relative shrink-0 text-[#f5eedf] text-[13px] whitespace-nowrap">🎧 First-drop albums</p>
        </div>
      </div>
    </div>
  );
}

function Hero1() {
  return (
    <div className="h-[841px] overflow-clip relative shrink-0 w-[1440px]" data-name="hero">
      <div aria-hidden className="absolute inset-0 pointer-events-none">
        <img alt="" className="absolute max-w-none object-cover size-full" src={imgHero} />
        <div className="absolute bg-[rgba(24,26,32,0.6)] inset-0" />
      </div>
      <Eyebrow />
      <p className="[word-break:break-word] absolute font-['Anton:Regular',sans-serif] leading-[1.05] left-[80px] not-italic text-[72px] text-white top-[165px] w-[1280px]">NOT A SHOP. A HANGOUT.</p>
      <AboutSplit />
      <StickersArea />
      <Sticker />
    </div>
  );
}

function Frame12() {
  return (
    <div className="[word-break:break-word] absolute content-stretch flex flex-col gap-[27px] items-center left-0 right-0 text-white top-0">
      <p className="font-['Anton:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[25px] whitespace-nowrap">MERCH AND CLOTHES</p>
      <p className="font-['Space_Grotesk:Regular',sans-serif] font-normal leading-[1.7] min-w-full relative shrink-0 text-[15px] w-[min-content]">Hoodies, tees, hats, and full clothing lines dropped straight by the artist - plus books and any other project they want their fans to actually hold.</p>
    </div>
  );
}

function Tag() {
  return (
    <div className="bg-white content-stretch flex items-start px-[10px] py-[5px] relative rounded-[100px] shrink-0" data-name="tag">
      <div aria-hidden className="absolute border-2 border-[#171412] border-solid inset-0 pointer-events-none rounded-[100px]" />
      <p className="[word-break:break-word] font-['Space_Grotesk:Medium',sans-serif] font-medium leading-[normal] relative shrink-0 text-[#171412] text-[11px] whitespace-nowrap">Limited drops</p>
    </div>
  );
}

function Tag1() {
  return (
    <div className="bg-white content-stretch flex items-start px-[10px] py-[5px] relative rounded-[100px] shrink-0" data-name="tag">
      <div aria-hidden className="absolute border-2 border-[#171412] border-solid inset-0 pointer-events-none rounded-[100px]" />
      <p className="[word-break:break-word] font-['Space_Grotesk:Medium',sans-serif] font-medium leading-[normal] relative shrink-0 text-[#171412] text-[11px] whitespace-nowrap">Direct from artist</p>
    </div>
  );
}

function Tags() {
  return (
    <div className="absolute content-stretch flex gap-[8px] items-start left-[173.5px] top-[202px]" data-name="tags">
      <Tag />
      <Tag1 />
    </div>
  );
}

function Frame13() {
  return (
    <div className="h-[146px] relative shrink-0 w-full">
      <Frame12 />
      <Tags />
    </div>
  );
}

function CardMerch() {
  return (
    <div className="flex-[1_0_0] h-[365px] min-w-px relative rounded-[22px]" data-name="card-merch">
      <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[22px]">
        <img alt="" className="absolute max-w-none object-cover rounded-[22px] size-full" src={imgCardMerch} />
        <div className="absolute bg-[rgba(29,30,32,0.6)] inset-0 rounded-[22px]" />
      </div>
      <div className="flex flex-col items-center justify-center size-full">
        <div className="content-stretch flex flex-col items-center justify-center p-[34px] relative size-full">
          <Frame13 />
        </div>
      </div>
    </div>
  );
}

function Frame15() {
  return (
    <div className="[word-break:break-word] absolute content-stretch flex flex-col gap-[27px] items-center left-0 right-0 text-white top-0">
      <p className="font-['Anton:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[25px] whitespace-nowrap">FIRST-DROP MUSIC</p>
      <p className="font-['Space_Grotesk:Regular',sans-serif] font-normal leading-[1.7] min-w-full relative shrink-0 text-[15px] w-[min-content]">Buy albums and singles before they release anywhere else. Artists use Zikii to give their real fans first access, first listen, first everything.</p>
    </div>
  );
}

function Tag2() {
  return (
    <div className="bg-white content-stretch flex items-start px-[10px] py-[5px] relative rounded-[100px] shrink-0" data-name="tag">
      <div aria-hidden className="absolute border-2 border-[#171412] border-solid inset-0 pointer-events-none rounded-[100px]" />
      <p className="[word-break:break-word] font-['Space_Grotesk:Medium',sans-serif] font-medium leading-[normal] relative shrink-0 text-[#171412] text-[11px] whitespace-nowrap">Pre-release</p>
    </div>
  );
}

function Tag3() {
  return (
    <div className="bg-white content-stretch flex items-start px-[10px] py-[5px] relative rounded-[100px] shrink-0" data-name="tag">
      <div aria-hidden className="absolute border-2 border-[#171412] border-solid inset-0 pointer-events-none rounded-[100px]" />
      <p className="[word-break:break-word] font-['Space_Grotesk:Medium',sans-serif] font-medium leading-[normal] relative shrink-0 text-[#171412] text-[11px] whitespace-nowrap">Fans first</p>
    </div>
  );
}

function Tags1() {
  return (
    <div className="absolute content-stretch flex gap-[8px] items-start left-[203.5px] top-[202px]" data-name="tags">
      <Tag2 />
      <Tag3 />
    </div>
  );
}

function Frame14() {
  return (
    <div className="h-[146px] relative shrink-0 w-full">
      <Frame15 />
      <Tags1 />
    </div>
  );
}

function CardMerch1() {
  return (
    <div className="flex-[1_0_0] h-[365px] min-w-px relative rounded-[22px]" data-name="card-merch">
      <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[22px]">
        <img alt="" className="absolute max-w-none object-cover rounded-[22px] size-full" src={imgCardMerch1} />
        <div className="absolute bg-[rgba(29,30,32,0.6)] inset-0 rounded-[22px]" />
      </div>
      <div className="flex flex-col items-center justify-center size-full">
        <div className="content-stretch flex flex-col items-center justify-center p-[34px] relative size-full">
          <Frame14 />
        </div>
      </div>
    </div>
  );
}

function Row() {
  return (
    <div className="content-stretch flex gap-[24px] items-center relative shrink-0 w-full" data-name="row-1">
      <CardMerch />
      <CardMerch1 />
    </div>
  );
}

function Frame17() {
  return (
    <div className="[word-break:break-word] absolute content-stretch flex flex-col gap-[27px] items-center left-0 right-0 text-white top-0">
      <p className="font-['Anton:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[25px] whitespace-nowrap">TICKETS AND MEETUPS</p>
      <p className="font-['Space_Grotesk:Regular',sans-serif] font-normal leading-[1.7] min-w-full relative shrink-0 text-[15px] text-center w-[min-content]">Grab tickets to meetups, listening sessions, and pop-ups - including the rare drops where an artist books people to travel and hang out with them directly.</p>
    </div>
  );
}

function Tag4() {
  return (
    <div className="bg-white content-stretch flex items-start px-[10px] py-[5px] relative rounded-[100px] shrink-0" data-name="tag">
      <div aria-hidden className="absolute border-2 border-[#171412] border-solid inset-0 pointer-events-none rounded-[100px]" />
      <p className="[word-break:break-word] font-['Space_Grotesk:Medium',sans-serif] font-medium leading-[normal] relative shrink-0 text-[#171412] text-[11px] whitespace-nowrap">IRL events</p>
    </div>
  );
}

function Tag5() {
  return (
    <div className="bg-white content-stretch flex items-start px-[10px] py-[5px] relative rounded-[100px] shrink-0" data-name="tag">
      <div aria-hidden className="absolute border-2 border-[#171412] border-solid inset-0 pointer-events-none rounded-[100px]" />
      <p className="[word-break:break-word] font-['Space_Grotesk:Medium',sans-serif] font-medium leading-[normal] relative shrink-0 text-[#171412] text-[11px] whitespace-nowrap">Travel- with-artist</p>
    </div>
  );
}

function Tags2() {
  return (
    <div className="absolute content-stretch flex gap-[8px] items-start left-[173.5px] top-[202px]" data-name="tags">
      <Tag4 />
      <Tag5 />
    </div>
  );
}

function Frame16() {
  return (
    <div className="h-[146px] relative shrink-0 w-full">
      <Frame17 />
      <Tags2 />
    </div>
  );
}

function CardMerch2() {
  return (
    <div className="flex-[1_0_0] h-[365px] min-w-px relative rounded-[22px]" data-name="card-merch">
      <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[22px]">
        <img alt="" className="absolute max-w-none object-cover rounded-[22px] size-full" src={imgCardMerch2} />
        <div className="absolute bg-[rgba(29,30,32,0.6)] inset-0 rounded-[22px]" />
      </div>
      <div className="flex flex-col items-center justify-center size-full">
        <div className="content-stretch flex flex-col items-center justify-center p-[34px] relative size-full">
          <Frame16 />
        </div>
      </div>
    </div>
  );
}

function Frame19() {
  return (
    <div className="[word-break:break-word] absolute content-stretch flex flex-col gap-[27px] items-center left-0 right-0 text-white top-0">
      <p className="font-['Anton:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[25px] whitespace-nowrap">REAL INTERACTION</p>
      <p className="font-['Space_Grotesk:Regular',sans-serif] font-normal leading-[1.7] min-w-full relative shrink-0 text-[15px] text-center w-[min-content]">{`Comment, react, and get replies from the artist's actual page. No formality, no PR filter - this is the closest a fanbase gets to the person behind the work.`}</p>
    </div>
  );
}

function Tag6() {
  return (
    <div className="bg-white content-stretch flex items-start px-[10px] py-[5px] relative rounded-[100px] shrink-0" data-name="tag">
      <div aria-hidden className="absolute border-2 border-[#171412] border-solid inset-0 pointer-events-none rounded-[100px]" />
      <p className="[word-break:break-word] font-['Space_Grotesk:Medium',sans-serif] font-medium leading-[normal] relative shrink-0 text-[#171412] text-[11px] whitespace-nowrap">Social feed</p>
    </div>
  );
}

function Tag7() {
  return (
    <div className="bg-white content-stretch flex items-start px-[10px] py-[5px] relative rounded-[100px] shrink-0" data-name="tag">
      <div aria-hidden className="absolute border-2 border-[#171412] border-solid inset-0 pointer-events-none rounded-[100px]" />
      <p className="[word-break:break-word] font-['Space_Grotesk:Medium',sans-serif] font-medium leading-[normal] relative shrink-0 text-[#171412] text-[11px] whitespace-nowrap">No middlemen</p>
    </div>
  );
}

function Tags3() {
  return (
    <div className="absolute content-stretch flex gap-[8px] items-start left-[203.5px] top-[202px]" data-name="tags">
      <Tag6 />
      <Tag7 />
    </div>
  );
}

function Frame18() {
  return (
    <div className="h-[146px] relative shrink-0 w-full">
      <Frame19 />
      <Tags3 />
    </div>
  );
}

function CardMerch3() {
  return (
    <div className="flex-[1_0_0] h-[365px] min-w-px relative rounded-[22px]" data-name="card-merch">
      <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[22px]">
        <img alt="" className="absolute max-w-none object-cover rounded-[22px] size-full" src={imgCardMerch3} />
        <div className="absolute bg-[rgba(29,30,32,0.6)] inset-0 rounded-[22px]" />
      </div>
      <div className="flex flex-col items-center justify-center size-full">
        <div className="content-stretch flex flex-col items-center justify-center p-[34px] relative size-full">
          <Frame18 />
        </div>
      </div>
    </div>
  );
}

function Row1() {
  return (
    <div className="content-stretch flex gap-[24px] items-center relative shrink-0 w-full" data-name="row-1">
      <CardMerch2 />
      <CardMerch3 />
    </div>
  );
}

function CardGrid() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-full" data-name="card-grid">
      <Row />
      <Row1 />
    </div>
  );
}

function BannerLabel() {
  return (
    <div className="absolute flex h-[35.772px] items-center justify-center left-[40px] top-[-20.98px] w-[142.47px]">
      <div className="-rotate-4 flex-none">
        <div className="bg-[#ffc93c] content-stretch flex items-start px-[12px] py-[6px] relative rounded-[999px]" data-name="banner-label">
          <div aria-hidden className="absolute border-2 border-[#171412] border-solid inset-0 pointer-events-none rounded-[999px]" />
          <p className="[word-break:break-word] font-['Space_Grotesk:Bold',sans-serif] font-bold leading-[normal] relative shrink-0 text-[#171412] text-[11px] whitespace-nowrap">Happens every month</p>
        </div>
      </div>
    </div>
  );
}

function BannerLeft() {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[14px] items-start min-w-px relative" data-name="banner-left">
      <p className="font-['Anton:Regular',sans-serif] leading-none not-italic relative shrink-0 text-[#f5eedf] text-[52px] whitespace-nowrap">LAST FRIDAY.</p>
      <p className="font-['Anton:Regular',sans-serif] leading-none not-italic relative shrink-0 text-[#f5eedf] text-[52px] whitespace-nowrap">THE BIG AUCTION.</p>
      <p className="font-['Space_Grotesk:Regular',sans-serif] font-normal leading-[1.65] min-w-full relative shrink-0 text-[#ffe3dd] text-[16px] w-[min-content]">Once a month, every last Friday, artists put their biggest pieces - mostly clothes, sometimes one-of-ones - up for a live auction. Highest bid wins, no restocks, no second chances.</p>
    </div>
  );
}

function BannerCta() {
  return (
    <div className="bg-[#171412] content-stretch flex items-center justify-center px-[26px] py-[16px] relative rounded-[100px] shrink-0" data-name="banner-cta">
      <p className="[word-break:break-word] font-['Space_Grotesk:Bold',sans-serif] font-bold leading-[normal] relative shrink-0 text-[#f5eedf] text-[14px] whitespace-nowrap">How auctions work →</p>
    </div>
  );
}

function AuctionBanner() {
  return (
    <div className="bg-[#7126d0] relative rounded-[26px] shrink-0 w-full" data-name="auction-banner">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center justify-between px-[48px] py-[50px] relative size-full">
          <BannerLabel />
          <BannerLeft />
          <BannerCta />
        </div>
      </div>
      <div aria-hidden className="absolute border-3 border-[#171412] border-solid inset-0 pointer-events-none rounded-[26px] shadow-[10px_10px_0px_0px_#171412]" />
    </div>
  );
}

function WhatWeOffer() {
  return (
    <div className="bg-white content-stretch flex flex-col gap-[48px] items-start px-[80px] py-[100px] relative shrink-0 w-[1440px]" data-name="what-we-offer">
      <p className="[word-break:break-word] font-['Space_Grotesk:Medium',sans-serif] font-medium leading-[normal] relative shrink-0 text-[#7126d0] text-[13px] whitespace-nowrap">02 - What We Offer</p>
      <p className="[word-break:break-word] font-['Anton:Regular',sans-serif] leading-[1.05] min-w-full not-italic relative shrink-0 text-[#171412] text-[72px] w-[min-content]">{`EVERYTHING THE ARTIST'S GOT.`}</p>
      <CardGrid />
      <AuctionBanner />
    </div>
  );
}

function Toggle() {
  return (
    <div className="bg-[#171412] content-stretch flex flex-col items-center justify-center relative rounded-[999px] shrink-0 size-[30px]" data-name="toggle">
      <div aria-hidden className="absolute border-2 border-[#f5eedf] border-solid inset-0 pointer-events-none rounded-[999px]" />
      <p className="[word-break:break-word] font-['Space_Grotesk:Light',sans-serif] font-light leading-[normal] relative shrink-0 text-[#f5eedf] text-[18px] whitespace-nowrap">+</p>
    </div>
  );
}

function QuestionRow() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-name="question-row">
      <p className="[word-break:break-word] flex-[1_0_0] font-['Space_Grotesk:Medium',sans-serif] font-medium leading-[normal] min-w-px relative text-[#f5eedf] text-[22px]">Who actually sells on Zikii?</p>
      <Toggle />
    </div>
  );
}

function FaqRow() {
  return (
    <div className="content-stretch flex flex-col items-start py-[24px] relative shrink-0 w-full" data-name="faq-row-1">
      <div aria-hidden className="absolute border-[#3a352e] border-b-2 border-solid inset-0 pointer-events-none" />
      <QuestionRow />
    </div>
  );
}

function Toggle1() {
  return (
    <div className="bg-[#171412] content-stretch flex flex-col items-center justify-center relative rounded-[999px] shrink-0 size-[30px]" data-name="toggle">
      <div aria-hidden className="absolute border-2 border-[#f5eedf] border-solid inset-0 pointer-events-none rounded-[999px]" />
      <p className="[word-break:break-word] font-['Space_Grotesk:Light',sans-serif] font-light leading-[normal] relative shrink-0 text-[#f5eedf] text-[18px] whitespace-nowrap">+</p>
    </div>
  );
}

function QuestionRow1() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-name="question-row">
      <p className="[word-break:break-word] flex-[1_0_0] font-['Space_Grotesk:Medium',sans-serif] font-medium leading-[normal] min-w-px relative text-[#f5eedf] text-[22px]">How does buying an album before release work?</p>
      <Toggle1 />
    </div>
  );
}

function FaqRow1() {
  return (
    <div className="content-stretch flex flex-col items-start py-[24px] relative shrink-0 w-full" data-name="faq-row-2">
      <div aria-hidden className="absolute border-[#3a352e] border-b-2 border-solid inset-0 pointer-events-none" />
      <QuestionRow1 />
    </div>
  );
}

function Toggle2() {
  return (
    <div className="bg-[#171412] content-stretch flex flex-col items-center justify-center relative rounded-[999px] shrink-0 size-[30px]" data-name="toggle">
      <div aria-hidden className="absolute border-2 border-[#f5eedf] border-solid inset-0 pointer-events-none rounded-[999px]" />
      <p className="[word-break:break-word] font-['Space_Grotesk:Light',sans-serif] font-light leading-[normal] relative shrink-0 text-[#f5eedf] text-[18px] whitespace-nowrap">+</p>
    </div>
  );
}

function QuestionRow2() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-name="question-row">
      <p className="[word-break:break-word] flex-[1_0_0] font-['Space_Grotesk:Medium',sans-serif] font-medium leading-[normal] min-w-px relative text-[#f5eedf] text-[22px]">What kind of meetups and tickets are these?</p>
      <Toggle2 />
    </div>
  );
}

function FaqRow2() {
  return (
    <div className="content-stretch flex flex-col items-start py-[24px] relative shrink-0 w-full" data-name="faq-row-3">
      <div aria-hidden className="absolute border-[#3a352e] border-b-2 border-solid inset-0 pointer-events-none" />
      <QuestionRow2 />
    </div>
  );
}

function ToggleOpen() {
  return (
    <div className="bg-[#7126d0] content-stretch flex flex-col items-center justify-center relative rounded-[999px] shrink-0 size-[30px]" data-name="toggle-open">
      <div aria-hidden className="absolute border-2 border-[#ff4e3a] border-solid inset-0 pointer-events-none rounded-[999px]" />
      <p className="[word-break:break-word] font-['Space_Grotesk:Light',sans-serif] font-light leading-[normal] relative shrink-0 text-[#f5eedf] text-[18px] whitespace-nowrap">−</p>
    </div>
  );
}

function QuestionRow3() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-name="question-row">
      <p className="[word-break:break-word] flex-[1_0_0] font-['Space_Grotesk:Medium',sans-serif] font-medium leading-[normal] min-w-px relative text-[#f5eedf] text-[22px]">How does the Last Friday auction work?</p>
      <ToggleOpen />
    </div>
  );
}

function FaqRow4Open() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start py-[24px] relative shrink-0 w-full" data-name="faq-row-4-open">
      <div aria-hidden className="absolute border-[#3a352e] border-b-2 border-solid inset-0 pointer-events-none" />
      <QuestionRow3 />
      <p className="[word-break:break-word] font-['Space_Grotesk:Regular',sans-serif] font-normal leading-[1.75] relative shrink-0 text-[#d8d2c4] text-[16px] w-full">On the last Friday of every month, participating artists list their biggest or rarest pieces - mostly clothing - for live bidding. You place bids in real time, the highest bid at closing wins, and pieces are one-off, so nothing gets restocked afterward.</p>
    </div>
  );
}

function Toggle3() {
  return (
    <div className="bg-[#171412] content-stretch flex flex-col items-center justify-center relative rounded-[999px] shrink-0 size-[30px]" data-name="toggle">
      <div aria-hidden className="absolute border-2 border-[#f5eedf] border-solid inset-0 pointer-events-none rounded-[999px]" />
      <p className="[word-break:break-word] font-['Space_Grotesk:Light',sans-serif] font-light leading-[normal] relative shrink-0 text-[#f5eedf] text-[18px] whitespace-nowrap">+</p>
    </div>
  );
}

function QuestionRow4() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-name="question-row">
      <p className="[word-break:break-word] flex-[1_0_0] font-['Space_Grotesk:Medium',sans-serif] font-medium leading-[normal] min-w-px relative text-[#f5eedf] text-[22px]">Can I actually talk to the artists?</p>
      <Toggle3 />
    </div>
  );
}

function FaqRow3() {
  return (
    <div className="content-stretch flex flex-col items-start py-[24px] relative shrink-0 w-full" data-name="faq-row-5">
      <div aria-hidden className="absolute border-[#3a352e] border-b-2 border-solid inset-0 pointer-events-none" />
      <QuestionRow4 />
    </div>
  );
}

function Toggle4() {
  return (
    <div className="bg-[#171412] content-stretch flex flex-col items-center justify-center relative rounded-[999px] shrink-0 size-[30px]" data-name="toggle">
      <div aria-hidden className="absolute border-2 border-[#f5eedf] border-solid inset-0 pointer-events-none rounded-[999px]" />
      <p className="[word-break:break-word] font-['Space_Grotesk:Light',sans-serif] font-light leading-[normal] relative shrink-0 text-[#f5eedf] text-[18px] whitespace-nowrap">+</p>
    </div>
  );
}

function QuestionRow5() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-name="question-row">
      <p className="[word-break:break-word] flex-[1_0_0] font-['Space_Grotesk:Medium',sans-serif] font-medium leading-[normal] min-w-px relative text-[#f5eedf] text-[22px]">Is Zikii free to join?</p>
      <Toggle4 />
    </div>
  );
}

function FaqRow4() {
  return (
    <div className="content-stretch flex flex-col items-start py-[24px] relative shrink-0 w-full" data-name="faq-row-6">
      <div aria-hidden className="absolute border-[#3a352e] border-b-2 border-solid inset-0 pointer-events-none" />
      <QuestionRow5 />
    </div>
  );
}

function FaqList() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[900px]" data-name="faq-list">
      <FaqRow />
      <FaqRow1 />
      <FaqRow2 />
      <FaqRow4Open />
      <FaqRow3 />
      <FaqRow4 />
    </div>
  );
}

function Faq() {
  return (
    <div className="bg-[#181a20] relative shrink-0 w-full" data-name="faq">
      <div className="content-stretch flex flex-col gap-[48px] items-start px-[80px] py-[100px] relative size-full">
        <p className="[word-break:break-word] font-['Space_Grotesk:Medium',sans-serif] font-medium leading-[normal] relative shrink-0 text-[#1e8e5a] text-[13px] whitespace-nowrap">03 - FAQ</p>
        <p className="[word-break:break-word] font-['Anton:Regular',sans-serif] leading-[1.05] min-w-full not-italic relative shrink-0 text-[#f5eedf] text-[72px] w-[min-content]">QUICK QUESTIONS.</p>
        <FaqList />
      </div>
    </div>
  );
}

function ColZikii() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0" data-name="col-zikii">
      <p className="font-['Space_Grotesk:Bold',sans-serif] font-bold relative shrink-0 text-[#7126d0] text-[11px]">ZIKII</p>
      <p className="font-['Space_Grotesk:Regular',sans-serif] font-normal opacity-75 relative shrink-0 text-[#171412] text-[14px]">About</p>
      <p className="font-['Space_Grotesk:Regular',sans-serif] font-normal opacity-75 relative shrink-0 text-[#171412] text-[14px]">What We Offer</p>
      <p className="font-['Space_Grotesk:Regular',sans-serif] font-normal opacity-75 relative shrink-0 text-[#171412] text-[14px]">FAQ</p>
    </div>
  );
}

function ColArtists() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0" data-name="col-artists">
      <p className="font-['Space_Grotesk:Bold',sans-serif] font-bold relative shrink-0 text-[#7126d0] text-[11px]">FOR ARTISTS</p>
      <p className="font-['Space_Grotesk:Regular',sans-serif] font-normal opacity-75 relative shrink-0 text-[#171412] text-[14px]">Open your page</p>
      <p className="font-['Space_Grotesk:Regular',sans-serif] font-normal opacity-75 relative shrink-0 text-[#171412] text-[14px]">Host an auction</p>
    </div>
  );
}

function ColConnect() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0" data-name="col-connect">
      <p className="font-['Space_Grotesk:Bold',sans-serif] font-bold relative shrink-0 text-[#7126d0] text-[11px]">CONNECT</p>
      <p className="font-['Space_Grotesk:Regular',sans-serif] font-normal opacity-75 relative shrink-0 text-[#171412] text-[14px]">Instagram</p>
      <p className="font-['Space_Grotesk:Regular',sans-serif] font-normal opacity-75 relative shrink-0 text-[#171412] text-[14px]">Twitter X</p>
    </div>
  );
}

function FooterLinks() {
  return (
    <div className="content-stretch flex gap-[56px] items-start relative shrink-0" data-name="footer-links">
      <ColZikii />
      <ColArtists />
      <ColConnect />
    </div>
  );
}

function FooterTop() {
  return (
    <div className="content-stretch flex items-start justify-between relative shrink-0 w-full" data-name="footer-top">
      <p className="font-['Anton:Regular',sans-serif] not-italic relative shrink-0 text-[#171412] text-[34px]">ZIKII</p>
      <FooterLinks />
    </div>
  );
}

function FooterBottom() {
  return (
    <div className="content-stretch flex font-['Space_Grotesk:Medium',sans-serif] font-medium items-center justify-between relative shrink-0 text-[#171412] text-[12px] w-full" data-name="footer-bottom">
      <p className="opacity-55 relative shrink-0">© 2026 Zikii. Made for artists and the people who show up for them.</p>
      <p className="opacity-55 relative shrink-0">Based in Kigali.</p>
    </div>
  );
}

function Footer() {
  return (
    <div className="bg-white relative shrink-0 w-full" data-name="footer">
      <div aria-hidden className="absolute border-[#171412] border-solid border-t-3 inset-0 pointer-events-none" />
      <div className="[word-break:break-word] content-stretch flex flex-col gap-[48px] items-start leading-[normal] pb-[36px] pt-[70px] px-[80px] relative size-full whitespace-nowrap">
        <FooterTop />
        <FooterBottom />
      </div>
    </div>
  );
}

export default function ZikiiSocialPlatformMarketplace() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start relative size-full" data-name="ZIKII - Social Platform & Marketplace">
      <Navbar />
      <Hero />
      <Marquee />
      <Hero1 />
      <WhatWeOffer />
      <Faq />
      <Footer />
    </div>
  );
}