import { motion, useScroll, useTransform } from "motion/react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars, faTimes, faRocket } from "@fortawesome/free-solid-svg-icons";
import { useState, useEffect } from "react";
import { Button } from "./ui/button";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();
  const backgroundColor = useTransform(
    scrollY,
    [0, 100],
    ["rgba(2, 6, 23, 0)", "rgba(2, 6, 23, 0.95)"]
  );

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { name: "Accueil", href: "#" },
    { name: "Services", href: "#services" },
    { name: "Technologies", href: "#tech" },
    { name: "À Propos", href: "#about" },
    { name: "Projets", href: "#projects" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <motion.nav
      className="fixed top-0 left-0 right-0 z-50 backdrop-blur-2xl border-b-2"
      style={{
        backgroundColor,
        borderColor: scrolled ? "rgba(168, 85, 247, 0.3)" : "rgba(100, 116, 139, 0.2)",
      }}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, type: "spring" }}
    >
      <div className="container mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo with 3D effect */}
          <motion.a
            href="#"
            className="relative group"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            style={{ transformStyle: "preserve-3d" }}
          >
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl blur-xl opacity-0 group-hover:opacity-60 transition-opacity"
              animate={{
                scale: [1, 1.2, 1],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
              }}
            />
            <motion.h1
              className="relative text-2xl sm:text-3xl md:text-4xl font-black"
              style={{
                background: "linear-gradient(135deg, #a78bfa, #ec4899, #06b6d4)",
                backgroundClip: "text",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                textShadow: "0 0 30px rgba(168, 85, 247, 0.5)",
              }}
              whileHover={{
                rotateY: 10,
                z: 50,
              }}
            >
              CHALLENGE
            </motion.h1>
          </motion.a>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center gap-8">
            {navItems.map((item, i) => (
              <motion.a
                key={i}
                href={item.href}
                className="relative text-slate-300 hover:text-white transition-colors font-semibold group"
                whileHover={{ y: -3, scale: 1.05 }}
                transition={{ type: "spring", stiffness: 400 }}
              >
                <span className="relative z-10">{item.name}</span>
                <motion.div
                  className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-400 to-pink-400 group-hover:w-full transition-all duration-300 rounded-full"
                />
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-purple-600/0 to-pink-600/0 group-hover:from-purple-600/10 group-hover:to-pink-600/10 rounded-lg blur-xl transition-all duration-300"
                />
              </motion.a>
            ))}
            <motion.div
              whileHover={{ scale: 1.1, rotateZ: 5 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white rounded-full px-6 py-5 font-bold shadow-lg shadow-purple-500/50">
                <FontAwesomeIcon icon={faRocket} className="mr-2" />
                Démarrer
              </Button>
            </motion.div>
          </div>

          {/* Mobile Menu Button */}
          <motion.button
            className="lg:hidden relative z-50"
            onClick={() => setIsOpen(!isOpen)}
            whileTap={{ scale: 0.9 }}
            whileHover={{ scale: 1.1 }}
          >
            <motion.div
              className="w-12 h-12 bg-gradient-to-br from-purple-600 to-pink-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-purple-500/50"
              animate={{
                rotate: isOpen ? 180 : 0,
              }}
              transition={{ duration: 0.3 }}
            >
              <FontAwesomeIcon
                icon={isOpen ? faTimes : faBars}
                className="w-5 h-5"
              />
            </motion.div>
          </motion.button>
        </div>

        {/* Mobile Menu */}
        <motion.div
          className="lg:hidden overflow-hidden"
          initial={false}
          animate={{
            height: isOpen ? "auto" : 0,
            opacity: isOpen ? 1 : 0,
          }}
          transition={{ duration: 0.3 }}
        >
          <div className="py-6 space-y-4">
            {navItems.map((item, i) => (
              <motion.a
                key={i}
                href={item.href}
                className="block relative group"
                initial={{ x: -50, opacity: 0 }}
                animate={{
                  x: isOpen ? 0 : -50,
                  opacity: isOpen ? 1 : 0,
                }}
                transition={{
                  delay: i * 0.1,
                  type: "spring",
                  stiffness: 200,
                }}
                onClick={() => setIsOpen(false)}
                whileHover={{ x: 10, scale: 1.05 }}
              >
                <motion.div
                  className="bg-slate-800/50 backdrop-blur-xl border-2 border-slate-700 rounded-2xl p-4 hover:border-purple-500 transition-all"
                  whileHover={{
                    backgroundColor: "rgba(168, 85, 247, 0.1)",
                  }}
                >
                  <span className="text-slate-300 hover:text-white font-semibold text-lg">
                    {item.name}
                  </span>
                </motion.div>
              </motion.a>
            ))}
            <motion.div
              initial={{ x: -50, opacity: 0 }}
              animate={{
                x: isOpen ? 0 : -50,
                opacity: isOpen ? 1 : 0,
              }}
              transition={{
                delay: navItems.length * 0.1,
                type: "spring",
                stiffness: 200,
              }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white rounded-2xl py-6 text-lg font-bold shadow-xl shadow-purple-500/50">
                <FontAwesomeIcon icon={faRocket} className="mr-2" />
                Démarrer
              </Button>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Animated bottom border */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-purple-500 to-transparent"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: scrolled ? 1 : 0 }}
        transition={{ duration: 0.5 }}
      />
    </motion.nav>
  );
}
