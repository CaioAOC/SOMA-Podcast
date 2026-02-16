import { useState, useRef, useEffect } from 'react';
import { motion } from 'motion/react';
import { ChevronDown, Instagram, Mic, Sparkles, TrendingUp } from 'lucide-react';
import somaLogo from '@/assets/2185e3c2ac106d96f7f580a86c4d2d23998d8a48.png';
import { AnimatedBackground } from './components/AnimatedBackground';
import { GoogleDriveVideo } from './components/GoogleDriveVideo';

export default function App() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isVideoSection, setIsVideoSection] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const videoSectionRef = useRef<HTMLDivElement>(null);

  const scrollToSlide = (index: number) => {
    setCurrentSlide(index);
    setIsVideoSection(false);
    window.scrollTo({
      top: index * window.innerHeight,
      behavior: 'smooth'
    });
  };

  const scrollToVideos = () => {
    setIsVideoSection(true);
    videoSectionRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      setScrollY(scrollPosition);
      const windowHeight = window.innerHeight;
      const slideIndex = Math.round(scrollPosition / windowHeight);
      
      if (videoSectionRef.current) {
        const videoSectionTop = videoSectionRef.current.offsetTop;
        if (scrollPosition >= videoSectionTop - 100) {
          setIsVideoSection(true);
        } else {
          setIsVideoSection(false);
          setCurrentSlide(slideIndex);
        }
      }

      // Show back to top button when scrolled down more than 500px
      if (scrollPosition > 500) {
        setShowBackToTop(true);
      } else {
        setShowBackToTop(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="bg-black text-white overflow-x-hidden relative">
      <AnimatedBackground />

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-black/60 backdrop-blur-xl border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <motion.div 
            className="flex items-center gap-3"
            whileHover={{ scale: 1.05 }}
            transition={{ type: 'spring', stiffness: 400 }}
          >
            <img src={somaLogo} alt="SOMA" className="h-10" />
          </motion.div>
          
          <div className="flex gap-6 items-center">
            {['Início', 'Pacotes', 'Escolha', 'Comparação'].map((item, idx) => (
              <motion.button
                key={item}
                onClick={() => idx === 3 ? scrollToVideos() : scrollToSlide(idx)}
                className={`transition-all duration-300 ${
                  (idx === currentSlide && !isVideoSection) || (idx === 3 && isVideoSection)
                    ? 'text-[#9b87f5]'
                    : 'text-gray-400 hover:text-white'
                }`}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                {item}
              </motion.button>
            ))}
            <motion.a
              href="https://www.instagram.com/soma.mktbr/"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gradient-to-r from-[#9b87f5] to-[#7c3aed] text-white px-6 py-2 rounded-full flex items-center gap-2"
              whileHover={{ scale: 1.05, boxShadow: '0 0 20px rgba(155, 135, 245, 0.5)' }}
              whileTap={{ scale: 0.95 }}
            >
              <Instagram className="w-4 h-4" />
              Contato
            </motion.a>
          </div>
        </div>
      </nav>

      {/* Slide 1 - Hero */}
      <section className="min-h-screen flex items-center justify-center relative">
        <motion.div
          className="max-w-5xl mx-auto px-6 text-center relative z-10"
          style={{
            y: scrollY * 0.3,
            opacity: 1 - scrollY / 500,
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.span
              className="text-[#9b87f5] uppercase tracking-[0.3em] inline-block mb-6 text-sm"
              animate={{ opacity: [0.7, 1, 0.7] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              Presença Digital Premium
            </motion.span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="text-5xl md:text-7xl mb-8 leading-[1.2]"
          >
            Você pode ter um podcast.
            <br />
            <span className="text-[#9b87f5]">
              Ou pode ter um podcast
            </span>
            <br />
            que vira presença digital de verdade.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="text-lg text-gray-400 mb-4 max-w-2xl mx-auto"
          >
            A diferença é o quanto esse conteúdo segura atenção e faz sua marca ser lembrada.
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.7 }}
            className="text-xl text-white mb-12"
          >
            <span className="text-[#9b87f5]">Entrar no jogo</span>,{' '}
            <span className="text-[#9b87f5]">subir o nível</span> ou{' '}
            <span className="text-[#9b87f5]">dominar o formato</span>.
          </motion.p>

          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.9, ease: [0.22, 1, 0.36, 1] }}
            onClick={() => scrollToSlide(1)}
            className="bg-gradient-to-r from-[#9b87f5] to-[#7c3aed] text-white px-10 py-4 rounded-full inline-flex items-center gap-2 group relative overflow-hidden"
            whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(155, 135, 245, 0.6)' }}
            whileTap={{ scale: 0.95 }}
          >
            <span className="relative z-10">Conhecer os pacotes</span>
            <ChevronDown className="w-5 h-5 relative z-10 group-hover:translate-y-1 transition-transform" />
            <motion.div
              className="absolute inset-0 bg-white"
              initial={{ scaleX: 0 }}
              whileHover={{ scaleX: 1 }}
              transition={{ duration: 0.3 }}
              style={{ opacity: 0.1, transformOrigin: 'left' }}
            />
          </motion.button>
        </motion.div>

        <motion.div
          animate={{ y: [0, 15, 0] }}
          transition={{ repeat: Infinity, duration: 2.5, ease: 'easeInOut' }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10"
        >
          <ChevronDown className="w-8 h-8 text-[#9b87f5]" />
        </motion.div>
      </section>

      {/* Slide 2 - Packages */}
      <section className="min-h-screen flex items-center justify-center py-20 px-6 relative z-10">
        <div className="max-w-7xl mx-auto w-full">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            viewport={{ once: false, amount: 0.3 }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl md:text-6xl mb-6">
              Três níveis. Três <span className="text-[#9b87f5]">resultados</span>.
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Básico */}
            <motion.div
              initial={{ opacity: 0, x: -80, rotateY: -15 }}
              whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              viewport={{ once: false, amount: 0.3 }}
              whileHover={{ y: -10, transition: { duration: 0.3 } }}
              className="bg-gradient-to-br from-white/5 to-white/0 border border-white/10 rounded-3xl p-8 backdrop-blur-sm group relative overflow-hidden"
            >
              <motion.div
                className="absolute inset-0 bg-gradient-to-br from-[#9b87f5]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              />
              
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-6">
                  <motion.div
                    className="w-12 h-12 bg-[#9b87f5]/20 rounded-full flex items-center justify-center"
                    whileHover={{ rotate: 360, scale: 1.2 }}
                    transition={{ duration: 0.6 }}
                  >
                    <Mic className="w-6 h-6 text-[#9b87f5]" />
                  </motion.div>
                  <h3 className="text-3xl">Básico</h3>
                </div>

                <ul className="space-y-3 mb-6 text-gray-300 text-sm">
                  <li className="flex items-start gap-2">
                    <span className="text-[#9b87f5] mt-1">•</span>
                    <span>Até <strong className="text-white">2 pessoas</strong></span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#9b87f5] mt-1">•</span>
                    <span><strong className="text-white">5 episódios</strong></span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#9b87f5] mt-1">•</span>
                    <span><strong className="text-white">30 cortes padrão</strong></span>
                  </li>
                </ul>

                <p className="text-gray-400 text-sm leading-relaxed">
                  Volume de conteúdo pronto para postar. Presença no padrão de mercado.
                </p>
              </div>
            </motion.div>

            {/* Intermediário */}
            <motion.div
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              viewport={{ once: false, amount: 0.3 }}
              whileHover={{ y: -10, scale: 1.02, transition: { duration: 0.3 } }}
              className="bg-gradient-to-br from-[#9b87f5]/10 to-[#9b87f5]/0 border-2 border-[#9b87f5] rounded-3xl p-8 relative overflow-hidden group transform md:-translate-y-6"
            >
              <motion.div
                className="absolute inset-0 bg-gradient-to-br from-[#9b87f5]/20 to-transparent"
                animate={{ opacity: [0.3, 0.5, 0.3] }}
                transition={{ duration: 3, repeat: Infinity }}
              />

              <div className="absolute top-4 right-4 z-20">
                <motion.span
                  className="bg-[#9b87f5] text-white px-4 py-1 rounded-full text-sm inline-block"
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  ⭐ Mais Popular
                </motion.span>
              </div>

              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-6">
                  <motion.div
                    className="w-12 h-12 bg-[#9b87f5] rounded-full flex items-center justify-center"
                    whileHover={{ rotate: 360, scale: 1.2 }}
                    transition={{ duration: 0.6 }}
                  >
                    <TrendingUp className="w-6 h-6 text-white" />
                  </motion.div>
                  <h3 className="text-3xl">Intermediário</h3>
                </div>

                <ul className="space-y-3 mb-6 text-gray-300 text-sm">
                  <li className="flex items-start gap-2">
                    <span className="text-[#9b87f5] mt-1">•</span>
                    <span>Até <strong className="text-white">4 pessoas</strong></span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#9b87f5] mt-1">•</span>
                    <span><strong className="text-white">5 episódios</strong></span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#9b87f5] mt-1">•</span>
                    <span><strong className="text-white">30 cortes padrão</strong></span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#9b87f5] mt-1">✨</span>
                    <span><strong className="text-[#9b87f5]">+ 5 cortes profissionais</strong></span>
                  </li>
                </ul>

                <p className="text-gray-300 text-sm leading-relaxed">
                  Peças prontas para performar com ritmo, impacto e cara de conteúdo grande.
                </p>
              </div>
            </motion.div>

            {/* Pro */}
            <motion.div
              initial={{ opacity: 0, x: 80, rotateY: 15 }}
              whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              viewport={{ once: false, amount: 0.3 }}
              whileHover={{ y: -10, transition: { duration: 0.3 } }}
              className="bg-gradient-to-br from-white/5 to-white/0 border border-white/10 rounded-3xl p-8 backdrop-blur-sm group relative overflow-hidden"
            >
              <motion.div
                className="absolute inset-0 bg-gradient-to-br from-[#9b87f5]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              />

              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-6">
                  <motion.div
                    className="w-12 h-12 bg-[#9b87f5]/20 rounded-full flex items-center justify-center"
                    whileHover={{ rotate: 360, scale: 1.2 }}
                    transition={{ duration: 0.6 }}
                  >
                    <Sparkles className="w-6 h-6 text-[#9b87f5]" />
                  </motion.div>
                  <h3 className="text-3xl">Pro</h3>
                </div>

                <ul className="space-y-3 mb-6 text-gray-300 text-sm">
                  <li className="flex items-start gap-2">
                    <span className="text-[#9b87f5] mt-1">•</span>
                    <span>Até <strong className="text-white">4 pessoas</strong></span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#9b87f5] mt-1">•</span>
                    <span><strong className="text-white">5 episódios</strong></span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#9b87f5] mt-1">✨</span>
                    <span><strong className="text-[#9b87f5]">35 cortes profissionais</strong></span>
                  </li>
                </ul>

                <p className="text-gray-400 text-sm leading-relaxed">
                  Motor de marketing. Disputa atenção com os melhores. Chance real de viralizar.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Slide 3 - Call to Action */}
      <section className="min-h-screen flex items-center justify-center px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          viewport={{ once: false, amount: 0.3 }}
          className="max-w-4xl mx-auto text-center"
        >
          <motion.h2
            className="text-5xl md:text-6xl mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: false }}
          >
            A escolha é <span className="text-[#9b87f5]">simples</span>
          </motion.h2>

          <div className="space-y-6 mb-12">
            {[
              { text: 'presença mínima e começar', pack: 'Básico' },
              { text: 'volume e cortes que puxam performance', pack: 'Intermediário' },
              { text: 'presença forte e cortes prontos para competir', pack: 'Pro' },
            ].map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.15, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                viewport={{ once: false, amount: 0.5 }}
                whileHover={{ x: 10, transition: { duration: 0.2 } }}
                className="bg-white/5 border border-white/10 rounded-2xl p-5 text-left backdrop-blur-sm group relative overflow-hidden"
              >
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-[#9b87f5]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                />
                <p className="text-lg relative z-10">
                  <strong className="text-[#9b87f5]">{item.text}</strong> → {item.pack}
                </p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            viewport={{ once: false }}
            className="bg-gradient-to-r from-[#9b87f5]/10 via-[#9b87f5]/5 to-transparent border border-[#9b87f5]/30 rounded-2xl p-8 backdrop-blur-sm"
          >
            <p className="text-lg mb-8 text-gray-300">
              Diga seu objetivo: <span className="text-[#9b87f5]">autoridade</span>,{' '}
              <span className="text-[#9b87f5]">vendas</span> ou{' '}
              <span className="text-[#9b87f5]">crescimento</span>.
              <br />
              Montamos o projeto ideal para o seu nicho.
            </p>

            <motion.button
              onClick={scrollToVideos}
              className="bg-gradient-to-r from-[#9b87f5] to-[#7c3aed] text-white px-10 py-4 rounded-full inline-flex items-center gap-2 group"
              whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(155, 135, 245, 0.6)' }}
              whileTap={{ scale: 0.95 }}
            >
              Ver a diferença na prática
              <ChevronDown className="w-5 h-5 group-hover:translate-y-1 transition-transform" />
            </motion.button>
          </motion.div>
        </motion.div>
      </section>

      {/* Video Comparison Section */}
      <section ref={videoSectionRef} className="min-h-screen py-20 px-6 bg-gradient-to-b from-black via-[#9b87f5]/5 to-black relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="max-w-7xl mx-auto"
        >
          <div className="text-center mb-16">
            <motion.h2
              className="text-5xl md:text-6xl mb-6"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              Veja a <span className="text-[#9b87f5]">diferença</span> na prática
            </motion.h2>
            <p className="text-xl text-gray-400">
              Compare os cortes padrão com os cortes profissionais
            </p>
          </div>

          <VideoComparison />

          {/* Final CTA */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            viewport={{ once: true }}
            className="mt-20 text-center bg-gradient-to-r from-[#9b87f5] to-[#7c3aed] rounded-3xl p-12 relative overflow-hidden group"
          >
            <motion.div
              className="absolute inset-0 bg-white"
              animate={{ opacity: [0.05, 0.1, 0.05] }}
              transition={{ duration: 3, repeat: Infinity }}
            />
            
            <div className="relative z-10">
              <h3 className="text-4xl md:text-5xl mb-6">
                Transforme sua voz em presença digital imbatível.
              </h3>
              <p className="text-xl mb-8 opacity-90">
                Não é só sobre ter um podcast. É sobre dominar o formato.
              </p>
              <motion.a
                href="https://www.instagram.com/soma.mktbr/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-white text-[#9b87f5] px-10 py-4 rounded-full"
                whileHover={{ scale: 1.1, boxShadow: '0 10px 40px rgba(0, 0, 0, 0.3)' }}
                whileTap={{ scale: 0.95 }}
              >
                <Instagram className="w-6 h-6" />
                <span className="text-xl">Fale conosco no Instagram</span>
              </motion.a>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* Back to Top Button */}
      {showBackToTop && (
        <motion.button
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 100 }}
          className="fixed bottom-10 right-10 z-50 bg-gradient-to-r from-[#9b87f5] to-[#7c3aed] text-white p-4 rounded-full shadow-2xl backdrop-blur-sm border border-white/20 group"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          whileHover={{ 
            scale: 1.15, 
            boxShadow: '0 0 40px rgba(155, 135, 245, 0.8)',
            rotate: -10
          }}
          whileTap={{ scale: 0.9 }}
          transition={{ type: 'spring', stiffness: 400, damping: 17 }}
        >
          <motion.div
            animate={{ y: [0, -5, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
          >
            <ChevronDown className="w-6 h-6 transform rotate-180" />
          </motion.div>
          
          {/* Glow effect on hover */}
          <motion.div
            className="absolute inset-0 bg-white rounded-full"
            initial={{ opacity: 0, scale: 0.8 }}
            whileHover={{ opacity: 0.2, scale: 1.2 }}
            transition={{ duration: 0.3 }}
          />
        </motion.button>
      )}
    </div>
  );
}

function VideoComparison() {
  const videos = [
    {
      id: 1,
      name: 'Corte #1',
      basicFileId: '15c1w9KEyiUk0NrOtcpFIDBA2cYSmBTpx',
      professionalFileId: '1unr-R7g9-njhFwVmpVflx9liKAZsFkwl',
    },
    {
      id: 2,
      name: 'Corte #2',
      basicFileId: '14mfwtlSIQTrF4qbPRQqq-LzmH-cLg7e1',
      professionalFileId: '19oPWlYXW52MO74QfvE7yiUnn7XkVWeiE',
    },
    {
      id: 3,
      name: 'Corte #3',
      basicFileId: '1p6OmgXqJOeq0LX8bX78NSwRTYrsN7gXJ',
      professionalFileId: '1jbYLifaY8qjpBVB8AQuQOb6Gjowtw8ua',
    },
  ];

  return (
    <div className="space-y-16">
      {videos.map((video, index) => (
        <motion.div
          key={video.id}
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
          viewport={{ once: true, amount: 0.2 }}
          whileHover={{ scale: 1.02, transition: { duration: 0.3 } }}
          className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-sm relative overflow-hidden group"
        >
          <motion.div
            className="absolute inset-0 bg-gradient-to-br from-[#9b87f5]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          />

          <h3 className="text-3xl mb-8 text-center relative z-10">{video.name}</h3>

          <div className="grid md:grid-cols-2 gap-8 relative z-10">
            {/* Corte Básico */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <div className="bg-[#9b87f5]/10 border border-[#9b87f5]/30 rounded-2xl p-4 mb-4">
                <h4 className="text-xl text-center">Corte Padrão</h4>
              </div>
              <motion.div
                className="aspect-[9/16] bg-black/50 rounded-2xl border border-white/10 flex items-center justify-center overflow-hidden"
                whileHover={{ borderColor: 'rgba(155, 135, 245, 0.5)' }}
              >
                <GoogleDriveVideo fileId={video.basicFileId} title={`Corte Padrão ${video.id}`} />
              </motion.div>
            </motion.div>

            {/* Corte Profissional */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <div className="bg-[#9b87f5] rounded-2xl p-4 mb-4">
                <h4 className="text-xl text-center flex items-center justify-center gap-2">
                  <Sparkles className="w-5 h-5" />
                  Corte Profissional
                </h4>
              </div>
              <motion.div
                className="aspect-[9/16] bg-black/50 rounded-2xl border border-[#9b87f5] flex items-center justify-center overflow-hidden"
                whileHover={{ boxShadow: '0 0 30px rgba(155, 135, 245, 0.5)' }}
              >
                <GoogleDriveVideo fileId={video.professionalFileId} title={`Corte Profissional ${video.id}`} />
              </motion.div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="mt-6 bg-[#9b87f5]/10 border border-[#9b87f5]/30 rounded-xl p-4 relative z-10"
          >
            <p className="text-center text-gray-300 text-sm">
              <strong className="text-[#9b87f5]">Diferença:</strong> Legendas animadas, efeitos visuais e cortes estratégicos para máxima performance
            </p>
          </motion.div>
        </motion.div>
      ))}
    </div>
  );
}
