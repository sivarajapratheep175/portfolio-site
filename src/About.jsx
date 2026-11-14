const focusAreas = [
  {
    title: "Software & Web Development",
    description:
      "Building maintainable web applications and interactive user interfaces using Java, JavaScript, React, HTML, CSS, MySQL, and Firebase.",
  },
  {
    title: "Artificial Intelligence & Problem-Solving",
    description:
      "Applying analytical thinking and practical AI integration to create accessible tools for agriculture, safety, and everyday workflows.",
  },
  {
    title: "Cybersecurity & Emerging Technologies",
    description:
      "Exploring secure software engineering practices, IoT hardware integration, and modern computing architectures as part of ongoing study.",
  },
];

function About() {
  return (
    <section
      id="about"
      className="scroll-mt-16 border-y border-slate-200 bg-slate-50 py-16 sm:py-20"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <p className="text-sm font-semibold text-blue-600">About</p>
          <h2 className="mt-2 text-balance text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Focused on practical engineering and continuous learning.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-slate-600">
            I am pursuing a BSc Computer Science General Degree at the
            University of Jaffna, where I build a strong foundation in
            programming, algorithms, and software design.
          </p>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            My work centers on software development, web development,
            problem-solving, and applied artificial intelligence, alongside an
            active interest in cybersecurity and emerging technologies. I prefer
            turning concepts into working prototypes that address tangible
            real-world needs.
          </p>
        </div>

        <div className="lg:col-span-7">
          <div className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white">
            {focusAreas.map((area) => (
              <div key={area.title} className="p-6">
                <h3 className="text-base font-semibold text-slate-900">
                  {area.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {area.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
