import { FaBullseye, FaCertificate, FaStar } from "react-icons/fa";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut"
    }
  }
};

const containerVariants = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.3
    }
  }
};

const WhyChooseUs = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  return (
    <section className="bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-200 py-20 px-4 overflow-hidden">
      <div className="max-w-6xl mx-auto text-center">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-bold mb-4 tracking-tight"
        >
          Train for Any Job<span className="text-indigo-600 dark:text-indigo-400">  You</span> Want to Have
        </motion.h2>
        
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="text-lg text-gray-600 dark:text-gray-400 mb-14 max-w-2xl mx-auto"
        >
          Learn new skills with courses tailored to your goals.
        </motion.p>
        
        <motion.div
          ref={ref}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={containerVariants}
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8"
        >
          {/* Skill Card */}
          <motion.div 
            variants={cardVariants}
            whileHover={{ y: -5 }}
            className="flex flex-col items-center text-center px-6 py-8 bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 border border-gray-100 dark:border-gray-700"
          >
            <motion.div 
              whileHover={{ scale: 1.1 }}
              className="p-4 mb-4 rounded-full bg-indigo-50 dark:bg-indigo-900/30"
            >
              <FaBullseye className="text-4xl text-indigo-600 dark:text-indigo-400" />
            </motion.div>
            <h3 className="text-xl font-semibold mb-3 text-gray-800 dark:text-white">Master In-Demand Skills</h3>
            <p className="text-gray-600 dark:text-gray-300">
              Courses designed by industry experts to match current market needs.
            </p>
          </motion.div>

          {/* Credentials Card */}
          <motion.div 
            variants={cardVariants}
            whileHover={{ y: -5 }}
            className="flex flex-col items-center text-center px-6 py-8 bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 border border-gray-100 dark:border-gray-700"
          >
            <motion.div 
              whileHover={{ scale: 1.1 }}
              className="p-4 mb-4 rounded-full bg-indigo-50 dark:bg-indigo-900/30"
            >
              <FaCertificate className="text-4xl text-indigo-600 dark:text-indigo-400" />
            </motion.div>
            <h3 className="text-xl font-semibold mb-3 text-gray-800 dark:text-white">Earn Valuable Certificates</h3>
            <p className="text-gray-600 dark:text-gray-300">
              Get credentials that boost your resume and career prospects.
            </p>
          </motion.div>

          {/* Learn from Experts Card */}
          <motion.div 
            variants={cardVariants}
            whileHover={{ y: -5 }}
            className="flex flex-col items-center text-center px-6 py-8 bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 border border-gray-100 dark:border-gray-700"
          >
            <motion.div 
              whileHover={{ scale: 1.1 }}
              className="p-4 mb-4 rounded-full bg-indigo-50 dark:bg-indigo-900/30"
            >
              <FaStar className="text-4xl text-indigo-600 dark:text-indigo-400" />
            </motion.div>
            <h3 className="text-xl font-semibold mb-3 text-gray-800 dark:text-white">Learn From Top Educators</h3>
            <p className="text-gray-600 dark:text-gray-300">
              Instruction from experienced professionals in their fields.
            </p>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="mt-16 text-sm text-gray-500 dark:text-gray-500"
        >
          Trusted by 1000+ learners worldwide
        </motion.div>
      </div>
    </section>
  );
};

export default WhyChooseUs;