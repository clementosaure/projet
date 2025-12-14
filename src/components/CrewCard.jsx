import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

const CrewCard = ({ member, index }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseX = useSpring(x, { stiffness: 500, damping: 100 });
  const mouseY = useSpring(y, { stiffness: 500, damping: 100 });

  const rotateX = useTransform(mouseY, [-0.5, 0.5], ["7deg", "-7deg"]);
  const rotateY = useTransform(mouseX, [-0.5, 0.5], ["-7deg", "7deg"]);
  const shineOpacity = useTransform(mouseY, [-0.5, 0.5], [0, 0.3]);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseXFromCenter = e.clientX - rect.left - width / 2;
    const mouseYFromCenter = e.clientY - rect.top - height / 2;
    x.set(mouseXFromCenter / width);
    y.set(mouseYFromCenter / height);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <div style={{ perspective: 1000 }}>
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3, delay: index * 0.05 }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        className="bg-gray-900/40 backdrop-blur-sm border border-white/10 rounded-xl overflow-hidden hover:border-cyan-500/30 transition-colors group relative"
      >
        <motion.div 
          style={{ opacity: shineOpacity }}
          className="absolute inset-0 z-50 pointer-events-none bg-gradient-to-tr from-transparent via-white/10 to-transparent"
        />

        <div className="aspect-square overflow-hidden relative" style={{ transform: "translateZ(20px)" }}>
          <motion.img 
            src={member.image} 
            alt={member.name} 
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            style={{ transform: "translateZ(30px)" }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent opacity-80" />
          <div className="absolute bottom-4 left-4" style={{ transform: "translateZ(40px)" }}>
            <h2 className="text-xl font-bold text-white">{member.name}</h2>
            <span className={`text-xs font-bold uppercase px-2 py-0.5 rounded ${member.status === 'active' ? 'bg-green-500/20 text-green-400' : 'bg-gray-500/20 text-gray-400'}`}>
              {member.status}
            </span>
          </div>
        </div>
        
        <div className="p-4" style={{ transform: "translateZ(20px)" }}>
          <div className="flex justify-between items-center mb-4">
            <span className="text-gray-400 text-sm">Agency</span>
            <span className="text-white font-medium">{member.agency}</span>
          </div>
          
          <a 
            href={member.wikipedia} 
            target="_blank" 
            rel="noopener noreferrer"
            className="block w-full text-center py-2 bg-white/5 hover:bg-white/10 rounded-lg text-cyan-400 text-sm font-medium transition-colors"
          >
            View Profile
          </a>
        </div>
      </motion.div>
    </div>
  );
};

export default CrewCard;
