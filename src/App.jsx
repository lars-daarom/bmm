
import React, { useState, useEffect } from 'react';
import { Video, Users, TrendingUp, Star, CheckCircle, MessageCircle, ArrowRight, Menu, X, Play } from 'lucide-react';


const Logo = ({ className }) => (
  <div className={className + " select-none"}>
    <span className="font-extrabold tracking-tight">Blue Monkey</span>
    <span className="font-medium opacity-70"> Media</span>
  </div>
);


const App = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="font-sans text-slate-800 bg-slate-50 min-h-screen">

      {/* CSS Animaties voor de Aap */}
      <style>
        {`
          @keyframes tail-wag {
            0%, 100% { transform: rotate(0deg); }
            50% { transform: rotate(12deg); }
          }
          @keyframes monkey-jump {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-4px); }
          }
          .group:hover .monkey-tail {
            animation: tail-wag 0.8s ease-in-out infinite;
            transform-origin: 150px 95px; /* Exacte draaipunt aan de basis van de staart */
          }
          .group:hover .monkey-body {
            animation: monkey-jump 0.8s ease-in-out infinite;
          }
        `}
      </style>

      {/* Navbar met scroll animatie */}
      <nav className={`fixed w-full z-50 transition-all duration-500 ${isScrolled ? 'bg-white/95 backdrop-blur-md shadow-md py-1' : 'bg-white/90 backdrop-blur-md shadow-sm py-3'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">

            {/* Logo met hover en scroll animatie */}
            <div className="flex-shrink-0 flex items-center group cursor-pointer" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>
              <Logo className={`w-auto text-blue-900 transition-all duration-500 ease-out transform group-hover:scale-105 group-hover:-rotate-1 ${isScrolled ? 'h-10' : 'h-14'}`} />
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-8 items-center">
              <a href="#werk" className="text-slate-600 hover:text-blue-600 font-medium transition-colors">Ons Werk</a>
              <a href="#aanpak" className="text-slate-600 hover:text-blue-600 font-medium transition-colors">Onze Aanpak</a>
              <a href="#team" className="text-slate-600 hover:text-blue-600 font-medium transition-colors">Het Team</a>
              <a href="#contact" className="bg-blue-600 text-white px-6 py-2.5 rounded-full font-medium hover:bg-blue-700 transition-colors shadow-md hover:shadow-lg">
                Koffie drinken?
              </a>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center">
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-slate-600 hover:text-blue-600 transition-colors">
                {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t transition-all duration-300">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              <a href="#werk" onClick={() => setIsMenuOpen(false)} className="block px-3 py-2 text-slate-600 font-medium">Ons Werk</a>
              <a href="#aanpak" onClick={() => setIsMenuOpen(false)} className="block px-3 py-2 text-slate-600 font-medium">Onze Aanpak</a>
              <a href="#team" onClick={() => setIsMenuOpen(false)} className="block px-3 py-2 text-slate-600 font-medium">Het Team</a>
              <a href="#contact" onClick={() => setIsMenuOpen(false)} className="block px-3 py-2 text-blue-600 font-bold">Contact</a>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="w-full h-full bg-slate-200 flex items-center justify-center relative">
             <img src="https://picsum.photos/1920/1080?blur=2" alt="Achtergrond video still van een indrukwekkende bedrijfsfilm" className="object-cover w-full h-full opacity-40 mix-blend-multiply" />
             <div className="absolute inset-0 bg-gradient-to-r from-blue-900/90 to-blue-900/40"></div>
          </div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center lg:text-left flex flex-col lg:flex-row items-center">
          <div className="lg:w-3/5">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/20 text-blue-100 backdrop-blur-sm border border-blue-400/30 mb-6">
              <Star size={16} className="text-yellow-400 fill-yellow-400" />
              <span className="font-medium text-sm">5.0 beoordeling op Google Reviews</span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight mb-6 leading-tight">
              Beeld dat raakt, <br />
              <span className="text-blue-300">strategie die werkt.</span>
            </h1>
            <p className="text-lg sm:text-xl text-blue-100 mb-10 max-w-2xl mx-auto lg:mx-0 font-light leading-relaxed">
              Wij zijn Blue Monkey Media. Jouw creatieve partner in Noord-Nederland voor hoogwaardige foto's en video's. We doen meer dan alleen mooie plaatjes schieten; we denken strategisch met je mee zodat jouw boodschap écht impact maakt bij jouw doelgroep.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <a href="#werk" className="bg-blue-500 text-white px-8 py-4 rounded-full font-bold hover:bg-blue-400 transition-colors shadow-lg shadow-blue-500/30 flex items-center justify-center gap-2">
                Bekijk onze cases <Play size={18} className="fill-white" />
              </a>
              <a href="#contact" className="bg-white/10 text-white border border-white/20 backdrop-blur-md px-8 py-4 rounded-full font-bold hover:bg-white/20 transition-colors flex items-center justify-center">
                Plan een kennismaking
              </a>
            </div>
          </div>
          <div className="lg:w-2/5 mt-16 lg:mt-0 hidden lg:block">
            {/* Visual element placeholder */}
            <div className="relative w-full aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-500">
               <div className="w-full h-full bg-slate-300 flex items-center justify-center border-8 border-white">
                  <span className="text-slate-500 font-medium">[Verticale Reel / Video Showcase]</span>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Waarom BMM (Features/Sweet Spot) */}
      <section id="aanpak" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-blue-600 font-bold tracking-wide uppercase text-sm mb-2">Onze werkwijze</h2>
            <h3 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-6">Niet zomaar een productiebedrijf, maar jouw creatieve partner.</h3>
            <p className="text-lg text-slate-600">
              Als communicatieprofessional weet jij als geen ander: een mooie video is waardeloos als hij het doel niet bereikt. Daarom combineren wij creativiteit met een strategische blik.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: <Users size={32} />, title: "Openhartig & Betrokken", desc: "Geen arrogantie, maar oprechte interesse. Korte lijntjes en een informele, persoonlijke samenwerking." },
              { icon: <TrendingUp size={32} />, title: "Strategisch Meedenken", desc: "Dankzij onze samenwerking met daar-om.nl stopt het niet bij het beeld; we denken mee over de verspreiding en conversie." },
              { icon: <CheckCircle size={32} />, title: "Kraakhelder Proces", desc: "Afspraak is afspraak. Geen verrassingen achteraf. We werken efficiënt, ondersteund door ons Orange Belt certificaat." },
              { icon: <Video size={32} />, title: "Overtreffende Kwaliteit", desc: "Goed is voor ons nooit goed genoeg. We verrassen je graag met high-end, vernieuwende en esthetische producties." }
            ].map((feature, idx) => (
              <div key={idx} className="bg-slate-50 rounded-2xl p-8 border border-slate-100 hover:shadow-xl hover:border-blue-100 transition-all duration-300 group">
                <div className="w-14 h-14 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-blue-600 group-hover:text-white transition-all">
                  {feature.icon}
                </div>
                <h4 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h4>
                <p className="text-slate-600 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio / Cases */}
      <section id="werk" className="py-24 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-blue-400 font-bold tracking-wide uppercase text-sm mb-2">Ons Werk</h2>
              <h3 className="text-3xl sm:text-4xl font-extrabold mb-4">Beelden die een verhaal vertellen.</h3>
              <p className="text-slate-300 text-lg">Bekijk hoe we de boodschap van andere mooie merken uit Noord-Nederland tot leven hebben gebracht.</p>
            </div>
            <a href="#" className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 font-bold transition-colors">
              Bekijk volledig portfolio <ArrowRight size={20} />
            </a>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: "Employer Branding Video", client: "TechBedrijf X", type: "Video" },
              { title: "Nieuwe Productlijn", client: "Merk Y", type: "Fotografie" },
              { title: "Sfeerimpressie Evenement", client: "Festival Z", type: "Aftermovie" },
            ].map((item, idx) => (
              <div key={idx} className="group relative rounded-2xl overflow-hidden cursor-pointer aspect-video bg-slate-800">
                <img src={`https://picsum.photos/seed/bmm-${idx}/800/600`} alt={`Case ${item.title}`} className="object-cover w-full h-full opacity-70 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent flex flex-col justify-end p-6">
                  <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    <span className="text-blue-400 text-sm font-bold mb-1 block">{item.type}</span>
                    <h4 className="text-2xl font-bold text-white mb-1">{item.title}</h4>
                    <p className="text-slate-300">{item.client}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Proof / Reviews */}
      <section className="py-24 bg-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="flex justify-center gap-1 mb-4">
              {[1,2,3,4,5].map(i => <Star key={i} size={28} className="text-yellow-400 fill-yellow-400" />)}
            </div>
            <h3 className="text-3xl font-extrabold text-slate-900 mb-4">"De creativiteit en het meedenken zijn top."</h3>
            <p className="text-slate-600 max-w-2xl mx-auto">
              We zijn trots op onze 5.0 rating op Google. Dit is wat communicatieprofessionals over onze samenwerking zeggen:
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { quote: "Ik ben heel blij met Blue Monkey Media. Ze snappen precies wat onze doelgroep nodig heeft. En het zijn ook gewoon hele leuke jongens om mee samen te werken!", author: "Communicatieadviseur", company: "Zorginstelling Noord" },
              { quote: "Het strategisch meedenken in het voortraject was goud waard. De uiteindelijke merkvideo heeft onze verwachtingen overtroffen.", author: "Marketing Manager", company: "MKB Bedrijf Groningen" },
              { quote: "Super flexibel en professioneel. Ze nemen echt de tijd om je te leren kennen en dat zie je terug in het authentieke eindresultaat.", author: "Communicatiespecialist", company: "Onderwijsgroep" }
            ].map((review, idx) => (
              <div key={idx} className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 relative">
                <MessageCircle className="absolute top-6 right-6 text-blue-100 w-12 h-12" />
                <p className="text-slate-700 italic mb-6 relative z-10">"{review.quote}"</p>
                <div>
                  <p className="font-bold text-slate-900">{review.author}</p>
                  <p className="text-sm text-slate-500">{review.company}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section id="team" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2">
            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-4">
                <div className="rounded-2xl overflow-hidden aspect-square bg-slate-200 shadow-md">
                  <img src="https://www.bluemonkey.media/wp-content/uploads/2019/12/jesse.webp" alt="Portret Jesse" className="object-cover w-full h-full" />
                </div>
                <div className="rounded-2xl overflow-hidden aspect-square bg-slate-200 shadow-md">
                  <img src="https://www.bluemonkey.media/wp-content/uploads/2019/12/lasse.webp" alt="Portret Lasse" className="object-cover w-full h-full" />
                </div>
              </div>
              <div className="flex flex-col gap-4 pt-12">
                <div className="rounded-2xl overflow-hidden aspect-square bg-slate-200 shadow-md">
                  <img src="https://www.bluemonkey.media/wp-content/uploads/2019/12/aron.webp" alt="Portret Aron" className="object-cover w-full h-full" />
                </div>
                <div className="rounded-2xl overflow-hidden aspect-[4/5] bg-slate-200 shadow-md">
                  <img src="https://www.bluemonkey.media/wp-content/uploads/2025/01/lasse-met-oude-camera.webp" alt="Lasse aan het werk met oude camera" className="object-cover w-full h-full" />
                </div>
              </div>
            </div>
          </div>
          <div className="lg:w-1/2">
            <h2 className="text-blue-600 font-bold tracking-wide uppercase text-sm mb-2">Wie zijn wij</h2>
            <h3 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-6">Ontmoet de apen achter de camera's.</h3>
            <p className="text-lg text-slate-600 mb-6">
              Wij zijn Jesse, Aron en Lasse. Een klein, hecht team met een enorme passie voor beeld. Omdat we kleinschalig zijn, heb je altijd direct contact met de makers. Geen ruis op de lijn, maar volle focus op jouw project.
            </p>
            <p className="text-lg text-slate-600 mb-8">
              We zijn open, eigenwijs (op een goede manier!) en houden van een informele sfeer. We geloven dat de beste resultaten ontstaan wanneer we ons echt verbinden met jou en jouw organisatie.
            </p>
            <ul className="space-y-3 mb-8">
              {['Korte en directe lijntjes', 'Gecertificeerd efficiënt (Orange Belt Lean Six Sigma)', 'Een flinke dosis enthousiasme'].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-slate-700 font-medium">
                  <CheckCircle size={20} className="text-blue-500" /> {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="contact" className="py-24 bg-blue-600 text-white relative overflow-hidden">
        {/* Abstract background shapes */}
        <div className="absolute top-0 right-0 -mr-32 -mt-32 w-96 h-96 rounded-full bg-blue-500 blur-3xl opacity-50"></div>
        <div className="absolute bottom-0 left-0 -ml-32 -mb-32 w-96 h-96 rounded-full bg-blue-700 blur-3xl opacity-50"></div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl sm:text-5xl font-extrabold mb-6">Klaar om jouw boodschap de wereld in te slingeren?</h2>
          <p className="text-xl text-blue-100 mb-10">
            Laten we samen kijken hoe we met foto en video jouw doelen kunnen behalen. De koffie (of bananensmoothie) staat klaar in onze studio.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button className="bg-white text-blue-600 px-8 py-4 rounded-full font-bold text-lg hover:bg-slate-100 transition-colors shadow-lg shadow-blue-900/20">
              Neem direct contact op
            </button>
            <button className="bg-blue-700 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-blue-800 transition-colors border border-blue-500">
              Bel Jesse: 06 1234 5678
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-12 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center group cursor-pointer" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>
            <Logo className="h-10 w-auto text-white transition-all duration-500 group-hover:scale-110 group-hover:-rotate-2" />
          </div>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
            <a href="#" className="hover:text-white transition-colors">Instagram</a>
            <a href="#" className="hover:text-white transition-colors">Partner: daar-om.nl</a>
          </div>
          <div className="text-sm">
            &copy; {new Date().getFullYear()} Blue Monkey Media. Alle rechten voorbehouden.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
