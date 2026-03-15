import { motion } from "motion/react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faFacebookF,
  faTwitter,
  faLinkedinIn,
  faInstagram,
  faGithub,
} from "@fortawesome/free-brands-svg-icons";
import { faHeart } from "@fortawesome/free-solid-svg-icons";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 border-t-2 border-purple-900/30 relative overflow-hidden">
      {/* Animated background */}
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
            backgroundImage: `radial-gradient(circle, rgba(168, 85, 247, 0.3) 1px, transparent 1px)`,
            backgroundSize: "30px 30px",
          }}
        />
      </div>

      <div className="container mx-auto px-4 sm:px-6 py-12 sm:py-16 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-12 mb-12">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <motion.h3
              className="text-3xl sm:text-4xl font-black mb-4"
              style={{
                background: "linear-gradient(135deg, #a78bfa, #ec4899)",
                backgroundClip: "text",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
              whileHover={{ scale: 1.1 }}
            >
              CHALLENGE
            </motion.h3>
            <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
              Votre partenaire technologique de confiance basé à Kinshasa, RDC.
              Transformons ensemble l'avenir digital de l'Afrique.
            </p>
          </motion.div>

          {/* Services */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.6 }}
          >
            <h4 className="text-white font-bold text-lg sm:text-xl mb-4 sm:mb-6">
              Services
            </h4>
            <ul className="space-y-3">
              {[
                "Développement Web",
                "Applications Mobile",
                "Cloud Solutions",
                "Consulting Tech",
              ].map((item, i) => (
                <motion.li
                  key={i}
                  whileHover={{ x: 10, color: "#a78bfa" }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <a
                    href="#"
                    className="text-slate-400 hover:text-purple-400 text-sm sm:text-base transition-colors flex items-center gap-2"
                  >
                    <motion.span
                      className="w-1.5 h-1.5 bg-purple-500 rounded-full"
                      whileHover={{ scale: 2 }}
                    />
                    {item}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Company */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            <h4 className="text-white font-bold text-lg sm:text-xl mb-4 sm:mb-6">
              Entreprise
            </h4>
            <ul className="space-y-3">
              {["À Propos", "Équipe", "Carrières", "Blog"].map((item, i) => (
                <motion.li
                  key={i}
                  whileHover={{ x: 10, color: "#a78bfa" }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <a
                    href="#"
                    className="text-slate-400 hover:text-purple-400 text-sm sm:text-base transition-colors flex items-center gap-2"
                  >
                    <motion.span
                      className="w-1.5 h-1.5 bg-purple-500 rounded-full"
                      whileHover={{ scale: 2 }}
                    />
                    {item}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Legal */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            <h4 className="text-white font-bold text-lg sm:text-xl mb-4 sm:mb-6">Légal</h4>
            <ul className="space-y-3">
              {["Confidentialité", "Conditions", "Cookies", "Contact"].map((item, i) => (
                <motion.li
                  key={i}
                  whileHover={{ x: 10, color: "#a78bfa" }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <a
                    href="#"
                    className="text-slate-400 hover:text-purple-400 text-sm sm:text-base transition-colors flex items-center gap-2"
                  >
                    <motion.span
                      className="w-1.5 h-1.5 bg-purple-500 rounded-full"
                      whileHover={{ scale: 2 }}
                    />
                    {item}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Divider */}
        <motion.div
          className="h-px bg-gradient-to-r from-transparent via-purple-500 to-transparent mb-8"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        />

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <motion.p
            className="text-slate-400 text-sm sm:text-base text-center md:text-left"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            © {currentYear} Challenge Tech. Tous droits réservés. Fait avec{" "}
            <FontAwesomeIcon icon={faHeart} className="text-red-500 mx-1" beat /> à
            Kinshasa
          </motion.p>

          {/* Social Media */}
          <motion.div
            className="flex gap-4"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
          >
            {[
              { icon: faFacebookF, color: "#1877F2", name: "Facebook" },
              { icon: faTwitter, color: "#1DA1F2", name: "Twitter" },
              { icon: faLinkedinIn, color: "#0A66C2", name: "LinkedIn" },
              { icon: faInstagram, color: "#E4405F", name: "Instagram" },
              { icon: faGithub, color: "#6e5494", name: "GitHub" },
            ].map((social, i) => (
              <motion.a
                key={i}
                href="#"
                className="relative group"
                whileHover={{
                  scale: 1.3,
                  rotate: 360,
                }}
                whileTap={{ scale: 0.9 }}
                transition={{ type: "spring", stiffness: 400 }}
                style={{ transformStyle: "preserve-3d" }}
              >
                {/* Glow effect */}
                <motion.div
                  className="absolute inset-0 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity"
                  style={{ backgroundColor: social.color }}
                  animate={{
                    scale: [1, 1.5, 1],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                  }}
                />

                {/* Icon */}
                <div
                  className="relative w-10 h-10 sm:w-12 sm:h-12 bg-slate-800 border-2 border-slate-600 rounded-full flex items-center justify-center text-slate-400 group-hover:border-purple-500 group-hover:text-white transition-all"
                  style={{
                    boxShadow: `0 0 20px ${social.color}00`,
                  }}
                >
                  <FontAwesomeIcon icon={social.icon} className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
              </motion.a>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Decorative elements */}
      <motion.div
        className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.5 }}
      />
    </footer>
  );
}
