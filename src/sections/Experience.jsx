import { motion } from "framer-motion";

const Experience = () => {
  const experiences = [{"title": "Research Analyst Intern, Adversarial Research & Responsible AI", "company": "NIFTAC, Islamabad", "date": "Sep 2026 – Present", "responsibilities": ["Focusing on Adversarial Research and Responsible AI", "Researching AI-related risks, vulnerabilities and potential misuse, with a focus on AI safety"], "technologies": ["Responsible AI", "AI Safety"]}, {"title": "Software Engineering Intern", "company": "Devmind (Remote)", "date": "Jun 2026 – Aug 2026", "responsibilities": ["Contributed to cross-platform app development with Flutter and Dart in a remote Agile team", "Assisted senior developers with REST API integration and UI bug fixes"], "technologies": ["Flutter", "Dart", "REST APIs", "Git"]}, {"title": "Flutter Developer Intern", "company": "Askari Bank Limited", "date": "Jul 2024 – Sep 2024", "responsibilities": ["Gained practical exposure to banking operations while contributing to a Flutter app task", "Supported app interface development with Flutter and Dart"], "technologies": ["Flutter", "Dart"]}];

  const education = {
    degree: "BS Software Engineering",
    school: "PMAS Arid Agriculture University – Rawalpindi, PK",
    date: "2022 – 2026",
  };

  return (
    <section id="experience" className="py-20 lg:py-32 px-6 lg:px-8">
      <div className="max-w-[1400px] mx-auto">
        <motion.h2
          className="text-4xl md:text-5xl lg:text-6xl font-bold text-white text-center mb-16 lg:mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Experience & <span className="text-gradient">Education</span>
        </motion.h2>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-accent-blue via-accent-cyan to-accent-purple transform md:-translate-x-1/2" />

          <div className="space-y-12 lg:space-y-16">
            {experiences.map((exp, index) => {
              const isEven = index % 2 === 0;

              return (
                <motion.div
                  key={index}
                  className={`relative flex flex-col md:flex-row items-start ${
                    isEven ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                  initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                >
                  {/* Timeline dot */}
                  <div className="absolute left-4 md:left-1/2 w-4 h-4 bg-accent-blue rounded-full transform -translate-x-1/2 mt-6 z-10 shadow-glow">
                    <motion.div
                      className="absolute inset-0 rounded-full bg-accent-blue"
                      animate={{
                        scale: [1, 1.5, 1],
                        opacity: [0.8, 0, 0.8],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    />
                  </div>

                  <div
                    className={`ml-12 md:ml-0 md:w-1/2 ${
                      isEven ? "md:pr-12" : "md:pl-12"
                    }`}
                  >
                    <motion.div
                      className="glass-card p-6 lg:p-8 rounded-2xl"
                      whileHover={{
                        scale: 1.02,
                        boxShadow: "0 0 30px rgba(255,255,255, 0.2)",
                      }}
                    >
                      <span className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-accent-blue/20 text-accent-blue mb-3">
                        {exp.date}
                      </span>

                      <h3 className="text-xl lg:text-2xl font-bold text-white mb-1">
                        {exp.title}
                      </h3>

                      <p className="text-accent-cyan font-medium mb-5">
                        {exp.company}
                      </p>

                      {/* Always left-aligned bullets */}
                      <ul className="space-y-3 mb-6">
                        {exp.responsibilities.map((item, i) => (
                          <li
                            key={i}
                            className="text-gray-400 text-sm flex items-start gap-2.5"
                          >
                            <span className="text-accent-blue mt-1.5 shrink-0 text-xs">
                              ●
                            </span>
                            <span className="leading-relaxed">{item}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Technologies */}
                      <div className="flex flex-wrap gap-2">
                        {exp.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="px-3 py-1 rounded-full text-xs bg-secondary/80 text-gray-300 border border-gray-700"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  </div>
                </motion.div>
              );
            })}

            {/* Education entry */}
            <motion.div
              className="relative flex flex-col md:flex-row items-start md:flex-row-reverse"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <div className="absolute left-4 md:left-1/2 w-4 h-4 bg-accent-cyan rounded-full transform -translate-x-1/2 mt-6 z-10 shadow-glow" />

              <div className="ml-12 md:ml-0 md:w-1/2 md:pl-12">
                <motion.div
                  className="glass-card p-6 lg:p-8 rounded-2xl"
                  whileHover={{
                    scale: 1.02,
                    boxShadow: "0 0 30px rgba(255,255,255, 0.2)",
                  }}
                >
                  <span className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-accent-cyan/20 text-accent-cyan mb-3">
                    {education.date}
                  </span>
                  <h3 className="text-xl lg:text-2xl font-bold text-white mb-1">
                    {education.degree}
                  </h3>
                  <p className="text-accent-cyan font-medium mb-2">
                    {education.school}
                  </p>
                  <p className="text-gray-400 text-sm">
                    Coursework: AI, Machine Learning, Deep Learning, Data Structures & Algorithms, Database Systems, Software Engineering.
                  </p>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
