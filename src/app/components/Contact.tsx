import { motion } from "motion/react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEnvelope, faPhone, faMapMarkerAlt, faPaperPlane, faQuoteLeft } from "@fortawesome/free-solid-svg-icons";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";

export function Contact() {
  return (
    <section className="py-12 sm:py-20 lg:py-32 bg-gradient-to-br from-slate-950 via-purple-950/40 to-slate-950 relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute top-20 right-20 w-96 h-96 bg-purple-600/30 rounded-full blur-[150px]"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-20 left-20 w-96 h-96 bg-blue-600/30 rounded-full blur-[150px]"
          animate={{
            scale: [1, 1.4, 1],
            opacity: [0.2, 0.5, 0.2],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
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
              background: "linear-gradient(135deg, #a78bfa, #ec4899, #06b6d4)",
              backgroundClip: "text",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              textShadow: "0 0 80px rgba(168, 85, 247, 0.5)",
            }}
            whileHover={{ scale: 1.05 }}
          >
            CONTACTEZ-NOUS
          </motion.h2>
          <motion.p
            className="text-lg sm:text-xl md:text-2xl text-slate-300 max-w-3xl mx-auto px-4"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            Prêt à transformer vos idées en réalité ? Parlons de votre projet
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 max-w-7xl mx-auto">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -100, rotateY: -20 }}
            whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, type: "spring" }}
            className="space-y-6 sm:space-y-8"
            style={{ transformStyle: "preserve-3d" }}
          >
            <div>
              <h3 className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-4 sm:mb-6">
                Restons en Contact
              </h3>
              <p className="text-base sm:text-lg md:text-xl text-slate-300 leading-relaxed">
                Notre équipe est disponible pour discuter de vos besoins et vous
                proposer les meilleures solutions technologiques.
              </p>
            </div>

            {/* Contact Items */}
            <div className="space-y-4 sm:space-y-6">
              {[
                {
                  icon: faMapMarkerAlt,
                  title: "Localisation",
                  content: "Kinshasa, République Démocratique du Congo",
                  color: "from-red-500 to-orange-500",
                  shadowColor: "rgba(239, 68, 68, 0.5)",
                },
                {
                  icon: faPhone,
                  title: "Téléphone",
                  content: "+243 XXX XXX XXX",
                  color: "from-green-500 to-emerald-500",
                  shadowColor: "rgba(34, 197, 94, 0.5)",
                },
                {
                  icon: faEnvelope,
                  title: "Email",
                  content: "contact@challenge-tech.cd",
                  color: "from-blue-500 to-cyan-500",
                  shadowColor: "rgba(59, 130, 246, 0.5)",
                },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  className="flex items-start gap-4 sm:gap-6 group cursor-pointer"
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2, duration: 0.6 }}
                  whileHover={{ x: 15, scale: 1.02 }}
                  style={{ transformStyle: "preserve-3d" }}
                >
                  <motion.div
                    className={`p-4 sm:p-5 bg-gradient-to-br ${item.color} rounded-2xl relative`}
                    whileHover={{
                      rotate: 360,
                      scale: 1.1,
                    }}
                    transition={{ duration: 0.8 }}
                    style={{
                      transformStyle: "preserve-3d",
                      boxShadow: `0 10px 40px ${item.shadowColor}`,
                    }}
                  >
                    <FontAwesomeIcon
                      icon={item.icon}
                      className="w-6 h-6 sm:w-7 sm:h-7 text-white"
                    />
                  </motion.div>
                  <div>
                    <h4 className="text-white font-bold text-base sm:text-lg mb-1 sm:mb-2">
                      {item.title}
                    </h4>
                    <p className="text-slate-400 text-sm sm:text-base">{item.content}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Testimonial Card */}
            <motion.div
              className="relative group"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6, duration: 0.8 }}
              whileHover={{
                scale: 1.05,
                rotateY: 5,
                z: 50,
              }}
              style={{ transformStyle: "preserve-3d" }}
            >
              <div className="absolute -inset-2 bg-gradient-to-r from-purple-600 to-pink-600 rounded-3xl blur-2xl opacity-0 group-hover:opacity-60 transition-opacity" />
              <div className="relative bg-slate-900/90 backdrop-blur-xl border-2 border-slate-700 rounded-3xl p-6 sm:p-8 group-hover:border-purple-500/50 transition-all">
                <FontAwesomeIcon
                  icon={faQuoteLeft}
                  className="w-8 h-8 sm:w-10 sm:h-10 text-purple-400 mb-4"
                />
                <p className="text-slate-300 italic text-sm sm:text-base md:text-lg mb-6 leading-relaxed">
                  "Challenge a transformé notre vision en une plateforme exceptionnelle.
                  Leur expertise technique et leur professionnalisme sont remarquables."
                </p>
                <div className="flex items-center gap-4">
                  <motion.div
                    className="w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-br from-purple-600 to-pink-600 rounded-full flex items-center justify-center text-white font-black text-lg sm:text-xl"
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                  >
                    JM
                  </motion.div>
                  <div>
                    <div className="text-white font-bold text-sm sm:text-base">
                      Jean Mukendi
                    </div>
                    <div className="text-xs sm:text-sm text-slate-400">CEO, TechVision</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 100, rotateY: 20 }}
            whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, type: "spring" }}
            style={{ transformStyle: "preserve-3d" }}
          >
            <motion.div
              className="relative group"
              whileHover={{
                scale: 1.02,
                rotateY: -5,
                z: 50,
              }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              {/* Glow */}
              <div className="absolute -inset-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-3xl blur-3xl opacity-0 group-hover:opacity-40 transition-opacity" />

              {/* Form Container */}
              <div className="relative bg-slate-900/90 backdrop-blur-xl border-2 border-slate-700 rounded-3xl p-6 sm:p-8 lg:p-10 group-hover:border-purple-500/50 transition-all">
                <form className="space-y-6">
                  {/* Name Fields */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.2 }}
                    >
                      <label className="block text-sm sm:text-base font-bold text-slate-300 mb-2">
                        Nom
                      </label>
                      <Input
                        placeholder="Votre nom"
                        className="bg-slate-800/50 border-2 border-slate-600 text-white placeholder:text-slate-500 rounded-xl focus:border-purple-500 transition-all h-12"
                      />
                    </motion.div>
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.3 }}
                    >
                      <label className="block text-sm sm:text-base font-bold text-slate-300 mb-2">
                        Prénom
                      </label>
                      <Input
                        placeholder="Votre prénom"
                        className="bg-slate-800/50 border-2 border-slate-600 text-white placeholder:text-slate-500 rounded-xl focus:border-purple-500 transition-all h-12"
                      />
                    </motion.div>
                  </div>

                  {/* Email */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 }}
                  >
                    <label className="block text-sm sm:text-base font-bold text-slate-300 mb-2">
                      Email
                    </label>
                    <Input
                      type="email"
                      placeholder="votre@email.com"
                      className="bg-slate-800/50 border-2 border-slate-600 text-white placeholder:text-slate-500 rounded-xl focus:border-purple-500 transition-all h-12"
                    />
                  </motion.div>

                  {/* Phone */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5 }}
                  >
                    <label className="block text-sm sm:text-base font-bold text-slate-300 mb-2">
                      Téléphone
                    </label>
                    <Input
                      type="tel"
                      placeholder="+243 XXX XXX XXX"
                      className="bg-slate-800/50 border-2 border-slate-600 text-white placeholder:text-slate-500 rounded-xl focus:border-purple-500 transition-all h-12"
                    />
                  </motion.div>

                  {/* Message */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.6 }}
                  >
                    <label className="block text-sm sm:text-base font-bold text-slate-300 mb-2">
                      Message
                    </label>
                    <Textarea
                      placeholder="Décrivez votre projet..."
                      rows={5}
                      className="bg-slate-800/50 border-2 border-slate-600 text-white placeholder:text-slate-500 resize-none rounded-xl focus:border-purple-500 transition-all"
                    />
                  </motion.div>

                  {/* Submit Button */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.7 }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Button
                      type="submit"
                      size="lg"
                      className="w-full bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 hover:from-purple-700 hover:via-pink-700 hover:to-blue-700 text-white rounded-2xl h-14 text-base sm:text-lg font-bold shadow-2xl"
                    >
                      <FontAwesomeIcon icon={faPaperPlane} className="w-5 h-5 mr-3" />
                      Envoyer le Message
                    </Button>
                  </motion.div>
                </form>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
