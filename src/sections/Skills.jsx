const groups = {"Machine Learning": ["scikit-learn", "TensorFlow", "Keras", "PyTorch (basics)", "CNN", "RNN", "Feature Engineering", "Cross-Validation"], "NLP": ["Hugging Face Transformers", "BERT", "Text Classification", "Sentiment Analysis", "NER", "spaCy", "NLTK"], "Generative AI & LLMs": ["OpenAI API", "LangChain", "RAG", "Prompt Engineering", "Embeddings", "FAISS", "Fine-tuning (basics)"], "Data Science": ["Pandas", "NumPy", "Matplotlib", "Seaborn", "Jupyter", "Google Colab", "EDA"], "Tools & Development": ["Python", "C#", "SQL", "Dart", "Streamlit", "Flask", "FastAPI (basics)", "Git/GitHub", "Docker (learning)", ".NET", "Flutter"], "Intelligence & Analysis": ["OSINT", "GEOINT", "SOCMINT", "NLP Text Analysis"]}

const Skills = () => (
  <section id="skills" className="py-24 px-6">
    <div className="max-w-4xl mx-auto">
      <h2 className="text-3xl md:text-4xl font-semibold text-white mb-8">Skills</h2>
      <dl className="border-t border-neutral-800">
        {Object.entries(groups).map(([title, items]) => (
          <div key={title} className="grid md:grid-cols-3 gap-2 py-5 border-b border-neutral-800">
            <dt className="text-white font-medium">{title}</dt>
            <dd className="md:col-span-2 text-neutral-400">{items.join(', ')}</dd>
          </div>
        ))}
      </dl>
    </div>
  </section>
)

export default Skills
