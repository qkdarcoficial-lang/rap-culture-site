import './App.css'
import { useState } from 'react'
import { motion } from 'framer-motion'
import { Music, Users, Mic, Headphones, Heart, Star } from 'lucide-react'

// Importando as imagens
import hiphopCulture from './assets/JQUBCaTwayC2.jpg'
import graffitiArt from './assets/SkKcxrQ6Ft9j.jpg'
import djImage from './assets/UWOa4hfuV5Xs.jpg'
import breakdanceImage from './assets/OlKXgfW2sQjp.webp'
import microphoneImage from './assets/pyFD1efdggK2.jpg'
import rapGraffiti from './assets/dQoBLRDJkEyL.jpg'

function App() {
  const [activeSection, setActiveSection] = useState('home')

  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  }

  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-black text-white">
      {/* Header */}
      <header className="fixed top-0 w-full z-50 bg-black/80 backdrop-blur-md border-b border-purple-500/20">
        <nav className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <motion.div 
              className="flex items-center space-x-2"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Mic className="h-8 w-8 text-purple-400" />
              <span className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                RAP CULTURE
              </span>
            </motion.div>
            
            <motion.div 
              className="hidden md:flex space-x-8"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              {['home', 'historia', 'elementos', 'artistas'].map((section) => (
                <button
                  key={section}
                  onClick={() => setActiveSection(section)}
                  className={`capitalize transition-colors hover:text-purple-400 ${
                    activeSection === section ? 'text-purple-400' : 'text-gray-300'
                  }`}
                >
                  {section === 'home' ? 'Início' : 
                   section === 'historia' ? 'História' : 
                   section === 'elementos' ? 'Elementos' : 'Artistas'}
                </button>
              ))}
            </motion.div>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      {activeSection === 'home' && (
        <section className="pt-20 min-h-screen flex items-center">
          <div className="container mx-auto px-6">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div
                variants={staggerContainer}
                initial="initial"
                animate="animate"
                className="space-y-8"
              >
                <motion.h1 
                  variants={fadeInUp}
                  className="text-5xl lg:text-7xl font-bold leading-tight"
                >
                  A Cultura do
                  <span className="block bg-gradient-to-r from-purple-400 via-pink-400 to-red-400 bg-clip-text text-transparent">
                    RAP
                  </span>
                </motion.h1>
                
                <motion.p 
                  variants={fadeInUp}
                  className="text-xl text-gray-300 leading-relaxed"
                >
                  Descubra a rica história e cultura do Hip Hop, desde suas raízes no Bronx até se tornar 
                  um movimento global que transformou a música, arte e sociedade.
                </motion.p>
                
                <motion.div 
                  variants={fadeInUp}
                  className="flex flex-wrap gap-4"
                >
                  <button 
                    onClick={() => setActiveSection('historia')}
                    className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 px-8 py-3 rounded-full font-semibold transition-all transform hover:scale-105"
                  >
                    Explorar História
                  </button>
                  <button 
                    onClick={() => setActiveSection('elementos')}
                    className="border-2 border-purple-400 hover:bg-purple-400 hover:text-black px-8 py-3 rounded-full font-semibold transition-all"
                  >
                    Ver Elementos
                  </button>
                </motion.div>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="relative"
              >
                <div className="relative overflow-hidden rounded-2xl">
                  <img 
                    src={hiphopCulture} 
                    alt="Cultura Hip Hop" 
                    className="w-full h-96 object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      )}

      {/* História Section */}
      {activeSection === 'historia' && (
        <section className="pt-20 min-h-screen">
          <div className="container mx-auto px-6 py-12">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                História do Rap
              </h2>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                Uma jornada através do tempo, desde as ruas do Bronx até o fenômeno mundial
              </p>
            </motion.div>

            <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
              >
                <h3 className="text-3xl font-bold mb-6 text-purple-400">As Raízes</h3>
                <p className="text-gray-300 leading-relaxed mb-6">
                  O rap teve origem na Jamaica, em meados da década de 1960, quando surgiram os sistemas de som, 
                  que eram colocados nas ruas dos guetos jamaicanos. Esses sistemas de som eram usados para tocar 
                  músicas e os DJs começaram a falar sobre as batidas, o que é considerado o precursor do rap.
                </p>
                <p className="text-gray-300 leading-relaxed">
                  Quando os imigrantes jamaicanos levaram essa cultura para o Bronx, Nova Iorque, na década de 1970, 
                  ela evoluiu para o que conhecemos como hip hop, com a adição de elementos como o grafite, 
                  o breakdance e o DJing.
                </p>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="relative"
              >
                <img 
                  src={graffitiArt} 
                  alt="Arte do Grafite" 
                  className="w-full h-80 object-cover rounded-xl"
                />
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="bg-gradient-to-r from-purple-900/50 to-pink-900/50 rounded-2xl p-8 backdrop-blur-sm border border-purple-500/20"
            >
              <h3 className="text-2xl font-bold mb-4 text-purple-400">Etimologia</h3>
              <p className="text-gray-300 leading-relaxed">
                Estudos apontam que "o uso da palavra 'rap', há tempos presente nos dicionários de inglês, 
                remonta ao século XIV. Referindo-se a algo como 'bater' ou 'criticar', antes mesmo da eclosão 
                da música rap o termo já aparecia no contexto de jogos de improviso e insulto verbal, prática 
                corriqueira entre negros de algumas cidades dos Estados Unidos".
              </p>
            </motion.div>
          </div>
        </section>
      )}

      {/* Elementos Section */}
      {activeSection === 'elementos' && (
        <section className="pt-20 min-h-screen">
          <div className="container mx-auto px-6 py-12">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Os 5 Pilares do Hip Hop
              </h2>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                Conheça os elementos fundamentais que formam a cultura hip hop
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  title: "MCing (Rapping)",
                  description: "A arte de rimar e fazer poesia sobre uma batida.",
                  icon: <Mic className="h-8 w-8" />,
                  image: microphoneImage
                },
                {
                  title: "DJing",
                  description: "A arte de criar e manipular batidas e sons usando toca-discos e mixers.",
                  icon: <Headphones className="h-8 w-8" />,
                  image: djImage
                },
                {
                  title: "Breaking (Breakdance)",
                  description: "Um estilo de dança de rua que se desenvolveu como parte da cultura hip hop.",
                  icon: <Users className="h-8 w-8" />,
                  image: breakdanceImage
                },
                {
                  title: "Graffiti",
                  description: "A arte visual de pintar ou escrever em paredes ou outras superfícies públicas.",
                  icon: <Star className="h-8 w-8" />,
                  image: rapGraffiti
                },
                {
                  title: "Conhecimento",
                  description: "O entendimento e a consciência da história, da cultura e dos valores do hip hop.",
                  icon: <Heart className="h-8 w-8" />,
                  image: hiphopCulture
                }
              ].map((element, index) => (
                <motion.div
                  key={element.title}
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="bg-gradient-to-br from-purple-900/50 to-pink-900/50 rounded-xl p-6 backdrop-blur-sm border border-purple-500/20 hover:border-purple-400/40 transition-all group hover:scale-105"
                >
                  <div className="flex items-center mb-4">
                    <div className="text-purple-400 mr-3 group-hover:text-pink-400 transition-colors">
                      {element.icon}
                    </div>
                    <h3 className="text-xl font-bold text-white">{element.title}</h3>
                  </div>
                  
                  {element.image && (
                    <div className="mb-4 overflow-hidden rounded-lg">
                      <img 
                        src={element.image} 
                        alt={element.title}
                        className="w-full h-32 object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                    </div>
                  )}
                  
                  <p className="text-gray-300 leading-relaxed">{element.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Artistas Section */}
      {activeSection === 'artistas' && (
        <section className="pt-20 min-h-screen">
          <div className="container mx-auto px-6 py-12">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Artistas Notáveis
              </h2>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                Conheça alguns dos artistas que moldaram a cultura do rap
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  name: "Snoop Dogg",
                  description: "Um dos mais antigos e conhecidos cantores de rap do mundo. Aos 48 anos de idade, o cantor possui 19 álbuns de estúdio gravados.",
                  achievement: "Pioneiro do West Coast Rap"
                },
                {
                  name: "Big Daddy Kane",
                  description: "Pioneiro na criação do estilo rap rápido e duplo, ele atraiu as mulheres com seu carisma e habilidade lírica.",
                  achievement: "Criador do Rap Rápido"
                },
                {
                  name: "Mobb Deep",
                  description: "Duo muito influente nos anos 90, conhecido por suas letras cruas e batidas sombrias que definiram o East Coast rap.",
                  achievement: "Influência dos Anos 90"
                },
                {
                  name: "Foxy Brown",
                  description: "Uma das principais rappers femininas dos anos 90, conhecida por suas letras provocativas e flow único.",
                  achievement: "Pioneira do Rap Feminino"
                },
                {
                  name: "Lil' Kim",
                  description: "Rapper feminina icônica que quebrou barreiras e estabeleceu novos padrões para mulheres no hip hop.",
                  achievement: "Ícone Feminino do Hip Hop"
                }
              ].map((artist, index) => (
                <motion.div
                  key={artist.name}
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="bg-gradient-to-br from-purple-900/50 to-pink-900/50 rounded-xl p-6 backdrop-blur-sm border border-purple-500/20 hover:border-purple-400/40 transition-all group hover:scale-105"
                >
                  <div className="flex items-center mb-4">
                    <Music className="h-6 w-6 text-purple-400 mr-3 group-hover:text-pink-400 transition-colors" />
                    <h3 className="text-xl font-bold text-white">{artist.name}</h3>
                  </div>
                  
                  <div className="mb-3">
                    <span className="inline-block bg-purple-600/30 text-purple-300 px-3 py-1 rounded-full text-sm">
                      {artist.achievement}
                    </span>
                  </div>
                  
                  <p className="text-gray-300 leading-relaxed">{artist.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className="bg-black/50 border-t border-purple-500/20 py-8">
        <div className="container mx-auto px-6 text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <Mic className="h-6 w-6 text-purple-400" />
            <span className="text-xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              RAP CULTURE
            </span>
          </div>
          <p className="text-gray-400">
            Celebrando a rica história e cultura do Hip Hop
          </p>
        </div>
      </footer>
    </div>
  )
}

export default App
