import { motion } from 'framer-motion'
import { Clock, Code, Search, Heart, Check } from 'lucide-react'
import SectionWrapper from '../components/SectionWrapper'

const reasons = [
  {
    icon: Clock,
    title: 'Fast Delivery',
    description: 'Quick turnaround times without compromising quality. Most projects delivered within days, not weeks.',
    gradient: 'from-accent-purple to-accent-pink',
  },
  {
    icon: Code,
    title: 'Clean Code',
    description: 'Well-structured, maintainable code following industry best practices. Easy to extend and scale.',
    gradient: 'from-accent-pink to-accent-cyan',
  },
  {
    icon: Search,
    title: 'SEO Friendly',
    description: 'Built with search engines in mind. Semantic HTML, optimized meta tags, and lightning-fast load times.',
    gradient: 'from-accent-cyan to-accent-purple',
  },
  {
    icon: Heart,
    title: 'Client Satisfaction',
    description: '100% satisfaction guarantee with unlimited revisions. Your happiness is my top priority.',
    gradient: 'from-accent-purple to-accent-cyan',
  },
]

const WhyChooseMe = () => {
  return (
    <SectionWrapper className="relative">
      <div className="absolute inset-0 bg-gradient-to-b from-dark-800/50 to-dark-900/50 pointer-events-none" />
      
      <div className="text-center mb-16 relative z-10">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-accent-purple font-semibold tracking-wider text-sm uppercase"
        >
          Why Me
        </motion.span>
        
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="heading-lg mt-4 mb-6"
        >
          Why Clients{' '}
          <span className="gradient-text">Choose Me</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-body max-w-2xl mx-auto"
        >
          I don't just build websites—I create digital experiences that help businesses 
          thrive in the competitive online landscape.
        </motion.p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 lg:gap-8 relative z-10">
        {reasons.map((reason, index) => (
          <motion.div
            key={reason.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="group"
          >
            <div className="glass p-8 rounded-2xl h-full transition-all duration-300 group-hover:bg-white/10 relative overflow-hidden">
              <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${reason.gradient} opacity-10 rounded-full blur-2xl group-hover:opacity-20 transition-opacity`} />
              
              <div className="relative z-10">
                <motion.div
                  className={`inline-flex p-4 rounded-2xl bg-gradient-to-br ${reason.gradient} mb-6`}
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                >
                  <reason.icon className="w-7 h-7 text-white" />
                </motion.div>

                <h3 className="text-xl font-semibold text-white mb-3">{reason.title}</h3>
                <p className="text-gray-400 leading-relaxed">{reason.description}</p>

                <motion.div
                  className="flex items-center mt-4 text-sm text-accent-cyan opacity-0 group-hover:opacity-100 transition-opacity"
                  initial={{ x: -10 }}
                  whileHover={{ x: 0 }}
                >
                  <Check className="w-4 h-4 mr-2" />
                  <span>Guaranteed Quality</span>
                </motion.div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.5 }}
        className="mt-16 glass rounded-2xl p-8 lg:p-12 text-center relative z-10"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-accent-purple/5 via-accent-pink/5 to-accent-cyan/5 rounded-2xl" />
        
        <div className="relative z-10">
          <h3 className="text-2xl lg:text-3xl font-bold mb-4">
            Ready to start your project?
          </h3>
          <p className="text-gray-400 mb-8 max-w-xl mx-auto">
            Let's discuss how I can help bring your vision to life. Free consultation 
            and quote for your next project.
          </p>
          
          <motion.button
            className="btn-primary inline-flex items-center space-x-2"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => {
              const element = document.querySelector('#contact')
              element?.scrollIntoView({ behavior: 'smooth' })
            }}
          >
            <span>Start Your Project</span>
          </motion.button>
        </div>
      </motion.div>
    </SectionWrapper>
  )
}

export default WhyChooseMe
