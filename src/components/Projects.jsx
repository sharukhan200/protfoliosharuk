import { motion } from 'framer-motion';
import { Code, ShoppingCart, User, Lock, Cloud, Database } from 'lucide-react';

const Projects = () => {
    const projects = [
        {
            title: 'Vegetable E-Commerce Website',
            subtitle: 'React Frontend',
            date: 'Mar 2025',
            description: 'Front-end for a vegetable e-commerce website built with React providing a responsive, dynamic shopping experience.',
            features: [
                'Dynamic product catalog and filtering',
                'Shopping cart with persistence and checkout flow',
                'Responsive UI and accessibility optimizations',
                'Optimized performance with lazy loading and code-splitting',
            ],
            tech: ['React', 'HTML', 'CSS', 'JavaScript'],
            tools: ['VS Code', 'GitHub', 'Netlify'],
            icon: ShoppingCart,
            gradient: 'from-green-400 to-emerald-600',
        },
        {
            title: 'Weather Lens',
            subtitle: 'Real-time Weather App',
            date: 'Jan 2025',
            description: 'Provides real-time weather updates for Indian cities, displaying temperature in Celsius and Fahrenheit along with other key weather details.',
            features: [
                'Real-time data from public weather APIs',
                'Toggle between Celsius and Fahrenheit',
                'City search with autocomplete and recent searches',
                'Responsive UI with clear weather visualizations',
            ],
            tech: ['React', 'API Integration', 'JavaScript'],
            tools: ['OpenWeatherMap', 'VS Code', 'GitHub'],
            icon: Cloud,
            gradient: 'from-cyan-400 to-blue-600',
        },
        {
            title: 'Employee Management System (EMS)',
            subtitle: 'Secure Backend Application',
            date: 'Dec 2024 – Feb 2025',
            description: 'Built a secure backend application using Spring Boot, Spring Security, and JWT for authentication and authorization.',
            features: [
                'JWT-based authentication and role-based access control',
                'RESTful APIs for employee data with full CRUD operations',
                'Integrated MySQL with Hibernate/JPA for persistence',
                'Endpoints tested and validated using Postman',
            ],
            tech: ['Spring Boot', 'Spring Security', 'JWT', 'MySQL'],
            tools: ['Postman', 'Maven', 'GitHub'],
            icon: Database,
            gradient: 'from-yellow-500 to-amber-600',
        },
    ];

    return (
        <section id="projects" className="min-h-screen py-12 md:py-20 bg-gradient-to-br from-[#0F172A] to-[#1E293B]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-8 md:mb-16"
                >
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
                        Featured <span className="bg-gradient-to-r from-blue-600 to-blue-500 bg-clip-text text-transparent">Projects</span>
                    </h2>
                    <p className="text-gray-600 dark:text-gray-400 text-base sm:text-lg">Showcasing my recent work and technical expertise</p>
                </motion.div>

                <div className="space-y-6 md:space-y-8">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: index * 0.2 }}
                            className="glass bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-300 dark:border-gray-700 rounded-2xl p-4 sm:p-6 md:p-8 shadow-xl hover:shadow-blue-500/10 transition-all duration-300 hover:border-blue-500/30"
                        >
                            <div className="grid md:grid-cols-3 gap-4 md:gap-8">
                                {/* Left - Icon & Title */}
                                <div className="md:col-span-1">
                                    <div className={`inline-flex p-3 sm:p-4 bg-gradient-to-r ${project.gradient} rounded-xl mb-4`}>
                                        <project.icon size={32} className="sm:w-[40px] sm:h-[40px] text-white" />
                                    </div>
                                    <h3 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-2">{project.title}</h3>
                                    <p className="text-blue-600 dark:text-blue-400 font-medium mb-2 text-sm sm:text-base">{project.subtitle}</p>
                                    <p className="text-gray-500 dark:text-gray-400 text-xs sm:text-sm flex items-center gap-2">
                                        <Code size={16} />
                                        {project.date}
                                    </p>
                                </div>

                                {/* Middle - Description & Features */}
                                <div className="md:col-span-2 space-y-3 sm:space-y-4">
                                    {project.image && (
                                        <img src={project.image} alt={project.title} className="w-full h-40 sm:h-48 object-cover rounded-lg" />
                                    )}
                                    <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-sm sm:text-base">{project.description}</p>

                                    <div className="space-y-1.5 sm:space-y-2">
                                        {project.features.map((feature, idx) => (
                                            <div key={idx} className="flex items-start gap-2">
                                                <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-blue-400 flex-shrink-0"></div>
                                                <p className="text-gray-700 dark:text-gray-300 text-xs sm:text-sm">{feature}</p>
                                            </div>
                                        ))}
                                    </div>

                                    {/* Tech Stack */}
                                    <div>
                                        <p className="text-gray-700 dark:text-gray-300 text-xs sm:text-sm mb-2">Technologies:</p>
                                        <div className="flex flex-wrap gap-2">
                                            {project.tech.map((tech, idx) => (
                                                <span
                                                    key={idx}
                                                    className="px-2 sm:px-3 py-1 bg-blue-100 border border-blue-200 rounded-full text-blue-600 text-xs sm:text-sm font-medium dark:bg-blue-900/40 dark:border-blue-700 dark:text-blue-300"
                                                >
                                                    {tech}
                                                </span>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Tools */}
                                    <div>
                                        <p className="text-gray-700 dark:text-gray-300 text-xs sm:text-sm mb-2">Tools:</p>
                                        <div className="flex flex-wrap gap-2">
                                            {project.tools.map((tool, idx) => (
                                                <span
                                                    key={idx}
                                                    className="px-2 sm:px-3 py-1 bg-gray-200 border border-gray-300 rounded-full text-gray-700 text-xs sm:text-sm dark:bg-gray-700 dark:border-gray-600 dark:text-gray-300"
                                                >
                                                    {tool}
                                                </span>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Images */}
                                    {project.images && project.images.length > 0 && (
                                        <div>
                                            <p className="text-gray-400 text-xs sm:text-sm mb-2">Project Images:</p>
                                            <div className="grid grid-cols-2 gap-2">
                                                {project.images.map((img, idx) => (
                                                    <img key={idx} src={img} alt={`${project.title} ${idx + 1}`} className="w-full h-24 sm:h-32 object-cover rounded-lg" />
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
