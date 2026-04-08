import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Code2, Palette, Lightbulb, Rocket, CheckCircle } from 'lucide-react'
import SectionWrapper from '../components/SectionWrapper'

const skills = [
  { name: 'React & TypeScript', level: 95, icon: Code2 },
  { name: 'Tailwind CSS', level: 98, icon: Palette },
  { name: 'JavaScript', level: 92, icon: Lightbulb },
  { name: 'UI/UX Design', level: 88, icon: Rocket },
]

const highlights = [
  '5+ years of professional experience',
  '100+ successful projects delivered',
  'Top-rated seller on Fiverr',
  'Clients from USA, UK, Canada & more',
]

const About = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <SectionWrapper id="about" className="relative">
      <div className="absolute top-20 right-0 w-72 h-72 bg-accent-purple/10 rounded-full blur-[100px]" />
      
      <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block mb-4"
          >
            <span className="text-accent-purple font-semibold tracking-wider text-sm uppercase">
              About Me
            </span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="heading-lg mb-6"
          >
            Crafting Digital{' '}
            <span className="gradient-text">Experiences</span> That Matter
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-body mb-6"
          >
            I'm Alex Morgan, a passionate frontend developer with a keen eye for design and a 
            commitment to creating exceptional web experiences. With expertise in React, TypeScript, 
            and modern UI frameworks, I transform complex ideas into elegant, user-friendly solutions.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="text-body mb-8"
          >
            My approach combines technical excellence with creative problem-solving. Whether it's 
            a sleek landing page or a complex web application, I deliver results that exceed 
            expectations and drive business growth.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="grid sm:grid-cols-2 gap-4"
          >
            {highlights.map((item, index) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 + index * 0.1 }}
                className="flex items-center space-x-3"
              >
                <CheckCircle className="w-5 h-5 text-accent-cyan flex-shrink-0" />
                <span className="text-gray-300 text-sm">{item}</span>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        <div ref={ref} className="space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="glass p-6 rounded-2xl"
          >
            <h3 className="text-xl font-semibold mb-6 gradient-text">Technical Skills</h3>
            
            <div className="space-y-5">
              {skills.map((skill, index) => (
                <div key={skill.name}>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent-purple/20 to-accent-pink/20 flex items-center justify-center">
                        <skill.icon className="w-4 h-4 text-accent-purple" />
                      </div>
                      <span className="font-medium text-gray-200">{skill.name}</span>
                    </div>
                    <span className="text-sm text-accent-cyan font-semibold">{skill.level}%</span>
                  </div>
                  
                  <div className="h-2 bg-dark-600 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-gradient-to-r from-accent-purple via-accent-pink to-accent-cyan rounded-full"
                      initial={{ width: 0 }}
                      animate={isInView ? { width: `${skill.level}%` } : { width: 0 }}
                      transition={{ duration: 1, delay: index * 0.2, ease: "easeOut" }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <div className="grid grid-cols-2 gap-4">
            {[
              { value: '150+', label: 'Projects Completed' },
              { value: '50+', label: 'Happy Clients' },
              { value: '5+', label: 'Years Experience' },
              { value: '100%', label: 'Client Satisfaction' },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass-card p-4 rounded-xl text-center"
              >
                <div className="text-2xl font-bold gradient-text">{stat.value}</div>
                <div className="text-xs text-gray-400 mt-1">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </SectionWrapper>
  )
}

export default About
