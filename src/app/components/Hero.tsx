import { motion, useScroll, useTransform } from "motion/react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faRocket, faCode, faStar, faChevronRight } from "@fortawesome/free-solid-svg-icons";
import { Button } from "./ui/button";
import { useRef } from "react";

export function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

  return (
    <section
      ref={ref}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950"
      style={{ perspective: "1500px" }}
    >
      {/* Animated 3D background grid */}
      <div className="absolute inset-0 opacity-20">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(to right, rgba(139, 92, 246, 0.1) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(139, 92, 246, 0.1) 1px, transparent 1px)
            `,
            backgroundSize: "50px 50px",
            transform: "rotateX(60deg) scale(2)",
            transformOrigin: "center center",
          }}
        />
      </div>

      {/* Animated particles */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute"
            initial={{
              x: Math.random() * window.innerWidth,
              y: Math.random() * window.innerHeight,
              scale: 0,
            }}
            animate={{
              y: [null, Math.random() * -200 - 100],
              scale: [0, 1, 0],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 3 + Math.random() * 4,
              repeat: Infinity,
              delay: Math.random() * 5,
              ease: "easeInOut",
            }}
          >
            <div className="w-1 h-1 bg-purple-400 rounded-full shadow-[0_0_10px_rgba(168,85,247,0.8)]" />
          </motion.div>
        ))}
      </div>

      {/* Floating 3D shapes */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute"
            style={{
              left: `${20 + (i % 4) * 25}%`,
              top: `${20 + Math.floor(i / 4) * 60}%`,
            }}
            animate={{
              y: [0, -30, 0],
              rotateX: [0, 360],
              rotateY: [0, 360],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 8 + i,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <div
              className="w-16 h-16 md:w-24 md:h-24 bg-gradient-to-br from-purple-600/20 to-pink-600/20 rounded-xl backdrop-blur-sm border border-purple-500/30"
              style={{ transformStyle: "preserve-3d" }}
            />
          </motion.div>
        ))}
      </div>

      {/* Content with parallax */}
      <motion.div
        style={{ y, opacity }}
        className="relative z-10 container mx-auto px-4 sm:px-6 text-center"
      >
        <motion.div
          initial={{ opacity: 0, y: 100, rotateX: -20 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ duration: 1, type: "spring" }}
          style={{ transformStyle: "preserve-3d" }}
        >
          {/* Badge */}
          <motion.div
            className="inline-flex items-center gap-2 px-4 sm:px-6 py-2 sm:py-3 bg-gradient-to-r from-purple-600/30 to-pink-600/30 border border-purple-400/50 rounded-full mb-6 sm:mb-8 backdrop-blur-xl"
            whileHover={{ scale: 1.05, rotateZ: 2 }}
            animate={{
              boxShadow: [
                "0 0 30px rgba(168, 85, 247, 0.3)",
                "0 0 60px rgba(236, 72, 153, 0.5)",
                "0 0 30px rgba(168, 85, 247, 0.3)",
              ],
            }}
            transition={{
              boxShadow: { duration: 3, repeat: Infinity },
            }}
          >
            <FontAwesomeIcon
              icon={faStar}
              className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-400"
              beat
            />
            <span className="text-xs sm:text-sm md:text-base text-purple-200 font-semibold">
              Innovation Tech à Kinshasa
            </span>
          </motion.div>

          {/* Main Title with 3D effect */}
          <motion.h1
            className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-black mb-4 sm:mb-6"
            style={{
              background: "linear-gradient(135deg, #fff, #a78bfa, #ec4899, #fff)",
              backgroundClip: "text",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              textShadow: "0 10px 30px rgba(168, 85, 247, 0.5)",
              transformStyle: "preserve-3d",
            }}
            initial={{ opacity: 0, scale: 0.5, rotateY: -30 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{ delay: 0.2, duration: 1, type: "spring" }}
            whileHover={{ scale: 1.05, rotateY: 5 }}
          >
            CHALLENGE
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            className="text-base sm:text-xl md:text-2xl lg:text-3xl text-purple-100 mb-8 sm:mb-12 max-w-4xl mx-auto px-4 leading-relaxed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 1 }}
          >
            Transformons vos idées en{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500 font-bold">
              solutions technologiques innovantes
            </span>
            <br className="hidden sm:block" />
            L'excellence en programmation et développement logiciel
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-center px-4"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 1 }}
          >
            <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
              <Button
                size="lg"
                className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-6 sm:px-10 py-5 sm:py-7 text-base sm:text-lg rounded-full shadow-2xl shadow-purple-500/50 group w-full sm:w-auto"
                style={{ transformStyle: "preserve-3d" }}
              >
                <FontAwesomeIcon icon={faRocket} className="mr-2" bounce />
                Découvrir nos solutions
                <FontAwesomeIcon
                  icon={faChevronRight}
                  className="ml-2 group-hover:translate-x-2 transition-transform"
                />
              </Button>
            </motion.div>
            <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
              <Button
                size="lg"
                variant="outline"
                className="border-2 border-purple-400 text-purple-100 hover:bg-purple-600/30 px-6 sm:px-10 py-5 sm:py-7 text-base sm:text-lg rounded-full backdrop-blur-xl w-full sm:w-auto"
              >
                <FontAwesomeIcon icon={faCode} className="mr-2" />
                Voir nos projets
              </Button>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Stats Cards with 3D hover effect */}
        <motion.div
          className="mt-16 sm:mt-24 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-8 max-w-5xl mx-auto px-4"
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 1 }}
        >
          {[
            { title: "50+", desc: "Projets Réalisés", color: "from-purple-600 to-pink-600" },
            { title: "100+", desc: "Clients Satisfaits", color: "from-blue-600 to-cyan-600" },
            { title: "24/7", desc: "Support Technique", color: "from-green-600 to-emerald-600" },
          ].map((stat, i) => (
            <motion.div
              key={i}
              className="relative group"
              initial={{ opacity: 0, rotateY: -90 }}
              animate={{ opacity: 1, rotateY: 0 }}
              transition={{ delay: 1 + i * 0.2, duration: 0.8 }}
              whileHover={{
                scale: 1.1,
                rotateY: 10,
                rotateX: 10,
                z: 50,
              }}
              style={{ transformStyle: "preserve-3d" }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-purple-600/50 to-pink-600/50 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative bg-slate-900/80 backdrop-blur-2xl border-2 border-purple-500/30 rounded-3xl p-6 sm:p-8 hover:border-purple-400/60 transition-all duration-500">
                <h3 className="text-4xl sm:text-5xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-br from-white to-purple-300 mb-2 sm:mb-3">
                  {stat.title}
                </h3>
                <p className="text-sm sm:text-base md:text-lg text-purple-200 font-semibold">
                  {stat.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-6 sm:bottom-10 left-1/2 -translate-x-1/2 hidden md:block"
        animate={{ y: [0, 15, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="w-7 h-12 border-3 border-purple-400 rounded-full flex items-start justify-center p-2 backdrop-blur-sm">
          <motion.div
            className="w-2 h-2 bg-purple-400 rounded-full shadow-[0_0_10px_rgba(168,85,247,1)]"
            animate={{ y: [0, 20, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </div>
      </motion.div>
    </section>
  );
}
