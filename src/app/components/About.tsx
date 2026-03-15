import { motion, useScroll, useTransform } from "motion/react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBullseye, faUsers, faBolt, faTrophy } from "@fortawesome/free-solid-svg-icons";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { useRef } from "react";

const values = [
  {
    icon: faBullseye,
    title: "Mission",
    description: "Démocratiser l'accès aux technologies de pointe en RDC et en Afrique.",
    color: "from-red-500 to-orange-500",
  },
  {
    icon: faUsers,
    title: "Équipe",
    description: "Développeurs passionnés et experts en solutions technologiques.",
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: faBolt,
    title: "Innovation",
    description: "Toujours à la pointe des dernières technologies et méthodologies.",
    color: "from-yellow-500 to-orange-500",
  },
  {
    icon: faTrophy,
    title: "Excellence",
    description: "Qualité irréprochable dans chaque ligne de code.",
    color: "from-purple-500 to-pink-500",
  },
];

export function About() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const x = useTransform(scrollYProgress, [0, 1], [-100, 100]);
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 360]);

  return (
    <section
      ref={ref}
      className="py-12 sm:py-20 lg:py-32 bg-gradient-to-br from-slate-950 via-purple-950/30 to-slate-950 relative overflow-hidden"
      style={{ perspective: "2000px" }}
    >
      {/* Animated background elements */}
      <motion.div className="absolute inset-0 opacity-30" style={{ x }}>
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-600 rounded-full blur-[150px]" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-pink-600 rounded-full blur-[150px]" />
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
              background: "linear-gradient(135deg, #a78bfa, #ec4899, #f97316)",
              backgroundClip: "text",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              textShadow: "0 0 80px rgba(236, 72, 153, 0.5)",
            }}
            whileHover={{ scale: 1.05 }}
          >
            À PROPOS DE CHALLENGE
          </motion.h2>
          <motion.p
            className="text-lg sm:text-xl md:text-2xl text-slate-300 max-w-4xl mx-auto px-4"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            Basée à Kinshasa, Challenge est une startup tech innovante dédiée à transformer
            le paysage numérique de la République Démocratique du Congo
          </motion.p>
        </motion.div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 items-center mb-12 sm:mb-20">
          {/* Image with 3D effect */}
          <motion.div
            initial={{ opacity: 0, x: -100, rotateY: -30 }}
            whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, type: "spring" }}
            className="relative"
            style={{ transformStyle: "preserve-3d" }}
          >
            {/* Animated glow */}
            <motion.div
              className="absolute -inset-6 bg-gradient-to-r from-purple-600 to-pink-600 rounded-3xl blur-3xl opacity-30"
              animate={{
                scale: [1, 1.1, 1],
                opacity: [0.3, 0.5, 0.3],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />

            <motion.div
              className="relative rounded-3xl overflow-hidden border-4 border-purple-500/30"
              whileHover={{
                scale: 1.05,
                rotateY: 10,
                z: 50,
              }}
              transition={{ type: "spring", stiffness: 300 }}
              style={{ transformStyle: "preserve-3d" }}
            >
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1755705152396-4b719047af56?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwdGVjaCUyMHN0YXJ0dXAlMjBvZmZpY2UlMjB0ZWFtfGVufDF8fHx8MTc3MzI3MzAxMXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Challenge Team"
                className="w-full h-auto rounded-3xl shadow-2xl"
              />
              
              {/* Overlay decoration */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-br from-purple-600/20 to-pink-600/20"
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
              />
            </motion.div>

            {/* Floating badge */}
            <motion.div
              className="absolute -bottom-6 -right-6 bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl p-4 sm:p-6 shadow-2xl"
              animate={{
                y: [0, -10, 0],
                rotate: [0, 5, 0],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              whileHover={{ scale: 1.1, rotate: 10 }}
            >
              <div className="text-center">
                <div className="text-3xl sm:text-4xl font-black text-white">5+</div>
                <div className="text-xs sm:text-sm text-purple-100 font-semibold">Ans</div>
              </div>
            </motion.div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, type: "spring" }}
            className="space-y-6 sm:space-y-8"
          >
            <h3 className="text-3xl sm:text-4xl md:text-5xl font-black text-white">
              Votre Partenaire Tech de Confiance
            </h3>
            <p className="text-base sm:text-lg md:text-xl text-slate-300 leading-relaxed">
              Chez <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400 font-bold">Challenge</span>, nous croyons que la technologie est le moteur du développement
              économique. Notre équipe de développeurs chevronnés combine expertise technique
              et compréhension locale pour créer des solutions qui répondent aux besoins
              spécifiques du marché congolais et africain.
            </p>
            <p className="text-base sm:text-lg md:text-xl text-slate-300 leading-relaxed">
              De la conception à la mise en production, nous accompagnons nos clients dans
              chaque étape de leur transformation digitale avec professionnalisme et
              créativité.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4 sm:gap-6">
              {[
                { value: "5+", label: "Années d'Expérience", color: "from-purple-600 to-pink-600" },
                { value: "100%", label: "Satisfaction Client", color: "from-blue-600 to-cyan-600" },
              ].map((stat, i) => (
                <motion.div
                  key={i}
                  className="relative group"
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 + i * 0.2, duration: 0.6 }}
                  whileHover={{
                    scale: 1.1,
                    rotateY: 10,
                    z: 50,
                  }}
                  style={{ transformStyle: "preserve-3d" }}
                >
                  <div className={`absolute inset-0 bg-gradient-to-br ${stat.color} rounded-2xl blur-xl opacity-0 group-hover:opacity-60 transition-opacity`} />
                  <div className={`relative bg-gradient-to-br ${stat.color} bg-opacity-20 border-2 border-purple-500/30 rounded-2xl p-4 sm:p-6 backdrop-blur-sm group-hover:border-purple-400 transition-all`}>
                    <div className="text-3xl sm:text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-br from-white to-purple-300">
                      {stat.value}
                    </div>
                    <div className="text-xs sm:text-sm md:text-base text-slate-300 font-semibold mt-1 sm:mt-2">
                      {stat.label}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Values Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
          {values.map((value, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 80, rotateX: -20 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{
                delay: index * 0.15,
                duration: 0.8,
                type: "spring",
              }}
              className="relative group"
              style={{ transformStyle: "preserve-3d" }}
            >
              <motion.div
                whileHover={{
                  y: -15,
                  rotateY: 10,
                  rotateX: 10,
                  z: 50,
                }}
                transition={{ type: "spring", stiffness: 300 }}
                className="h-full"
              >
                {/* Glow */}
                <div className={`absolute -inset-2 bg-gradient-to-br ${value.color} rounded-3xl blur-2xl opacity-0 group-hover:opacity-70 transition-opacity duration-500`} />

                {/* Card */}
                <div className="relative bg-slate-900/90 backdrop-blur-xl border-2 border-slate-700 rounded-3xl p-6 sm:p-8 h-full group-hover:border-purple-500/50 transition-all duration-500 overflow-hidden">
                  {/* Icon with rotation */}
                  <motion.div
                    className={`w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 bg-gradient-to-br ${value.color} rounded-2xl flex items-center justify-center mb-4 sm:mb-6 relative z-10`}
                    whileHover={{ rotate: 360, scale: 1.1 }}
                    transition={{ duration: 0.8 }}
                    style={{ transformStyle: "preserve-3d" }}
                  >
                    <FontAwesomeIcon
                      icon={value.icon}
                      className="w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 text-white"
                    />
                  </motion.div>

                  <h4 className="text-xl sm:text-2xl md:text-3xl font-bold text-white mb-3 sm:mb-4 relative z-10">
                    {value.title}
                  </h4>
                  <p className="text-sm sm:text-base text-slate-400 relative z-10 leading-relaxed">
                    {value.description}
                  </p>

                  {/* Decorative corner */}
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
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
