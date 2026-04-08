import { motion } from 'framer-motion'
import { Monitor, Layout, Palette, RefreshCw, ArrowUpRight } from 'lucide-react'
import SectionWrapper from '../components/SectionWrapper'

const services = [
  {
    icon: Monitor,
    title: 'Website Development',
    description: 'Custom, responsive websites built with React and modern technologies. From landing pages to complex web applications that drive results.',
    features: ['React & TypeScript', 'Responsive Design', 'SEO Optimized', 'Fast Loading'],
    color: 'from-accent-purple to-accent-pink',
  },
  {
    icon: Layout,
    title: 'Landing Pages',
    description: 'High-converting landing pages designed to capture leads and drive sales. Optimized for conversions with compelling CTAs and A/B testing.',
    features: ['Conversion Focused', 'A/B Testing Ready', 'Analytics Integration', 'Mobile First'],
    color: 'from-accent-pink to-accent-cyan',
  },
  {
    icon: Palette,
    title: 'UI/UX Design',
    description: 'Beautiful, intuitive interfaces that users love. From wireframes to high-fidelity prototypes, I create designs that convert visitors.',
    features: ['User Research', 'Wireframing', 'Prototyping', 'Design Systems'],
    color: 'from-accent-cyan to-accent-purple',
  },
  {
    icon: RefreshCw,
    title: 'Website Redesign',
    description: 'Transform your outdated website into a modern, high-performing digital asset. Improve user experience, speed, and search rankings.',
    features: ['Modern UI/UX', 'Performance Boost', 'SEO Upgrade', 'Content Migration'],
    color: 'from-accent-purple to-accent-cyan',
  },
]

const Services = () => {
  return (
    <SectionWrapper id="services" className="relative">
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-accent-cyan/10 rounded-full blur-[120px]" />
      
      <div className="text-center mb-16">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-accent-purple font-semibold tracking-wider text-sm uppercase"
        >
          What I Offer
        </motion.span>
        
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="heading-lg mt-4 mb-6"
        >
          Services That{' '}
          <span className="gradient-text">Drive Results</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-body max-w-2xl mx-auto"
        >
          From concept to launch, I provide end-to-end web solutions that help businesses 
          establish a strong online presence and achieve their goals.
        </motion.p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
        {services.map((service, index) => (
          <motion.div
            key={service.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="group relative"
          >
            <div className="glass p-6 lg:p-8 rounded-2xl h-full transition-all duration-300 group-hover:bg-white/10">
              <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${service.color} mb-6`}>
                <service.icon className="w-6 h-6 text-white" />
              </div>

              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-semibold text-white">{service.title}</h3>
                <motion.div
                  className="opacity-0 group-hover:opacity-100 transition-opacity"
                  whileHover={{ scale: 1.1 }}
                >
                  <ArrowUpRight className="w-5 h-5 text-accent-cyan" />
                </motion.div>
              </div>

              <p className="text-gray-400 text-sm leading-relaxed mb-6">
                {service.description}
              </p>

              <div className="grid grid-cols-2 gap-3">
                {service.features.map((feature) => (
                  <div
                    key={feature}
                    className="flex items-center space-x-2 text-sm text-gray-300"
                  >
                    <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${service.color}`} />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>

              <motion.div
                className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
                style={{
                  background: `linear-gradient(135deg, ${service.color.includes('purple') ? 'rgba(139, 92, 246, 0.1)' : 'rgba(236, 72, 153, 0.1)'}, transparent)`,
                }}
              />
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.5 }}
        className="mt-16 text-center"
      >
        <p className="text-gray-400 mb-6">
          Need a custom solution? Let's discuss your project requirements.
        </p>
        <motion.button
          className="btn-primary"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => {
            const element = document.querySelector('#contact')
            element?.scrollIntoView({ behavior: 'smooth' })
          }}
        >
          Get a Free Quote
        </motion.button>
      </motion.div>
    </SectionWrapper>
  )
}

export default Services
