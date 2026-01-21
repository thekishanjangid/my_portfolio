import { motion } from "framer-motion";
import { useCursor } from "../context/CursorContext";

const Contact = () => {
  const { textEnter, textLeave } = useCursor();

  return (
    <section id="contact" className="py-20 px-4 bg-neon-black border-t border-white/10 relative">
       {/* Background Glow */}
       <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1/2 h-1/2 bg-neon-purple/10 blur-[120px] rounded-full -z-10" />

      <div className="max-w-2xl mx-auto text-center">
        <motion.h2 
          className="text-3xl md:text-4xl font-bold mb-8 text-neon-cyan drop-shadow-[0_0_10px_rgba(0,245,255,0.5)]"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          onMouseEnter={textEnter}
          onMouseLeave={textLeave}
        >
          Get In Touch
        </motion.h2>
        
        <motion.form 
          className="space-y-6 text-left"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          viewport={{ once: true }}
        >
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-neon-purple mb-2">Name</label>
            <input 
              type="text" 
              id="name"
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-neon-cyan focus:shadow-[0_0_15px_rgba(0,245,255,0.2)] text-white placeholder-zinc-600 transition-all"
              placeholder="John Doe"
              onMouseEnter={textEnter}
              onMouseLeave={textLeave}
            />
          </div>
          
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-neon-purple mb-2">Email</label>
            <input 
              type="email" 
              id="email"
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-neon-cyan focus:shadow-[0_0_15px_rgba(0,245,255,0.2)] text-white placeholder-zinc-600 transition-all"
              placeholder="john@example.com"
              onMouseEnter={textEnter}
              onMouseLeave={textLeave}
            />
          </div>
          
          <div>
            <label htmlFor="message" className="block text-sm font-medium text-neon-purple mb-2">Message</label>
            <textarea 
              id="message"
              rows="4"
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-neon-cyan focus:shadow-[0_0_15px_rgba(0,245,255,0.2)] text-white placeholder-zinc-600 transition-all resize-none"
              placeholder="Your message..."
              onMouseEnter={textEnter}
              onMouseLeave={textLeave}
            ></textarea>
          </div>

          <button 
            type="button" 
            className="w-full py-4 bg-neon-cyan text-neon-black font-bold rounded-lg hover:bg-white hover:shadow-[0_0_20px_rgba(255,255,255,0.5)] transition-all"
            onMouseEnter={textEnter}
            onMouseLeave={textLeave}
          >
            Send Message
          </button>
        </motion.form>
      </div>
    </section>
  );
};

export default Contact;
