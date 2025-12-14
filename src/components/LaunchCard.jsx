import { format } from 'date-fns';
import { Link } from 'react-router-dom';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

const LaunchCard = ({ launch, index }) => {
  const {
    name,
    date_utc,
    success,
    links,
    flight_number,
    id
  } = launch;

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

  const statusColor = success === true
    ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30'
    : success === false
      ? 'bg-rose-500/20 text-rose-300 border-rose-500/30'
      : 'bg-blue-500/20 text-blue-300 border-blue-500/30';

  const statusText = success === true
    ? 'Success'
    : success === false
      ? 'Failure'
      : 'Upcoming';

  return (
    <Link to={`/launch/${id}`} style={{ perspective: 1000 }}>
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: index * 0.05 }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        className="group relative h-full bg-gray-900/40 backdrop-blur-sm border border-white/5 rounded-2xl overflow-hidden hover:border-cyan-400/30 hover:shadow-[0_0_30px_-10px_rgba(34,211,238,0.2)] transition-colors duration-300 flex flex-col"
      >
        <motion.div 
          style={{ opacity: shineOpacity }}
          className="absolute inset-0 z-50 pointer-events-none bg-gradient-to-tr from-transparent via-white/10 to-transparent"
        />

        <div className="aspect-video bg-black/40 relative overflow-hidden p-6 flex items-center justify-center" style={{ transform: "translateZ(20px)" }}>
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900/90 to-transparent opacity-60" />
          
          {links.patch.small ? (
            <motion.img
              src={links.patch.small}
              alt={`${name} patch`}
              className="w-32 h-32 object-contain relative z-10 drop-shadow-2xl"
              loading="lazy"
              style={{ transform: "translateZ(40px)" }}
            />
          ) : (
            <div className="text-6xl relative z-10 grayscale group-hover:grayscale-0 transition-all duration-500" style={{ transform: "translateZ(40px)" }}>🚀</div>
          )}
          
          <div className={`absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-bold border backdrop-blur-md uppercase tracking-wider ${statusColor}`} style={{ transform: "translateZ(30px)" }}>
            {statusText}
          </div>
        </div>
        
        <div className="p-6 flex-1 flex flex-col relative" style={{ transform: "translateZ(20px)" }}>
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          
          <div className="flex justify-between items-start mb-3">
            <div className="text-cyan-400/80 text-xs font-mono font-bold tracking-widest">
              FLIGHT #{flight_number}
            </div>
            <div className="text-gray-400 text-xs font-medium">
              {format(new Date(date_utc), 'MMM d, yyyy')}
            </div>
          </div>
          
          <h3 className="text-xl font-bold text-white mb-3 group-hover:text-cyan-400 transition-colors line-clamp-1">
            {name}
          </h3>
          
          <p className="text-gray-400 text-sm line-clamp-2 mb-4 flex-1 leading-relaxed">
            {launch.details || "No mission details available."}
          </p>
          
          <div className="flex items-center text-sm text-cyan-400 font-medium opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
            View Mission
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-1" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </div>
        </div>
      </motion.div>
    </Link>
  );
};

export default LaunchCard;
