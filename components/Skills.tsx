"use client";

const groups = [
  {
    title: "Machine Learning",
    skills: ["Python", "PyTorch", "TensorFlow", "scikit-learn"],
  },
  {
    title: "Backend",
    skills: ["FastAPI", "REST APIs", "PostgreSQL", "Docker"],
  },
  {
    title: "Computer Vision",
    skills: ["OpenCV", "ResNet", "LSTM", "Remote Sensing"],
  },
  {
    title: "Tools",
    skills: ["Git", "Linux", "SQL", "GitHub"],
  },
];

export default function Skills() {
  return (
    <section className="max-w-6xl mx-auto px-8 py-28">

      <h2 className="text-5xl font-bold mb-14">
        Technical Skills
      </h2>

      <div className="grid md:grid-cols-2 gap-8">

        {groups.map((group) => (
          <div
            key={group.title}
            className="rounded-3xl bg-white/5 border border-white/10 p-8 hover:border-indigo-400/40 transition"
          >
            <h3 className="text-2xl font-semibold mb-6">
              {group.title}
            </h3>

            <div className="flex flex-wrap gap-3">

              {group.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full bg-indigo-500/10 border border-indigo-500/20 px-4 py-2 text-indigo-300"
                >
                  {skill}
                </span>
              ))}

            </div>

          </div>
        ))}

      </div>

    </section>
  );
}