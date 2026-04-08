import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react'
import SectionWrapper from '../components/SectionWrapper'

const testimonials = [
  {
    id: 1,
    name: 'Sarah Johnson',
    role: 'CEO, TechStart Inc.',
    location: 'San Francisco, USA',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80',
    content: 'Alex delivered an exceptional website that exceeded our expectations. The attention to detail, smooth animations, and modern design helped us increase conversions by 40%. Highly recommended for any serious business.',
    rating: 5,
  },
  {
    id: 2,
    name: 'Michael Chen',
    role: 'Marketing Director',
    location: 'Toronto, Canada',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80',
    content: 'Working with Alex was a game-changer for our online presence. The website is fast, beautiful, and ranks high on Google. Communication was excellent throughout the project, and delivery was on time.',
    rating: 5,
  },
  {
    id: 3,
    name: 'Emma Williams',
    role: 'Founder, Style Boutique',
    location: 'London, UK',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80',
    content: 'Alex transformed our outdated website into a modern e-commerce platform. Sales increased by 60% within the first month. The UI/UX design is stunning, and the code quality is outstanding.',
    rating: 5,
  },
]

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0)

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }

  const prev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  return (
    <SectionWrapper className="relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full">
        <div className="absolute top-1/4 left-10 w-72 h-72 bg-accent-purple/10 rounded-full blur-[100px]" />
        <div className="absolute bottom-1/4 right-10 w-72 h-72 bg-accent-cyan/10 rounded-full blur-[100px]" />
      </div>

      <div className="text-center mb-16 relative z-10">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-accent-purple font-semibold tracking-wider text-sm uppercase"
        >
          Testimonials
        </motion.span>
        
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="heading-lg mt-4 mb-6"
        >
          What Clients{' '}
          <span className="gradient-text">Say About Me</span>
        </motion.h2>
      </div>

      <div className="relative max-w-4xl mx-auto">
        <div className="glass rounded-3xl p-8 lg:p-12 relative overflow-hidden">
          <Quote className="absolute top-8 right-8 w-16 h-16 text-accent-purple/20" />
          
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.3 }}
              className="relative z-10"
            >
              <div className="flex flex-col lg:flex-row items-center lg:items-start gap-8">
                <div className="flex-shrink-0">
                  <div className="relative">
                    <img
                      src={testimonials[currentIndex].image}
                      alt={testimonials[currentIndex].name}
                      className="w-20 h-20 lg:w-24 lg:h-24 rounded-full object-cover ring-4 ring-accent-purple/30"
                    />
                    <div className="absolute -bottom-1 -right-1 bg-accent-purple rounded-full p-1.5">
                      <Star className="w-4 h-4 text-white fill-white" />
                    </div>
                  </div>
                </div>

                <div className="flex-1 text-center lg:text-left">
                  <div className="flex justify-center lg:justify-start gap-1 mb-4">
                    {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                    ))}
                  </div>

                  <p className="text-lg lg:text-xl text-gray-200 leading-relaxed mb-6">
                    "{testimonials[currentIndex].content}"
                  </p>

                  <div>
                    <h4 className="text-lg font-semibold text-white">
                      {testimonials[currentIndex].name}
                    </h4>
                    <p className="text-sm text-gray-400">
                      {testimonials[currentIndex].role}
                    </p>
                    <p className="text-xs text-accent-cyan mt-1">
                      {testimonials[currentIndex].location}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="flex items-center justify-between mt-8 pt-6 border-t border-white/10">
            <div className="flex space-x-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    index === currentIndex
                      ? 'w-8 bg-gradient-to-r from-accent-purple to-accent-pink'
                      : 'bg-white/20 hover:bg-white/40'
                  }`}
                />
              ))}
            </div>

            <div className="flex space-x-3">
              <motion.button
                onClick={prev}
                className="p-3 rounded-full glass hover:bg-white/10 transition-colors"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <ChevronLeft className="w-5 h-5" />
              </motion.button>
              <motion.button
                onClick={next}
                className="p-3 rounded-full glass hover:bg-white/10 transition-colors"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <ChevronRight className="w-5 h-5" />
              </motion.button>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 relative z-10">
        {[
          { value: '150+', label: 'Projects Completed' },
          { value: '50+', label: 'Happy Clients' },
          { value: '5.0', label: 'Average Rating' },
          { value: '100%', label: 'Satisfaction Rate' },
        ].map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="text-center glass-card p-6 rounded-xl"
          >
            <div className="text-3xl lg:text-4xl font-bold gradient-text mb-2">{stat.value}</div>
            <div className="text-sm text-gray-400">{stat.label}</div>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  )
}

export default Testimonials
