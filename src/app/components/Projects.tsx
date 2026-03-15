import { motion } from "motion/react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faExternalLinkAlt } from "@fortawesome/free-solid-svg-icons";
import { faGithub } from "@fortawesome/free-brands-svg-icons";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Button } from "./ui/button";

const projects = [
  {
    title: "Plateforme E-Commerce",
    description: "Solution complète de commerce électronique pour entreprises locales avec paiement mobile intégré",
    image: "https://images.unsplash.com/photo-1566915896913-549d796d2166?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2RpbmclMjBwcm9ncmFtbWluZyUyMGRldmVsb3BlciUyMHdvcmtzcGFjZXxlbnwxfHx8fDE3NzMyNjQ5Mjh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    tags: ["React", "Node.js", "MongoDB"],
    color: "from-purple-600 to-pink-600",
    shadowColor: "rgba(168, 85, 247, 0.5)",
  },
  {
    title: "Application de Gestion",
    description: "Système de gestion intégré pour PME avec tableaux de bord analytiques en temps réel",
    image: "https://images.unsplash.com/photo-1771189956777-575006b6b145?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWdpdGFsJTIwdGVjaG5vbG9neSUyMGlubm92YXRpb24lMjBhYnN0cmFjdHxlbnwxfHx8fDE3NzMyNzMwMTF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    tags: ["Python", "Django", "PostgreSQL"],
    color: "from-blue-600 to-cyan-600",
    shadowColor: "rgba(59, 130, 246, 0.5)",
  },
  {
    title: "App Mobile Banking",
    description: "Application mobile sécurisée pour transactions financières et gestion de portefeuille",
    image: "https://images.unsplash.com/photo-1744868562210-fffb7fa882d9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbG91ZCUyMGNvbXB1dGluZyUyMG5ldHdvcmslMjB0ZWNobm9sb2d5fGVufDF8fHx8MTc3MzI0Mzk1NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    tags: ["React Native", "Firebase", "AWS"],
    color: "from-green-600 to-emerald-600",
    shadowColor: "rgba(34, 197, 94, 0.5)",
  },
];

export function Projects() {
  return (
    <section className="py-12 sm:py-20 lg:py-32 bg-slate-950 relative overflow-hidden">
      {/* Animated background pattern */}
      <div className="absolute inset-0 opacity-10">
        <motion.div
          className="absolute inset-0"
          animate={{
            backgroundPosition: ["0% 0%", "100% 100%"],
          }}
          transition={{
            duration: 30,
            repeat: Infinity,
            repeatType: "reverse",
          }}
          style={{
            backgroundImage: `radial-gradient(circle, rgba(168, 85, 247, 0.3) 2px, transparent 2px)`,
            backgroundSize: "50px 50px",
          }}
        />
      </div>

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
              background: "linear-gradient(135deg, #06b6d4, #3b82f6, #a78bfa)",
              backgroundClip: "text",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              textShadow: "0 0 80px rgba(6, 182, 212, 0.5)",
            }}
            whileHover={{ scale: 1.05 }}
          >
            PROJETS RÉALISÉS
          </motion.h2>
          <motion.p
            className="text-lg sm:text-xl md:text-2xl text-slate-300 max-w-3xl mx-auto px-4"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            Découvrez quelques-unes de nos réalisations récentes
          </motion.p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-10">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 100, rotateX: -30 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{
                delay: index * 0.2,
                duration: 0.8,
                type: "spring",
                stiffness: 100,
              }}
              className="group relative"
              style={{ transformStyle: "preserve-3d" }}
            >
              <motion.div
                className="h-full"
                whileHover={{
                  y: -20,
                  rotateY: 5,
                  z: 50,
                }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              >
                {/* Glow effect */}
                <motion.div
                  className={`absolute -inset-4 bg-gradient-to-br ${project.color} rounded-3xl blur-3xl opacity-0 group-hover:opacity-60 transition-opacity duration-500`}
                />

                {/* Card */}
                <div className="relative bg-slate-900 rounded-3xl overflow-hidden border-2 border-slate-700 h-full flex flex-col group-hover:border-purple-500/50 transition-all duration-500">
                  {/* Image Container */}
                  <div className="relative overflow-hidden h-56 sm:h-64">
                    <motion.div
                      whileHover={{ scale: 1.15 }}
                      transition={{ duration: 0.6 }}
                      className="h-full"
                    >
                      <ImageWithFallback
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover"
                      />
                    </motion.div>

                    {/* Gradient Overlay */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-0 group-hover:opacity-90 transition-all duration-500 flex items-center justify-center gap-4`}>
                      <motion.div
                        initial={{ scale: 0, rotate: -180 }}
                        whileHover={{ scale: 1, rotate: 0 }}
                        transition={{ duration: 0.5 }}
                      >
                        <Button
                          size="sm"
                          className="bg-white/20 backdrop-blur-xl border-2 border-white text-white hover:bg-white hover:text-slate-900 rounded-full"
                        >
                          <FontAwesomeIcon icon={faExternalLinkAlt} className="w-4 h-4 mr-2" />
                          Voir
                        </Button>
                      </motion.div>
                      <motion.div
                        initial={{ scale: 0, rotate: 180 }}
                        whileHover={{ scale: 1, rotate: 0 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                      >
                        <Button
                          size="sm"
                          className="bg-white/20 backdrop-blur-xl border-2 border-white text-white hover:bg-white hover:text-slate-900 rounded-full"
                        >
                          <FontAwesomeIcon icon={faGithub} className="w-4 h-4 mr-2" />
                          Code
                        </Button>
                      </motion.div>
                    </div>

                    {/* Corner badge */}
                    <motion.div
                      className="absolute top-4 right-4 bg-black/50 backdrop-blur-xl rounded-full px-3 py-1 text-xs font-bold text-white"
                      initial={{ scale: 0, rotate: -180 }}
                      whileInView={{ scale: 1, rotate: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.5 + index * 0.2 }}
                    >
                      NOUVEAU
                    </motion.div>
                  </div>

                  {/* Content */}
                  <div className="p-6 sm:p-8 flex-1 flex flex-col relative">
                    {/* Decorative element */}
                    <motion.div
                      className="absolute top-0 right-0 w-20 h-20 border-t-2 border-r-2 border-purple-500/20 rounded-tr-3xl"
                      animate={{
                        scale: [1, 1.1, 1],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                      }}
                    />

                    <h3 className="text-2xl sm:text-3xl font-bold text-white mb-3 sm:mb-4 relative z-10">
                      {project.title}
                    </h3>
                    <p className="text-sm sm:text-base text-slate-400 mb-6 flex-1 relative z-10 leading-relaxed">
                      {project.description}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 relative z-10">
                      {project.tags.map((tag, i) => (
                        <motion.span
                          key={i}
                          className="px-3 py-1.5 bg-slate-800 border border-slate-600 text-slate-300 text-xs font-semibold rounded-full"
                          whileHover={{
                            scale: 1.15,
                            backgroundColor: "rgba(168, 85, 247, 0.3)",
                            borderColor: "rgba(168, 85, 247, 0.5)",
                            color: "#fff",
                          }}
                          transition={{ type: "spring", stiffness: 400 }}
                        >
                          {tag}
                        </motion.span>
                      ))}
                    </div>

                    {/* Animated line */}
                    <motion.div
                      className={`absolute bottom-0 left-0 h-1 bg-gradient-to-r ${project.color}`}
                      initial={{ width: 0 }}
                      whileInView={{ width: "100%" }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.5 + index * 0.2, duration: 1 }}
                    />
                  </div>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          className="text-center mt-12 sm:mt-16"
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8, duration: 0.6 }}
        >
          <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
            <Button
              size="lg"
              className="bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 hover:from-purple-700 hover:via-pink-700 hover:to-blue-700 text-white px-8 sm:px-12 py-6 sm:py-8 text-base sm:text-lg md:text-xl rounded-full shadow-2xl font-bold"
            >
              Voir tous les projets
              <FontAwesomeIcon icon={faExternalLinkAlt} className="ml-3" />
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}