import { motion } from 'framer-motion';

const RocketCard = ({ rocket, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className="bg-gray-900/40 backdrop-blur-sm border border-white/10 rounded-2xl overflow-hidden hover:border-cyan-500/30 transition-all group"
    >
      <div className="h-64 overflow-hidden relative">
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900 to-transparent z-10 opacity-80" />
        <img 
          src={rocket.flickr_images[0]} 
          alt={rocket.name} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute bottom-4 left-4 z-20">
          <h2 className="text-2xl font-bold text-white">{rocket.name}</h2>
          <div className="flex items-center space-x-2 text-sm">
            <span className={`px-2 py-0.5 rounded text-xs font-bold uppercase ${rocket.active ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
              {rocket.active ? 'Active' : 'Inactive'}
            </span>
            <span className="text-gray-300">{rocket.stages} Stages</span>
          </div>
        </div>
      </div>
      
      <div className="p-6">
        <p className="text-gray-300 text-sm leading-relaxed mb-6 line-clamp-3">
          {rocket.description}
        </p>
        
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div className="bg-white/5 p-3 rounded-lg">
            <div className="text-gray-500 text-xs uppercase mb-1">Height</div>
            <div className="text-white font-mono">{rocket.height.meters} m</div>
          </div>
          <div className="bg-white/5 p-3 rounded-lg">
            <div className="text-gray-500 text-xs uppercase mb-1">Diameter</div>
            <div className="text-white font-mono">{rocket.diameter.meters} m</div>
          </div>
          <div className="bg-white/5 p-3 rounded-lg">
            <div className="text-gray-500 text-xs uppercase mb-1">Mass</div>
            <div className="text-white font-mono">{rocket.mass.kg.toLocaleString()} kg</div>
          </div>
          <div className="bg-white/5 p-3 rounded-lg">
            <div className="text-gray-500 text-xs uppercase mb-1">Cost/Launch</div>
            <div className="text-cyan-400 font-mono">${(rocket.cost_per_launch / 1000000).toFixed(1)}M</div>
          </div>
        </div>

        <div className="mt-6 pt-4 border-t border-white/10 flex justify-between items-center">
          <div className="text-xs text-gray-500">
            First Flight: {rocket.first_flight}
          </div>
          <a 
            href={rocket.wikipedia} 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-cyan-400 hover:text-cyan-300 text-sm font-medium flex items-center"
          >
            Learn More
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-1" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </a>
        </div>
      </div>
    </motion.div>
  );
};

export default RocketCard;
