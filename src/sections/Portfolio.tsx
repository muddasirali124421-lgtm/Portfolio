import { motion } from 'framer-motion'
import { ExternalLink, Github, Sparkles } from 'lucide-react'
import SectionWrapper from '../components/SectionWrapper'

const projects = [
  {
    title: 'E-Commerce Platform',
    description: 'A full-featured online store with cart, checkout, and payment integration. Built with React and Node.js.',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=80',
    tags: ['React', 'Node.js', 'Stripe', 'MongoDB'],
    liveUrl: '#',
    githubUrl: '#',
    featured: true,
  },
  {
    title: 'SaaS Dashboard',
    description: 'Analytics dashboard with real-time data visualization, user management, and reporting features.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80',
    tags: ['TypeScript', 'Tailwind', 'Chart.js', 'Firebase'],
    liveUrl: '#',
    githubUrl: '#',
    featured: false,
  },
  {
    title: 'Portfolio Website',
    description: 'Creative portfolio for a digital agency with smooth animations and interactive elements.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80',
    tags: ['React', 'Framer Motion', 'GSAP', 'Figma'],
    liveUrl: '#',
    githubUrl: '#',
    featured: false,
  },
  {
    title: 'Restaurant Booking App',
    description: 'Reservation system with table management, menu display, and online ordering capabilities.',
    image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80',
    tags: ['Next.js', 'Prisma', 'PostgreSQL', 'Vercel'],
    liveUrl: '#',
    githubUrl: '#',
    featured: false,
  },
  {
    title: 'Real Estate Platform',
    description: 'Property listing platform with search filters, virtual tours, and agent contact features.',
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&q=80',
    tags: ['React', 'Redux', 'Mapbox', 'AWS'],
    liveUrl: '#',
    githubUrl: '#',
    featured: true,
  },
  {
    title: 'Fitness Tracker',
    description: 'Health and fitness app with workout tracking, progress charts, and social features.',
    image: 'https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?w=800&q=80',
    tags: ['React Native', 'GraphQL', 'Node.js', 'MongoDB'],
    liveUrl: '#',
    githubUrl: '#',
    featured: false,
  },
]

const Portfolio = () => {
  return (
    <SectionWrapper id="portfolio" className="relative">
      <div className="absolute bottom-20 right-0 w-96 h-96 bg-accent-pink/10 rounded-full blur-[120px]" />
      
      <div className="text-center mb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-flex items-center space-x-2 mb-4"
        >
          <Sparkles className="w-4 h-4 text-accent-purple" />
          <span className="text-accent-purple font-semibold tracking-wider text-sm uppercase">
            Featured Work
          </span>
        </motion.div>
        
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="heading-lg mt-2 mb-6"
        >
          Recent{' '}
          <span className="gradient-text">Projects</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-body max-w-2xl mx-auto"
        >
          A selection of projects that showcase my expertise in building modern, 
          high-performance web applications for clients worldwide.
        </motion.p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
        {projects.map((project, index) => (
          <motion.div
            key={project.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="group relative"
          >
            <div className="glass overflow-hidden rounded-2xl h-full flex flex-col">
              <div className="relative overflow-hidden aspect-video">
                <motion.img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                
                <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-dark-900/50 to-transparent opacity-60" />
                
                {project.featured && (
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 text-xs font-semibold bg-gradient-to-r from-accent-purple to-accent-pink text-white rounded-full">
                      Featured
                    </span>
                  </div>
                )}

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileHover={{ opacity: 1, y: 0 }}
                  className="absolute bottom-4 right-4 flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <motion.a
                    href={project.githubUrl}
                    className="p-2 glass rounded-lg hover:bg-white/20 transition-colors"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Github className="w-5 h-5 text-white" />
                  </motion.a>
                  <motion.a
                    href={project.liveUrl}
                    className="p-2 glass rounded-lg hover:bg-white/20 transition-colors"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <ExternalLink className="w-5 h-5 text-white" />
                  </motion.a>
                </motion.div>
              </div>

              <div className="p-6 flex-1 flex flex-col">
                <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-accent-purple transition-colors">
                  {project.title}
                </h3>
                
                <p className="text-gray-400 text-sm leading-relaxed mb-4 flex-1">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-1 text-xs font-medium text-gray-300 bg-white/5 rounded-md"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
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
        <motion.a
          href="https://github.com"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center space-x-2 text-gray-400 hover:text-white transition-colors"
          whileHover={{ scale: 1.05 }}
        >
          <Github className="w-5 h-5" />
          <span>View more on GitHub</span>
        </motion.a>
      </motion.div>
    </SectionWrapper>
  )
}

export default Portfolio
