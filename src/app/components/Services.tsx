import { motion, useScroll, useTransform } from "motion/react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCode,
  faMobileAlt,
  faCloud,
  faDatabase,
  faBrain,
  faGlobe,
  faPalette,
  faShieldAlt,
} from "@fortawesome/free-solid-svg-icons";
import { useState, useRef } from "react";

const services = [
  {
    icon: faCode,
    title: "Développement Web",
    description: "Applications web modernes et performantes avec les dernières technologies.",
    color: "from-purple-500 to-pink-500",
    shadowColor: "rgba(168, 85, 247, 0.5)",
  },
  {
    icon: faMobileAlt,
    title: "Applications Mobile",
    description: "Solutions mobiles natives et cross-platform pour iOS et Android.",
    color: "from-blue-500 to-cyan-500",
    shadowColor: "rgba(59, 130, 246, 0.5)",
  },
  {
    icon: faCloud,
    title: "Solutions Cloud",
    description: "Architecture cloud scalable et infrastructure DevOps professionnelle.",
    color: "from-green-500 to-emerald-500",
    shadowColor: "rgba(34, 197, 94, 0.5)",
  },
  {
    icon: faDatabase,
    title: "Big Data & Analytics",
    description: "Analyse de données et intelligence d'affaires pour décisions éclairées.",
    color: "from-orange-500 to-red-500",
    shadowColor: "rgba(249, 115, 22, 0.5)",
  },
  {
    icon: faBrain,
    title: "Intelligence Artificielle",
    description: "Solutions d'IA et machine learning pour automatiser vos processus.",
    color: "from-violet-500 to-purple-500",
    shadowColor: "rgba(139, 92, 246, 0.5)",
  },
  {
    icon: faGlobe,
    title: "Transformation Digitale",
    description: "Accompagnement complet dans votre transformation numérique.",
    color: "from-indigo-500 to-blue-500",
    shadowColor: "rgba(99, 102, 241, 0.5)",
  },
  {
    icon: faPalette,
    title: "UI/UX Design",
    description: "Interfaces utilisateur intuitives et expériences mémorables.",
    color: "from-pink-500 to-rose-500",
    shadowColor: "rgba(236, 72, 153, 0.5)",
  },
  {
    icon: faShieldAlt,
    title: "Cybersécurité",
    description: "Protection de vos données et systèmes contre les menaces.",
    color: "from-teal-500 to-cyan-500",
    shadowColor: "rgba(20, 184, 166, 0.5)",
  },
];

export function Services() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);

  return (
    <section
      ref={ref}
      className="py-12 sm:py-20 lg:py-32 bg-gradient-to-b from-slate-950 via-purple-950/30 to-slate-950 relative overflow-hidden"
      style={{ perspective: "2000px" }}
    >
      {/* Animated background */}
      <motion.div
        className="absolute inset-0 opacity-20"
        style={{ y }}
      >
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-600 rounded-full blur-[150px]" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-600 rounded-full blur-[150px]" />
      </motion.div>

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        {/* Header */}
        <motion.div
          className="text-center mb-12 sm:mb-20"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <motion.h2
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black mb-4 sm:mb-6"
            style={{
              background: "linear-gradient(135deg, #a78bfa, #ec4899, #06b6d4)",
              backgroundClip: "text",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              textShadow: "0 0 80px rgba(168, 85, 247, 0.5)",
            }}
            whileHover={{ scale: 1.05 }}
          >
            NOS SERVICES
          </motion.h2>
          <motion.p
            className="text-lg sm:text-xl md:text-2xl text-slate-300 max-w-3xl mx-auto px-4"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            Des solutions technologiques complètes adaptées à vos besoins
          </motion.p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              className="relative group"
              initial={{ opacity: 0, y: 80, rotateX: -20 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{
                delay: index * 0.1,
                duration: 0.8,
                type: "spring",
                stiffness: 100,
              }}
              onHoverStart={() => setHoveredIndex(index)}
              onHoverEnd={() => setHoveredIndex(null)}
              style={{ transformStyle: "preserve-3d" }}
            >
              <motion.div
                className="h-full"
                whileHover={{
                  scale: 1.08,
                  rotateY: 8,
                  rotateX: 8,
                  z: 100,
                }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              >
                {/* Glow effect */}
                <motion.div
                  className={`absolute -inset-2 bg-gradient-to-br ${service.color} rounded-3xl blur-2xl opacity-0 group-hover:opacity-70 transition-opacity duration-500`}
                  animate={{
                    scale: hoveredIndex === index ? [1, 1.1, 1] : 1,
                  }}
                  transition={{
                    duration: 2,
                    repeat: hoveredIndex === index ? Infinity : 0,
                  }}
                />

                {/* Card */}
                <div className="relative bg-slate-900/90 backdrop-blur-xl border-2 border-slate-700/50 rounded-3xl p-6 sm:p-8 h-full cursor-pointer overflow-hidden hover:border-purple-500/50 transition-all duration-500">
                  {/* Animated gradient overlay */}
                  <motion.div
                    className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}
                  />

                  {/* Particle effect on hover */}
                  {hoveredIndex === index && (
                    <div className="absolute inset-0 overflow-hidden">
                      {[...Array(10)].map((_, i) => (
                        <motion.div
                          key={i}
                          className="absolute w-1 h-1 bg-white rounded-full"
                          initial={{
                            x: Math.random() * 100 + "%",
                            y: "100%",
                          }}
                          animate={{
                            y: "-20%",
                            opacity: [0, 1, 0],
                          }}
                          transition={{
                            duration: 1 + Math.random(),
                            repeat: Infinity,
                            delay: Math.random() * 0.5,
                          }}
                        />
                      ))}
                    </div>
                  )}

                  {/* Icon with 3D animation */}
                  <motion.div
                    className={`inline-flex p-4 sm:p-5 bg-gradient-to-br ${service.color} rounded-2xl mb-4 sm:mb-6 relative`}
                    animate={{
                      rotateY: hoveredIndex === index ? [0, 360] : 0,
                      scale: hoveredIndex === index ? [1, 1.1, 1] : 1,
                    }}
                    transition={{
                      rotateY: { duration: 1 },
                      scale: { duration: 0.5 },
                    }}
                    style={{
                      transformStyle: "preserve-3d",
                      boxShadow:
                        hoveredIndex === index
                          ? `0 20px 60px ${service.shadowColor}`
                          : "none",
                    }}
                  >
                    <FontAwesomeIcon
                      icon={service.icon}
                      className="w-8 h-8 sm:w-10 sm:h-10 text-white"
                    />
                  </motion.div>

                  {/* Content */}
                  <h3 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4 relative z-10">
                    {service.title}
                  </h3>
                  <p className="text-sm sm:text-base text-slate-400 relative z-10 leading-relaxed">
                    {service.description}
                  </p>

                  {/* Animated border bottom */}
                  <motion.div
                    className={`absolute bottom-0 left-0 h-1 bg-gradient-to-r ${service.color} rounded-full`}
                    initial={{ width: 0 }}
                    animate={{
                      width: hoveredIndex === index ? "100%" : 0,
                    }}
                    transition={{ duration: 0.5 }}
                  />

                  {/* Corner decoration */}
                  <motion.div
                    className="absolute top-4 right-4 w-16 h-16 border-t-2 border-r-2 border-purple-500/20 rounded-tr-2xl"
                    animate={{
                      scale: hoveredIndex === index ? 1.2 : 1,
                      opacity: hoveredIndex === index ? 1 : 0.3,
                    }}
                  />
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
