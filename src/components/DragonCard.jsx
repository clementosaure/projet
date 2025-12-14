import { motion } from 'framer-motion';

const DragonCard = ({ dragon, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.2 }}
      className="bg-gray-900/40 backdrop-blur-sm border border-white/10 rounded-3xl overflow-hidden"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2">
        <div className="h-64 lg:h-auto relative overflow-hidden">
          <img 
            src={dragon.flickr_images[0]} 
            alt={dragon.name} 
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-gray-900/80 to-transparent lg:bg-gradient-to-l" />
        </div>
        
        <div className="p-8">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h2 className="text-3xl font-bold text-white mb-2">{dragon.name}</h2>
              <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${dragon.active ? 'bg-green-500/20 text-green-400' : 'bg-gray-500/20 text-gray-400'}`}>
                {dragon.active ? 'Active' : 'Retired'}
              </span>
            </div>
            <div className="text-right">
              <div className="text-sm text-gray-400 uppercase">First Flight</div>
              <div className="text-white font-mono">{dragon.first_flight}</div>
            </div>
          </div>

          <p className="text-gray-300 mb-8 leading-relaxed">
            {dragon.description}
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 mb-8">
            <div>
              <div className="text-xs text-gray-500 uppercase mb-1">Crew Capacity</div>
              <div className="text-xl font-bold text-white">{dragon.crew_capacity} Humans</div>
            </div>
            <div>
              <div className="text-xs text-gray-500 uppercase mb-1">Dry Mass</div>
              <div className="text-xl font-bold text-white">{dragon.dry_mass_kg.toLocaleString()} kg</div>
            </div>
            <div>
              <div className="text-xs text-gray-500 uppercase mb-1">Orbit Duration</div>
              <div className="text-xl font-bold text-white">{dragon.orbit_duration_yr} Years</div>
            </div>
          </div>

          <div className="bg-white/5 rounded-xl p-6">
            <h3 className="text-cyan-400 font-bold uppercase text-sm mb-4">Heat Shield</h3>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-gray-400">Material:</span> <span className="text-white">{dragon.heat_shield.material}</span>
              </div>
              <div>
                <span className="text-gray-400">Temp Max:</span> <span className="text-white">{dragon.heat_shield.temp_degrees} °C</span>
              </div>
              <div>
                <span className="text-gray-400">Dev Partner:</span> <span className="text-white">{dragon.heat_shield.dev_partner}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default DragonCard;
