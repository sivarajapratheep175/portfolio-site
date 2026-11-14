const focusAreas = [
  {
    title: "Software & Web Development",
    description:
      "Building responsive web and cross-platform applications using JavaScript, TypeScript, React.js, React Native, Node.js, Express.js, and Firebase.",
  },
  {
    title: "Problem-Solving & Emerging Technologies",
    description:
      "Applying Computer Science fundamentals to practical challenges across IoT hardware prototyping, AI application integration, and cloud platforms.",
  },
  {
    title: "Visual Design & Digital Media",
    description:
      "Pairing engineering with UI design, editorial layout, and visual communication tools including Figma, Photoshop, Illustrator, and InDesign.",
  },
];

function About() {
  return (
    <section
      id="about"
      className="scroll-mt-16 border-y border-slate-200 bg-slate-50 py-16 sm:py-20"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <p className="text-sm font-semibold text-blue-600">About</p>
          <h2 className="mt-2 text-balance text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Focused on practical engineering and steady growth.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-slate-600">
            I am an undergraduate pursuing a BSc Computer Science General Degree
            at the University of Jaffna, building a foundation in programming,
            algorithms, databases, and software engineering.
          </p>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            Alongside university coursework and part-time editorial support work
            at Thamilkural Newspaper, I build web, mobile, and IoT prototypes to
            turn ideas into practical tools while actively exploring
            cybersecurity, networking, and product design.
          </p>
        </div>

        <div className="lg:col-span-7">
          <div className="divide-y divide-slate-200 border-t border-b border-slate-200 bg-white sm:rounded-xl sm:border">
            {focusAreas.map((area) => (
              <div key={area.title} className="p-5 sm:p-6">
                <h3 className="text-base font-semibold text-slate-900">
                  {area.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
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
