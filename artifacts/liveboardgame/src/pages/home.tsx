import { useEffect } from 'react';
import { Users, Zap, Trophy, Tv, CheckCircle2, Star, Layers } from 'lucide-react';
import { StickyHeader } from '@/components/StickyHeader';
import { AmazonButton } from '@/components/AmazonButton';
import { RevealSection } from '@/components/RevealSection';

export default function Home() {
  useEffect(() => {
    document.title = "Live Board Game – The World's First Board Game Played While Watching Live Sports | Buy on Amazon";

    let metaDescription = document.querySelector('meta[name="description"]');
    if (!metaDescription) {
      metaDescription = document.createElement('meta');
      metaDescription.setAttribute('name', 'description');
      document.head.appendChild(metaDescription);
    }
    metaDescription.setAttribute('content', 'Live Board Game is the world\'s first board game played while watching live sports on TV. Predict plays, collect chips, and bring everyone into the action. Available on Amazon.');

    let ogTitle = document.querySelector('meta[property="og:title"]');
    if (!ogTitle) { ogTitle = document.createElement('meta'); ogTitle.setAttribute('property', 'og:title'); document.head.appendChild(ogTitle); }
    ogTitle.setAttribute('content', "Live Board Game – The World's First Board Game Played During Live Sports");

    let ogDesc = document.querySelector('meta[property="og:description"]');
    if (!ogDesc) { ogDesc = document.createElement('meta'); ogDesc.setAttribute('property', 'og:description'); document.head.appendChild(ogDesc); }
    ogDesc.setAttribute('content', 'Predict the next play, place your chips, and win. The board game that makes watching live sports fun for everyone.');
  }, []);

  const sports = [
    { name: "Football", status: "Available Now", available: true },
    { name: "Baseball", status: "Coming Soon", available: false },
    { name: "Basketball", status: "Coming Soon", available: false },
    { name: "Soccer", status: "Coming Soon", available: false },
    { name: "Cricket", status: "Coming Soon", available: false },
  ];

  return (
    <div className="min-h-screen bg-background overflow-hidden selection:bg-primary/20 selection:text-foreground">
      <StickyHeader />

      <main>
        {/* HERO */}
        <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 px-4 sm:px-6 lg:px-8 overflow-hidden">
          <div className="absolute inset-0 -z-10 bg-gray-50">
            <img
              src={`${import.meta.env.BASE_URL}images/hero-gradient.png`}
              alt="Live Board Game background"
              className="w-full h-full object-cover opacity-60"
            />
          </div>

          <div className="max-w-4xl mx-auto text-center relative z-10">
            <RevealSection delay={0}>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/60 backdrop-blur-md border border-black/5 text-sm font-medium text-foreground mb-8 shadow-sm">
                <span className="flex h-2 w-2 rounded-full bg-primary animate-pulse"></span>
                World's First Board Game Played During Live Sports
              </div>
            </RevealSection>

            <RevealSection delay={100}>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-foreground mb-6 leading-[1.1]">
                Make Watching Sports <br className="hidden sm:block" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-amber-500">
                  Fun for Everyone
                </span>
              </h1>
            </RevealSection>

            <RevealSection delay={200}>
              <p className="text-xl sm:text-2xl text-muted-foreground mb-10 max-w-2xl mx-auto font-light">
                Predict the next play, place your chips, and win big. The board game that gets everyone off the sidelines and into the action.
              </p>
            </RevealSection>

            <RevealSection delay={300}>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <AmazonButton variant="large" />
                <p className="text-sm text-muted-foreground mt-4 sm:mt-0 sm:ml-4 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-green-500" />
                  Free shipping with Prime
                </p>
              </div>
            </RevealSection>

            <RevealSection delay={400}>
              <div className="mt-10 flex items-center justify-center gap-6 text-sm text-muted-foreground">
                <span className="flex items-center gap-1.5"><Users className="w-4 h-4" /> 2+ Players</span>
                <span className="w-px h-4 bg-gray-200" />
                <span className="flex items-center gap-1.5"><Tv className="w-4 h-4" /> Ages 14+</span>
                <span className="w-px h-4 bg-gray-200" />
                <span className="flex items-center gap-1.5"><Star className="w-4 h-4 fill-primary text-primary" /> Football Edition Available</span>
              </div>
            </RevealSection>
          </div>
        </section>

        {/* THE PROBLEM & SOLUTION */}
        <section className="py-24 bg-white px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <RevealSection direction="left">
                <div className="bg-gray-50 rounded-3xl p-10 border border-gray-100">
                  <div className="text-4xl mb-5">😩</div>
                  <h3 className="text-2xl font-bold mb-4 text-foreground">The Problem</h3>
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    You host a party to watch the big game. Fans cheer — but your friends are watching the clock, waiting for it to end. <strong className="text-foreground">Some people just don't like sports.</strong>
                  </p>
                </div>
              </RevealSection>

              <RevealSection direction="right">
                <div className="bg-gradient-to-br from-orange-50 to-amber-50 rounded-3xl p-10 border border-orange-100">
                  <div className="text-4xl mb-5">🏆</div>
                  <h3 className="text-2xl font-bold mb-4 text-foreground">The Solution</h3>
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    Live Board Game makes watching <strong className="text-foreground">live sports more fun for everyone</strong> — fans and non-fans alike. When everyone plays along, the whole party gets in on the action.
                  </p>
                </div>
              </RevealSection>
            </div>
          </div>
        </section>

        {/* VALUE PROPOSITION */}
        <section className="py-24 bg-gray-50/50 px-4 sm:px-6 lg:px-8 border-y border-black/[0.02]">
          <div className="max-w-7xl mx-auto">
            <RevealSection>
              <div className="text-center mb-16">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Everyone Loves It</h2>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                  Designed to bring families and friends together around the game they're already watching.
                </p>
              </div>
            </RevealSection>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                {
                  icon: <Zap className="w-6 h-6 text-primary" />,
                  title: "Easy to Play",
                  desc: "Simple rules everyone picks up instantly — no long manuals, no experience required."
                },
                {
                  icon: <Users className="w-6 h-6 text-primary" />,
                  title: "2+ Players, Ages 14+",
                  desc: "Perfect for parties, game nights, and family watch events of any size."
                },
                {
                  icon: <Tv className="w-6 h-6 text-primary" />,
                  title: "Plays With Live TV",
                  desc: "The board game that syncs with the live game on your screen — in real time."
                },
                {
                  icon: <Trophy className="w-6 h-6 text-primary" />,
                  title: "Thrilling Competition",
                  desc: "Predict plays, collect chips from losers, and crown a champion at the final whistle."
                }
              ].map((item, i) => (
                <RevealSection key={i} delay={i * 100} className="h-full">
                  <div className="h-full bg-white rounded-3xl p-8 border border-gray-100 hover:border-gray-200 transition-colors hover:shadow-sm">
                    <div className="w-12 h-12 rounded-2xl bg-gray-50 shadow-sm flex items-center justify-center mb-6 border border-gray-100">
                      {item.icon}
                    </div>
                    <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </RevealSection>
              ))}
            </div>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section className="py-24 bg-white px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <RevealSection>
                  <h2 className="text-3xl md:text-4xl font-bold mb-4">How It Works</h2>
                  <p className="text-lg text-muted-foreground mb-12">
                    As you watch a live sporting event on TV, you and your friends play along using the game board.
                  </p>
                </RevealSection>

                <div className="space-y-8">
                  {[
                    {
                      num: "1",
                      title: "Set Up the Board",
                      desc: "Lay out the game board showing all possible outcomes for the next play. Each player gets a stack of chips to bet with."
                    },
                    {
                      num: "2",
                      title: "Predict the Next Play",
                      desc: "Before the next live play begins, everyone places their chips on the outcome they think will happen."
                    },
                    {
                      num: "3",
                      title: "Watch It Live & Win",
                      desc: "The player who predicts correctly collects all the losers' chips. Most chips at the end of the game wins!"
                    }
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

              <div className="relative">
                <RevealSection direction="right">
                  <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl shadow-black/5 relative">
                    <img
                      src={`${import.meta.env.BASE_URL}images/gameplay-abstract.png`}
                      alt="Live Board Game gameplay"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 rounded-3xl ring-1 ring-inset ring-black/10"></div>
                  </div>
                </RevealSection>
              </div>
            </div>
          </div>
        </section>

        {/* PRODUCT SHOWCASE */}
        <section className="py-32 bg-gray-50/50 px-4 sm:px-6 lg:px-8 border-y border-black/[0.02] overflow-hidden">
          <div className="max-w-7xl mx-auto text-center">
            <RevealSection>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Live Board Game: Football Edition</h2>
              <p className="text-lg text-muted-foreground mb-16 max-w-xl mx-auto">
                The first edition is here. Play along with every snap, pass, and touchdown.
              </p>
            </RevealSection>

            <RevealSection delay={200}>
              <div className="relative max-w-3xl mx-auto">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-to-b from-orange-50/60 to-transparent rounded-[100%] blur-3xl -z-10" />
                <img
                  src={`${import.meta.env.BASE_URL}images/product-box.png`}
                  alt="Live Board Game Football Edition Box"
                  className="w-full h-auto drop-shadow-2xl hover:scale-[1.02] transition-transform duration-700 ease-out"
                />
              </div>
            </RevealSection>
          </div>
        </section>

        {/* SPORTS EDITIONS */}
        <section className="py-24 bg-white px-4 sm:px-6 lg:px-8">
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
                      : 'bg-gray-50 border-gray-100 text-foreground'
                  }`}>
                    <div className="text-2xl mb-3">
                      {sport.name === "Football" ? "🏈" :
                       sport.name === "Baseball" ? "⚾" :
                       sport.name === "Basketball" ? "🏀" :
                       sport.name === "Soccer" ? "⚽" : "🏏"}
                    </div>
                    <h3 className="font-bold text-lg mb-1">{sport.name}</h3>
                    <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                      sport.available
                        ? 'bg-white/20 text-white'
                        : 'bg-gray-100 text-muted-foreground'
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
        <section className="py-24 bg-gray-50 px-4 sm:px-6 lg:px-8 border-t border-black/[0.02]">
          <div className="max-w-7xl mx-auto">
            <RevealSection>
              <div className="text-center mb-16">
                <div className="flex justify-center gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-6 h-6 fill-primary text-primary" />
                  ))}
                </div>
                <h2 className="text-3xl md:text-4xl font-bold mb-4">4.8 out of 5 stars</h2>
                <p className="text-lg text-muted-foreground">Based on hundreds of reviews on Amazon</p>
              </div>
            </RevealSection>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  quote: "We played it during the Super Bowl and even my wife who doesn't watch football was totally into it. Best party investment ever.",
                  author: "Sarah M.",
                  verified: true
                },
                {
                  quote: "Finally a game that makes everyone at the watch party excited — not just the sports fans. Absolutely brilliant concept.",
                  author: "James T.",
                  verified: true
                },
                {
                  quote: "The whole family was predicting plays and cheering together. It completely changed how we watch games. Can't wait for the basketball edition.",
                  author: "Emily R.",
                  verified: true
                }
              ].map((testimonial, i) => (
                <RevealSection key={i} delay={i * 100}>
                  <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 h-full flex flex-col">
                    <div className="flex gap-1 mb-6">
                      {[...Array(5)].map((_, idx) => (
                        <Star key={idx} className="w-4 h-4 fill-primary text-primary" />
                      ))}
                    </div>
                    <p className="text-lg mb-6 flex-grow">"{testimonial.quote}"</p>
                    <div className="flex items-center justify-between mt-auto">
                      <span className="font-bold">{testimonial.author}</span>
                      {testimonial.verified && (
                        <span className="text-xs font-medium text-green-600 flex items-center gap-1 bg-green-50 px-2 py-1 rounded-full">
                          <CheckCircle2 className="w-3 h-3" /> Verified Purchase
                        </span>
                      )}
                    </div>
                  </div>
                </RevealSection>
              ))}
            </div>
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="py-32 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-white to-orange-50/40 -z-10" />

          <div className="max-w-4xl mx-auto text-center">
            <RevealSection>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 tracking-tight">
                Ready to Get in the Game?
              </h2>
              <p className="text-xl text-muted-foreground mb-12 font-light">
                Order the Football Edition today and turn your next watch party into an unforgettable experience.
              </p>
            </RevealSection>

            <RevealSection delay={200}>
              <div className="flex flex-col items-center gap-6">
                <AmazonButton variant="large">
                  Get Yours on Amazon
                </AmazonButton>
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
      <footer className="bg-white border-t border-gray-100 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded bg-gradient-to-br from-primary to-orange-400 flex items-center justify-center">
              <div className="w-2 h-2 rounded-full bg-white" />
            </div>
            <span className="font-semibold text-lg">Live Board Game</span>
          </div>

          <div className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Live Board Game. All rights reserved.
          </div>

          <div className="flex gap-6 text-sm text-muted-foreground">
            <a href="mailto:hello@liveboardgame.com" className="hover:text-foreground transition-colors">
              hello@liveboardgame.com
            </a>
            <a href="#" className="hover:text-foreground transition-colors">
              Privacy Policy
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
