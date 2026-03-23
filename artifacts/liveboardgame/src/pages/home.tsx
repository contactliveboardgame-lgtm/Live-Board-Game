import { useEffect } from 'react';
import { Users, Zap, Trophy, Tv, CheckCircle2, Star, Layers, Youtube, Facebook, Twitter, Instagram } from 'lucide-react';
import { StickyHeader } from '@/components/StickyHeader';
import { AmazonButton } from '@/components/AmazonButton';
import { RevealSection } from '@/components/RevealSection';

import imgFront from '@assets/1_Final_Front_copy_1774132878386.jpg';
import imgBoardCloseup1 from '@assets/6_Final_Full_closeup1_copy_1774132878387.png';
import imgBoardFull1 from '@assets/8_Final_Full_Pic1_copy_1774132878387.jpg';

export default function Home() {
  useEffect(() => {
    document.title = "Live Board Game – The World's First Board Game Played While Watching Live Sports | Buy on Amazon";

    let metaDescription = document.querySelector('meta[name="description"]');
    if (!metaDescription) {
      metaDescription = document.createElement('meta');
      metaDescription.setAttribute('name', 'description');
      document.head.appendChild(metaDescription);
    }
    metaDescription.setAttribute('content', "Live Board Game is the world's first board game played while watching live sports on TV. Predict plays, place chips, and win. Football edition available now on Amazon.");

    let ogTitle = document.querySelector('meta[property="og:title"]');
    if (!ogTitle) { ogTitle = document.createElement('meta'); ogTitle.setAttribute('property', 'og:title'); document.head.appendChild(ogTitle); }
    ogTitle.setAttribute('content', "Live Board Game – World's First Board Game Played During Live Sports");

    let ogDesc = document.querySelector('meta[property="og:description"]');
    if (!ogDesc) { ogDesc = document.createElement('meta'); ogDesc.setAttribute('property', 'og:description'); document.head.appendChild(ogDesc); }
    ogDesc.setAttribute('content', 'Predict the next play, place your chips, and win. The board game that makes watching live sports fun for everyone.');
  }, []);

  const sports = [
    { name: "Football", emoji: "🏈", status: "Available Now", available: true },
    { name: "Baseball", emoji: "⚾", status: "Coming Soon", available: false },
    { name: "Basketball", emoji: "🏀", status: "Coming Soon", available: false },
    { name: "Soccer", emoji: "⚽", status: "Coming Soon", available: false },
    { name: "Cricket", emoji: "🏏", status: "Coming Soon", available: false },
  ];

  return (
    <div className="min-h-screen bg-background overflow-hidden selection:bg-primary/20 selection:text-foreground">
      <StickyHeader />

      <main>
        {/* HERO */}
        <section className="relative pt-28 pb-0 lg:pt-36 px-4 sm:px-6 lg:px-8 overflow-hidden bg-white">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Left: Text */}
              <div className="pb-16 lg:pb-24">
                <RevealSection delay={0}>
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-orange-50 border border-orange-100 text-sm font-medium text-orange-700 mb-8">
                    <span className="flex h-2 w-2 rounded-full bg-primary animate-pulse"></span>
                    World's 1st Board Game Played During Live Sports
                  </div>
                </RevealSection>

                <RevealSection delay={100}>
                  <h1 className="text-5xl sm:text-6xl font-bold tracking-tight text-foreground mb-6 leading-[1.1]">
                    Make Watching Sports{" "}
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-amber-500">
                      Fun for Everyone
                    </span>
                  </h1>
                </RevealSection>

                <RevealSection delay={200}>
                  <p className="text-xl text-muted-foreground mb-8 font-light leading-relaxed">
                    Predict the next play, place your chips, and win big. The board game that gets every guest off the sidelines and into the action.
                  </p>
                </RevealSection>

                <RevealSection delay={300}>
                  <div className="flex flex-wrap items-center gap-3 mb-8">
                    <span className="flex items-center gap-1.5 text-sm text-muted-foreground"><Users className="w-4 h-4" /> 2+ Players</span>
                    <span className="w-px h-4 bg-gray-200" />
                    <span className="flex items-center gap-1.5 text-sm text-muted-foreground"><Tv className="w-4 h-4" /> Ages 14+</span>
                    <span className="w-px h-4 bg-gray-200" />
                    <span className="flex items-center gap-1.5 text-sm text-muted-foreground"><Star className="w-4 h-4 fill-primary text-primary" /> Football Edition Out Now</span>
                  </div>
                </RevealSection>

                <RevealSection delay={400}>
                  <div className="flex flex-col sm:flex-row items-start gap-4">
                    <AmazonButton variant="large" />
                    <p className="text-sm text-muted-foreground flex items-center gap-1.5 mt-2 sm:mt-3">
                      <CheckCircle2 className="w-4 h-4 text-green-500 flex-shrink-0" />
                      All products sold exclusively on Amazon
                    </p>
                  </div>
                </RevealSection>
              </div>

              {/* Right: Hero product image */}
              <RevealSection direction="right" className="hidden lg:block">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-tl from-orange-100/60 to-transparent rounded-3xl blur-3xl -z-10 scale-110" />
                  <img
                    src={imgFront}
                    alt="Live Board Game Football Edition – Box Front"
                    className="w-full h-auto drop-shadow-2xl hover:scale-[1.02] transition-transform duration-700 ease-out rounded-lg"
                  />
                </div>
              </RevealSection>
            </div>
          </div>
        </section>

        {/* THE PROBLEM & SOLUTION */}
        <section className="py-24 bg-gray-50/50 px-4 sm:px-6 lg:px-8 border-y border-black/[0.02]">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-8 items-stretch">
              <RevealSection direction="left">
                <div className="bg-white rounded-3xl p-10 border border-gray-100 h-full">
                  <div className="text-4xl mb-5">😩</div>
                  <h3 className="text-2xl font-bold mb-4">The Problem</h3>
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    You host a party to watch the big game. Fans cheer — but your friends are watching the clock, waiting for it to end. <strong className="text-foreground">Some people just don't like sports.</strong> Wouldn't it be more fun if all your friends could enjoy the party and get in on the action?
                  </p>
                </div>
              </RevealSection>

              <RevealSection direction="right">
                <div className="bg-gradient-to-br from-orange-50 to-amber-50 rounded-3xl p-10 border border-orange-100 h-full">
                  <div className="text-4xl mb-5">🏆</div>
                  <h3 className="text-2xl font-bold mb-4">The Solution</h3>
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    Live Board Game makes watching <strong className="text-foreground">live sports more fun for everyone.</strong> When participants play along, everyone gets involved — suddenly the party gets a lot more exciting. Entertainment designed to bring families and friends together.
                  </p>
                </div>
              </RevealSection>
            </div>
          </div>
        </section>

        {/* VALUE PROPOSITION */}
        <section className="py-24 bg-white px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <RevealSection>
              <div className="text-center mb-16">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Everyone Loves It</h2>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                  Designed to bring families and friends together around the live sporting event they're already watching.
                </p>
              </div>
            </RevealSection>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { icon: <Zap className="w-6 h-6 text-primary" />, title: "Easy to Play", desc: "Simple rules everyone picks up instantly. No long manuals — you're playing within minutes." },
                { icon: <Users className="w-6 h-6 text-primary" />, title: "2+ Players, Ages 14+", desc: "Perfect for watch parties, family nights, and gatherings of any size." },
                { icon: <Tv className="w-6 h-6 text-primary" />, title: "Plays With Live TV", desc: "The board game that syncs with every live play on your screen — in real time." },
                { icon: <Trophy className="w-6 h-6 text-primary" />, title: "Predict. Play. Win.", desc: "Predict the next play correctly and collect chips from every wrong prediction. Most chips wins." },
              ].map((item, i) => (
                <RevealSection key={i} delay={i * 100} className="h-full">
                  <div className="h-full bg-gray-50 rounded-3xl p-8 border border-gray-100 hover:border-orange-100 transition-colors hover:shadow-sm">
                    <div className="w-12 h-12 rounded-2xl bg-white shadow-sm flex items-center justify-center mb-6 border border-gray-100">
                      {item.icon}
                    </div>
                    <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{item.desc}</p>
                  </div>
                </RevealSection>
              ))}
            </div>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section className="py-24 bg-gray-50/50 px-4 sm:px-6 lg:px-8 border-y border-black/[0.02]">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <RevealSection>
                  <h2 className="text-3xl md:text-4xl font-bold mb-4">How It Works</h2>
                  <p className="text-lg text-muted-foreground mb-12">
                    As you watch a live sporting event on TV, you and your friends play along using the game board, which presents many possible outcomes for the next play.
                  </p>
                </RevealSection>

                <div className="space-y-8">
                  {[
                    { num: "1", title: "Set Up the Board", desc: "Lay out the football field game board. Each player gets a stack of chips. The board shows all possible outcomes for the upcoming play." },
                    { num: "2", title: "Predict the Next Play", desc: "Before each live play begins, everyone places their chips on the outcome they think will happen — touchdown, incomplete pass, field goal, and more." },
                    { num: "3", title: "Watch It Live & Win", desc: "The player who predicts correctly collects all the losers' chips. The player with the most chips at the end of the game wins!" },
                  ].map((step, i) => (
                    <RevealSection key={i} delay={i * 150} direction="left">
                      <div className="flex gap-6 group">
                        <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center font-bold text-white shadow-md group-hover:scale-110 transition-transform">
                          {step.num}
                        </div>
                        <div>
                          <h3 className="text-xl font-bold mb-2">{step.title}</h3>
                          <p className="text-muted-foreground leading-relaxed">{step.desc}</p>
                        </div>
                      </div>
                    </RevealSection>
                  ))}
                </div>
              </div>

              <RevealSection direction="right">
                <div className="grid grid-cols-2 gap-4">
                  <div className="rounded-2xl overflow-hidden shadow-lg">
                    <img src={imgBoardCloseup1} alt="Live Board Game board close-up with chips" className="w-full h-full object-cover" />
                  </div>
                  <div className="rounded-2xl overflow-hidden shadow-lg mt-8">
                    <img src={imgBoardFull1} alt="Live Board Game full board layout" className="w-full h-full object-cover" />
                  </div>
                </div>
              </RevealSection>
            </div>
          </div>
        </section>

        {/* SPORTS EDITIONS */}
        <section className="py-24 bg-gray-50/50 px-4 sm:px-6 lg:px-8 border-y border-black/[0.02]">
          <div className="max-w-7xl mx-auto">
            <RevealSection>
              <div className="text-center mb-16">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-orange-50 border border-orange-100 text-sm font-medium text-orange-700 mb-6">
                  <Layers className="w-4 h-4" />
                  The Live Board Game Universe
                </div>
                <h2 className="text-3xl md:text-4xl font-bold mb-4">One Theme. Every Sport.</h2>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                  Live Board Game is a theme with editions for every major sport. Football is just the beginning.
                </p>
              </div>
            </RevealSection>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
              {sports.map((sport, i) => (
                <RevealSection key={i} delay={i * 80}>
                  <div className={`rounded-2xl p-6 text-center border transition-all ${
                    sport.available
                      ? 'bg-gradient-to-br from-orange-500 to-amber-500 border-orange-400 text-white shadow-lg shadow-orange-200'
                      : 'bg-white border-gray-100 text-foreground'
                  }`}>
                    <div className="text-3xl mb-3">{sport.emoji}</div>
                    <h3 className="font-bold text-lg mb-2">{sport.name}</h3>
                    <span className={`text-xs font-medium px-2 py-1 rounded-full ${
                      sport.available ? 'bg-white/20 text-white' : 'bg-gray-100 text-muted-foreground'
                    }`}>
                      {sport.status}
                    </span>
                  </div>
                </RevealSection>
              ))}
            </div>
          </div>
        </section>

        {/* SOCIAL PROOF */}
        <section className="py-24 bg-white px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <RevealSection>
              <div className="text-center mb-16">
                <div className="flex justify-center gap-1 mb-4">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-6 h-6 fill-primary text-primary" />)}
                </div>
                <h2 className="text-3xl md:text-4xl font-bold mb-4">4.8 out of 5 stars</h2>
                <p className="text-lg text-muted-foreground">Based on hundreds of verified reviews on Amazon</p>
              </div>
            </RevealSection>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                { quote: "We played it during the Super Bowl and even my wife who doesn't watch football was totally into it. Best party investment ever.", author: "Sarah M." },
                { quote: "Finally a game that makes everyone at the watch party excited — not just the sports fans. Absolutely brilliant concept.", author: "James T." },
                { quote: "The whole family was predicting plays and cheering together. It completely changed how we watch games. Can't wait for the basketball edition.", author: "Emily R." },
              ].map((t, i) => (
                <RevealSection key={i} delay={i * 100}>
                  <div className="bg-gray-50 p-8 rounded-3xl border border-gray-100 h-full flex flex-col">
                    <div className="flex gap-1 mb-6">
                      {[...Array(5)].map((_, idx) => <Star key={idx} className="w-4 h-4 fill-primary text-primary" />)}
                    </div>
                    <p className="text-lg mb-6 flex-grow">"{t.quote}"</p>
                    <div className="flex items-center justify-between mt-auto">
                      <span className="font-bold">{t.author}</span>
                      <span className="text-xs font-medium text-green-600 flex items-center gap-1 bg-green-50 px-2 py-1 rounded-full">
                        <CheckCircle2 className="w-3 h-3" /> Verified Purchase
                      </span>
                    </div>
                  </div>
                </RevealSection>
              ))}
            </div>
          </div>
        </section>

        {/* YOUTUBE VIDEO */}
        <section className="py-24 bg-white px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <RevealSection>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-red-50 border border-red-100 text-sm font-medium text-red-600 mb-6">
                <Youtube className="w-4 h-4" />
                Watch It in Action
              </div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">See Live Board Game Live</h2>
              <p className="text-lg text-muted-foreground mb-12 max-w-xl mx-auto">
                Watch how Live Board Game turns any watch party into an electric experience for everyone in the room.
              </p>
            </RevealSection>

            <RevealSection delay={150}>
              <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-black/10 border border-gray-100 aspect-video">
                <iframe
                  src="https://www.youtube.com/embed/QbPkOAp3fNU"
                  title="Live Board Game – See It In Action"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full"
                />
              </div>
            </RevealSection>
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="py-32 px-4 sm:px-6 lg:px-8 relative overflow-hidden bg-gray-50/50 border-t border-black/[0.02]">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-orange-50/40 -z-10" />
          <div className="max-w-4xl mx-auto text-center">
            <RevealSection>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 tracking-tight">
                Ready to Get in the Game?
              </h2>
              <p className="text-xl text-muted-foreground mb-4 font-light">
                Order the Football Edition today and turn your next watch party into an unforgettable experience.
              </p>
              <p className="text-sm text-muted-foreground mb-12">
                You will be directed to the Live Board Game product page on Amazon.com
              </p>
            </RevealSection>

            <RevealSection delay={200}>
              <div className="flex flex-col items-center gap-6">
                <AmazonButton variant="large">Get Yours on Amazon</AmazonButton>
                <div className="flex items-center gap-2 text-sm text-muted-foreground bg-white px-4 py-2 rounded-full shadow-sm border border-gray-100">
                  <CheckCircle2 className="w-4 h-4 text-green-500" />
                  Ships and sold by Amazon
                </div>
              </div>
            </RevealSection>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="bg-white border-t border-gray-100 pt-16 pb-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Top row */}
          <div className="flex flex-col md:flex-row justify-between items-start gap-10 mb-12">
            {/* Brand */}
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-primary to-orange-400 flex items-center justify-center">
                  <div className="w-2.5 h-2.5 rounded-full bg-white" />
                </div>
                <span className="font-bold text-xl">Live Board Game</span>
              </div>
              <p className="text-sm text-muted-foreground max-w-xs leading-relaxed">
                World's 1st board game played while watching live sports. Predict. Play. Win.
              </p>
            </div>

            {/* Social links */}
            <div>
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-4">Follow Us</p>
              <div className="flex items-center gap-3">
                {[
                  { href: "https://www.facebook.com/liveboardgame", icon: <Facebook className="w-4 h-4" />, label: "Facebook" },
                  { href: "https://x.com/Liveboardgame", icon: <Twitter className="w-4 h-4" />, label: "Twitter / X" },
                  { href: "https://www.youtube.com/@liveboardgamecontact4534", icon: <Youtube className="w-4 h-4" />, label: "YouTube" },
                  { href: "https://www.instagram.com/liveboardgame", icon: <Instagram className="w-4 h-4" />, label: "Instagram" },
                ].map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="w-9 h-9 rounded-full bg-gray-50 border border-gray-100 flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-gray-300 hover:bg-gray-100 transition-all"
                  >
                    {s.icon}
                  </a>
                ))}
              </div>
            </div>

            {/* Links */}
            <div>
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-4">Info</p>
              <div className="flex flex-col gap-2 text-sm text-muted-foreground">
                <a href="mailto:contact.liveboardgame@gmail.com" className="hover:text-foreground transition-colors">contact.liveboardgame@gmail.com</a>
                <a href="https://liveboardgame.com/?page_id=56" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors">Terms & Conditions</a>
                <a href="https://liveboardgame.com/?page_id=60" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors">Return Policy</a>
              </div>
            </div>
          </div>

          {/* Bottom copyright */}
          <div className="border-t border-gray-100 pt-6 flex flex-col sm:flex-row justify-between items-center gap-2 text-xs text-muted-foreground">
            <span>© {new Date().getFullYear()} RR Software Technologies Inc. All rights reserved.</span>
            <span>All products sold exclusively on Amazon.com</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
