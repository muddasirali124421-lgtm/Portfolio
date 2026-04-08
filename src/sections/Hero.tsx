import { motion } from 'framer-motion'
import { ArrowRight, Sparkles, Zap, Globe } from 'lucide-react'
import FloatingParticles from '../components/FloatingParticles'

const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.25, 0.4, 0.25, 1] },
    },
  }

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden pt-20">
      <div className="absolute inset-0 bg-gradient-to-br from-dark-900 via-dark-800 to-dark-900" />
      
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-accent-purple/30 rounded-full blur-[128px] animate-pulse-slow" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent-pink/30 rounded-full blur-[128px] animate-pulse-slow animation-delay-200" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-accent-cyan/20 rounded-full blur-[128px] animate-pulse-slow animation-delay-400" />
      </div>

      <FloatingParticles count={30} />

      <div className="section-padding relative z-10 w-full">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="text-center lg:text-left"
            >
              <motion.div
                variants={itemVariants}
                className="inline-flex items-center space-x-2 glass px-4 py-2 rounded-full mb-6"
              >
                <Sparkles className="w-4 h-4 text-accent-purple" />
                <span className="text-sm font-medium text-gray-300">Available for Freelance Work</span>
              </motion.div>

              <motion.h1
                variants={itemVariants}
                className="heading-xl mb-6"
              >
                I Build{' '}
                <span className="gradient-text">High-Converting</span>{' '}
                Websites That Grow Your Business
              </motion.h1>

              <motion.p
                variants={itemVariants}
                className="text-body text-lg mb-8 max-w-xl mx-auto lg:mx-0"
              >
                Frontend Developer | React Expert | Fiverr Seller. Transforming ideas into stunning, 
                responsive web experiences that drive results for clients worldwide.
              </motion.p>

              <motion.div
                variants={itemVariants}
                className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-12"
              >
                <motion.button
                  className="btn-primary flex items-center justify-center space-x-2 group"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    const element = document.querySelector('#contact')
                    element?.scrollIntoView({ behavior: 'smooth' })
                  }}
                >
                  <span>Hire Me</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </motion.button>
                
                <motion.button
                  className="btn-secondary"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    const element = document.querySelector('#portfolio')
                    element?.scrollIntoView({ behavior: 'smooth' })
                  }}
                >
                  View Portfolio
                </motion.button>
              </motion.div>

              <motion.div
                variants={itemVariants}
                className="flex flex-wrap justify-center lg:justify-start gap-6 text-sm text-gray-400"
              >
                <div className="flex items-center space-x-2">
                  <Zap className="w-4 h-4 text-accent-cyan" />
                  <span>Fast Delivery</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Globe className="w-4 h-4 text-accent-purple" />
                  <span>Global Clients</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Sparkles className="w-4 h-4 text-accent-pink" />
                  <span>Premium Quality</span>
                </div>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8, rotateY: -15 }}
              animate={{ opacity: 1, scale: 1, rotateY: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="relative hidden lg:block"
            >
              <div className="relative w-full aspect-square max-w-lg mx-auto">
                <motion.div
                  className="absolute inset-0 rounded-3xl bg-gradient-to-br from-accent-purple/20 to-accent-pink/20 blur-2xl"
                  animate={{ 
                    scale: [1, 1.1, 1],
                    rotate: [0, 5, -5, 0]
                  }}
                  transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                />
                
                <div className="relative glass rounded-3xl p-8 h-full flex flex-col">
                  <div className="flex items-center space-x-3 mb-6">
                    <div className="w-3 h-3 rounded-full bg-red-500" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500" />
                    <div className="w-3 h-3 rounded-full bg-green-500" />
                  </div>
                  
                  <div className="flex-1 space-y-4 font-mono text-sm">
                    <div className="flex items-center space-x-2 text-gray-400">
                      <span className="text-accent-purple">$</span>
                      <motion.span
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1, duration: 0.5 }}
                      >
                        npm create premium-website
                      </motion.span>
                    </div>
                    
                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 1.5 }}
                      className="text-green-400"
                    >
                      ✓ Creating project structure...
                    </motion.div>
                    
                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 1.8 }}
                      className="text-green-400"
                    >
                      ✓ Installing dependencies...
                    </motion.div>
                    
                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 2.1 }}
                      className="text-green-400"
                    >
                      ✓ Setting up animations...
                    </motion.div>
                    
                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 2.4 }}
                      className="text-accent-cyan"
                    >
                      {'>'} Ready to launch your business to new heights! 🚀
                    </motion.div>

                    <div className="pt-4 border-t border-white/10">
                      <div className="grid grid-cols-3 gap-3">
                        {[
                          { label: 'Projects', value: '150+' },
                          { label: 'Clients', value: '50+' },
                          { label: 'Reviews', value: '5⭐' },
                        ].map((stat, i) => (
                          <motion.div
                            key={stat.label}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 2.5 + i * 0.1 }}
                            className="glass-card p-3 rounded-lg text-center"
                          >
                            <div className="text-lg font-bold gradient-text">{stat.value}</div>
                            <div className="text-xs text-gray-400">{stat.label}</div>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <motion.div
                  className="absolute -top-4 -right-4 glass p-4 rounded-xl"
                  animate={{ y: [0, -10, 0], rotate: [0, 5, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                >
                  <div className="text-2xl font-bold gradient-text">React</div>
                  <div className="text-xs text-gray-400">Expert</div>
                </motion.div>

                <motion.div
                  className="absolute -bottom-4 -left-4 glass p-4 rounded-xl"
                  animate={{ y: [0, 10, 0], rotate: [0, -5, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                >
                  <div className="text-2xl font-bold text-accent-cyan">100%</div>
                  <div className="text-xs text-gray-400">Satisfaction</div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
