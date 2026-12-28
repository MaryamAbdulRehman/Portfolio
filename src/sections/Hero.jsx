import { motion } from 'framer-motion'

const Hero = () => {

  const handleScroll = (e, href) => {
    e.preventDefault()
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center px-6 lg:px-8 pt-20 overflow-hidden"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-4xl mx-auto w-full text-center flex flex-col items-center gap-6 py-16"
      >
        <p className="text-neutral-400">AI Engineer · Lahore</p>
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-semibold tracking-tight text-white leading-none">
          Maryam Abdul Rehman
        </h1>
        <p className="text-xl md:text-2xl text-neutral-200">
          I build practical AI systems with NLP, LLMs and machine learning.
        </p>
        <p className="text-neutral-400 leading-relaxed max-w-xl">
          BS Software Engineering graduate, currently a Research Analyst Intern in Adversarial Research and Responsible AI at NIFTAC.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <button className="glow-button px-7 py-3 rounded-full font-semibold" onClick={(e) => handleScroll(e, '#projects')}>
            View projects
          </button>
          <a href="/Maryam_Abdul_Rehman_CV.pdf" download className="px-7 py-3 rounded-full border border-neutral-700 text-white hover:border-white">
            Download CV
          </a>
          <button className="px-7 py-3 rounded-full border border-neutral-700 text-white hover:border-white" onClick={(e) => handleScroll(e, '#contact')}>
            Contact me
          </button>
        </div>
      </motion.div>
    </section>
  )
}

export default Hero
