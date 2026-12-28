// Apni nayi certification yahan add karein
const certifications = [{"name": "Cybersecurity", "issuer": "NAVTTC"}, {"name": "Machine Learning with Python", "issuer": "Simplilearn"}, {"name": "Deep Learning with TensorFlow", "issuer": "Simplilearn"}, {"name": "Natural Language Processing (NLP)", "issuer": "Simplilearn"}, {"name": "Python for Data Science", "issuer": "Simplilearn"}]

const Certifications = () => (
  <section id="certifications" className="px-6 py-24">
    <div className="max-w-4xl mx-auto">
      <h2 className="text-3xl md:text-4xl font-semibold text-white mb-8">Certifications</h2>
      <ul className="border-t border-neutral-800">
        {certifications.map((c) => (
          <li key={c.name} className="flex flex-wrap justify-between gap-2 py-5 border-b border-neutral-800">
            <span className="text-white font-medium">{c.name}</span>
            <span className="text-neutral-400">{c.issuer}</span>
          </li>
        ))}
      </ul>
    </div>
  </section>
)

export default Certifications
