import { motion } from "motion/react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faReact,
  faNodeJs,
  faPython,
  faDocker,
  faAws,
  faAngular,
  faVuejs,
} from "@fortawesome/free-brands-svg-icons";
import { faCode, faDatabase, faMobileAlt, faServer } from "@fortawesome/free-solid-svg-icons";

const technologies = [
  { name: "React", category: "Frontend", icon: faReact, color: "#61DAFB" },
  { name: "Node.js", category: "Backend", icon: faNodeJs, color: "#339933" },
  { name: "Python", category: "Backend", icon: faPython, color: "#3776AB" },
  { name: "TypeScript", category: "Language", icon: faCode, color: "#3178C6" },
  { name: "Next.js", category: "Framework", icon: faReact, color: "#000000" },
  { name: "Docker", category: "DevOps", icon: faDocker, color: "#2496ED" },
  { name: "Kubernetes", category: "DevOps", icon: faServer, color: "#326CE5" },
  { name: "PostgreSQL", category: "Database", icon: faDatabase, color: "#4169E1" },
  { name: "MongoDB", category: "Database", icon: faDatabase, color: "#47A248" },
  { name: "AWS", category: "Cloud", icon: faAws, color: "#FF9900" },
  { name: "Azure", category: "Cloud", icon: faServer, color: "#0078D4" },
  { name: "GraphQL", category: "API", icon: faCode, color: "#E10098" },
  { name: "TensorFlow", category: "AI/ML", icon: faCode, color: "#FF6F00" },
  { name: "React Native", category: "Mobile", icon: faMobileAlt, color: "#61DAFB" },
  { name: "Flutter", category: "Mobile", icon: faMobileAlt, color: "#02569B" },
  { name: "Django", category: "Framework", icon: faPython, color: "#092E20" },
  { name: "FastAPI", category: "Framework", icon: faPython, color: "#009688" },
  { name: "Vue.js", category: "Frontend", icon: faVuejs, color: "#4FC08D" },
  { name: "Angular", category: "Frontend", icon: faAngular, color: "#DD0031" },
  { name: "Redis", category: "Cache", icon: faDatabase, color: "#DC382D" },
];

export function Technologies() {
  return (
    <section className="py-12 sm:py-20 lg:py-32 bg-slate-950 relative overflow-hidden">
      {/* Animated grid background */}
      <div className="absolute inset-0 opacity-10">
        <motion.div
          className="absolute inset-0"
          animate={{
            backgroundPosition: ["0% 0%", "100% 100%"],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            repeatType: "reverse",
          }}
          style={{
            backgroundImage: `
              linear-gradient(to right, rgba(139, 92, 246, 0.3) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(139, 92, 246, 0.3) 1px, transparent 1px)
            `,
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
              textShadow: "0 0 80px rgba(59, 130, 246, 0.5)",
            }}
            whileHover={{ scale: 1.05 }}
          >
            TECHNOLOGIES
          </motion.h2>
          <motion.p
            className="text-lg sm:text-xl md:text-2xl text-slate-300 max-w-3xl mx-auto px-4"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            Nous utilisons les outils les plus avancés pour créer des solutions robustes
          </motion.p>
        </motion.div>

        {/* 3D Sphere of Technologies */}
        <div className="relative h-[400px] sm:h-[500px] md:h-[600px] max-w-6xl mx-auto mb-12 sm:mb-20">
          {technologies.map((tech, index) => {
            // Calculate spherical coordinates
            const phi = Math.acos(-1 + (2 * index) / technologies.length);
            const theta = Math.sqrt(technologies.length * Math.PI) * phi;
            
            const radius = window.innerWidth < 640 ? 150 : window.innerWidth < 1024 ? 200 : 280;
            const x = radius * Math.cos(theta) * Math.sin(phi);
            const y = radius * Math.sin(theta) * Math.sin(phi);
            const z = radius * Math.cos(phi);

            return (
              <motion.div
                key={index}
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
                initial={{
                  x: 0,
                  y: 0,
                  z: 0,
                  opacity: 0,
                  scale: 0,
                }}
                whileInView={{
                  x,
                  y,
                  z,
                  opacity: 1,
                  scale: 1,
                }}
                viewport={{ once: true }}
                transition={{
                  delay: index * 0.05,
                  duration: 1,
                  type: "spring",
                  stiffness: 100,
                }}
                style={{
                  transformStyle: "preserve-3d",
                }}
              >
                <motion.div
                  className="group cursor-pointer"
                  whileHover={{
                    scale: 1.4,
                    rotateZ: 360,
                    z: z + 100,
                  }}
                  animate={{
                    y: [0, -15, 0],
                    rotateY: [0, 360],
                  }}
                  transition={{
                    y: {
                      duration: 3 + Math.random() * 2,
                      repeat: Infinity,
                      ease: "easeInOut",
                    },
                    rotateY: {
                      duration: 20,
                      repeat: Infinity,
                      ease: "linear",
                    },
                  }}
                  style={{ transformStyle: "preserve-3d" }}
                >
                  <motion.div
                    className="bg-gradient-to-br from-slate-800 to-slate-900 border-2 border-slate-600 rounded-2xl px-3 sm:px-4 md:px-6 py-2 sm:py-3 shadow-2xl backdrop-blur-sm relative overflow-hidden"
                    whileHover={{
                      borderColor: tech.color,
                      boxShadow: `0 0 40px ${tech.color}`,
                    }}
                  >
                    {/* Icon */}
                    <div className="flex items-center gap-2 sm:gap-3">
                      <FontAwesomeIcon
                        icon={tech.icon}
                        className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6"
                        style={{ color: tech.color }}
                      />
                      <div className="whitespace-nowrap">
                        <div className="text-white font-bold text-xs sm:text-sm md:text-base">
                          {tech.name}
                        </div>
                        <div className="text-xs text-slate-400 hidden sm:block">
                          {tech.category}
                        </div>
                      </div>
                    </div>

                    {/* Glow effect */}
                    <motion.div
                      className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity"
                      style={{
                        background: `radial-gradient(circle, ${tech.color} 0%, transparent 70%)`,
                      }}
                    />
                  </motion.div>
                </motion.div>
              </motion.div>
            );
          })}

          {/* Center Logo */}
          <motion.div
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
            initial={{ scale: 0, rotateY: -180, opacity: 0 }}
            whileInView={{ scale: 1, rotateY: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5, duration: 1, type: "spring" }}
            style={{ transformStyle: "preserve-3d" }}
          >
            <motion.div
              className="bg-gradient-to-br from-purple-600 via-pink-600 to-blue-600 w-24 h-24 sm:w-32 sm:h-32 md:w-40 md:h-40 rounded-full flex items-center justify-center shadow-2xl relative overflow-hidden"
              animate={{
                boxShadow: [
                  "0 0 60px rgba(168, 85, 247, 0.8)",
                  "0 0 100px rgba(236, 72, 153, 1)",
                  "0 0 60px rgba(168, 85, 247, 0.8)",
                ],
                scale: [1, 1.05, 1],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
              }}
              whileHover={{
                scale: 1.2,
                rotateY: 180,
              }}
            >
              {/* Rotating ring */}
              <motion.div
                className="absolute inset-0 border-4 border-white/30 rounded-full"
                animate={{ rotate: 360 }}
                transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
              />
              
              <span className="text-2xl sm:text-3xl md:text-4xl font-black text-white relative z-10">
                CHALLENGE
              </span>
            </motion.div>
          </motion.div>
        </div>

        {/* Tech Categories with 3D cards */}
        <motion.div
          className="flex flex-wrap justify-center gap-3 sm:gap-4 px-4"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8, duration: 0.8 }}
        >
          {["Frontend", "Backend", "Mobile", "Cloud", "DevOps", "AI/ML"].map((category, i) => (
            <motion.div
              key={category}
              className="relative group"
              initial={{ opacity: 0, rotateX: -90 }}
              whileInView={{ opacity: 1, rotateX: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 1 + i * 0.1, duration: 0.6 }}
              whileHover={{
                scale: 1.15,
                rotateY: 10,
                z: 50,
              }}
              style={{ transformStyle: "preserve-3d" }}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full blur-xl opacity-0 group-hover:opacity-70 transition-opacity" />
              <div className="relative px-4 sm:px-6 py-2 sm:py-3 bg-slate-800/80 border-2 border-slate-600 rounded-full text-slate-300 backdrop-blur-xl group-hover:border-purple-500 group-hover:text-white transition-all font-semibold text-sm sm:text-base">
                {category}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
