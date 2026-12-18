import { useState } from "react";
import { motion } from "framer-motion";
import { projects, inProgressProject } from "../data/projects";
import { useLanguage } from "../context/languageContext";
import {
  SiReact,
  SiTailwindcss,
  SiFramer,
  SiReactrouter,
  SiFlutter,
  SiVite,
  SiTypescript,
} from "react-icons/si";
import { TbBrandReactNative } from "react-icons/tb";

const techIcons = {
  React: SiReact,
  "Tailwind CSS": SiTailwindcss,
  "Framer Motion": SiFramer,
  "React Router": SiReactrouter,
  Flutter: SiFlutter,
  Vite: SiVite,
  "React Hook Form": TbBrandReactNative,
  TypeScript: SiTypescript,
};

function ProjectCard({ project, index, demoLabel, lang }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative overflow-hidden"
      style={{
        background: "#111111",
        border: "1px solid #1A1A2E",
        transition: "border-color 0.3s",
      }}
      onMouseEnter2={() => {}}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          border: hovered ? "1px solid #5B21B6" : "1px solid #1A1A2E",
          transition: "border-color 0.3s",
          zIndex: 10,
        }}
      />

      <div className="aspect-[16/9] overflow-hidden relative">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover"
          style={{
            transform: hovered ? "scale(1.05)" : "scale(1)",
            transition: "transform 0.7s",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(to bottom, rgba(0,0,0,0.1) 0%, ${project.color} 100%)`,
            opacity: hovered ? 0.95 : 0.7,
            transition: "opacity 0.3s",
          }}
        />
        <div
          className="absolute inset-0 flex items-center justify-center gap-4"
          style={{ opacity: hovered ? 1 : 0, transition: "opacity 0.3s" }}
        >
          <a
            href={project.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 text-xs tracking-widest uppercase"
            style={{ background: "#5B21B6", color: "#F5F0E8" }}
          >
            {demoLabel || "Ver demo"}
          </a>
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 text-xs tracking-widest uppercase"
            style={{ border: "1px solid #A78BFA", color: "#A78BFA" }}
          >
            GitHub
          </a>
        </div>
        <div
          className="absolute top-3 left-3 px-2 py-1 text-xs tracking-widest uppercase"
          style={{ background: "rgba(91,33,182,0.8)", color: "#F5F0E8" }}
        >
          {typeof project.category === "object"
            ? project.category[lang]
            : project.category}
        </div>
      </div>

      <div className="p-6">
        <div className="flex justify-between items-start mb-3">
          <h3
            className="font-serif text-2xl font-bold"
            style={{ color: "#F5F0E8" }}
          >
            {project.title}
          </h3>
          <span
            className="font-serif text-3xl font-bold"
            style={{ color: "#1A1A2E" }}
          >
            0{project.id}
          </span>
        </div>
        <p
          className="text-sm leading-relaxed mb-6"
          style={{ color: "#6B6B7B" }}
        >
          {typeof project.description === "object"
            ? project.description[lang]
            : project.description}
        </p>
        <div
          className="flex flex-wrap gap-2 pt-4"
          style={{ borderTop: "1px solid #1A1A2E" }}
        >
          {project.techs.map((tech) => {
            const Icon = techIcons[tech];
            return (
              <div
                key={tech}
                className="flex items-center gap-1.5 text-xs px-3 py-1.5"
                style={{
                  background: "rgba(91,33,182,0.08)",
                  border: "1px solid #1A1A2E",
                  color: "#6B6B7B",
                }}
              >
                {Icon && <Icon size={12} style={{ color: "#A78BFA" }} />}
                {tech}
              </div>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}

// Tarjeta destacada para el proyecto en desarrollo (Pura Cantera).
// Va aparte de la grilla para no romper el layout de 3 columnas.
// El "visual" es una cancha dibujada con CSS, así no depende de ninguna imagen.
function InProgressCard({ project, proj, lang }) {
  const [hovered, setHovered] = useState(false);
  const pick = (v) =>
    typeof v === "object" && !Array.isArray(v) ? v[lang] : v;

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative overflow-hidden mt-6 grid grid-cols-1 lg:grid-cols-5"
      style={{ background: "#111111" }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          border: hovered ? "1px solid #5B21B6" : "1px solid #1A1A2E",
          transition: "border-color 0.3s",
          zIndex: 10,
        }}
      />

      {/* Visual: cancha con líneas en CSS */}
      <div
        className="relative lg:col-span-2 min-h-[220px] overflow-hidden"
        style={{
          background:
            "repeating-linear-gradient(90deg, #0B1A10 0 40px, #0E2014 40px 80px)",
        }}
      >
        <div
          className="absolute inset-6"
          style={{ border: "1px solid rgba(245,240,232,0.15)" }}
        />
        <div
          className="absolute top-6 bottom-6 left-1/2 w-px"
          style={{ background: "rgba(245,240,232,0.15)" }}
        />
        <div
          className="absolute top-1/2 left-1/2 w-24 h-24 rounded-full"
          style={{
            border: "1px solid rgba(245,240,232,0.15)",
            transform: `translate(-50%, -50%) scale(${hovered ? 1.08 : 1})`,
            transition: "transform 0.7s",
          }}
        />
        <div className="absolute inset-0 flex items-center justify-center">
          {project.logo ? (
            <img
              src={project.logo}
              alt={project.title}
              className="h-[75%] max-h-56 w-auto object-contain"
              style={{
                filter: "drop-shadow(0 0 24px rgba(201,162,77,0.25))",
                transform: hovered ? "scale(1.05)" : "scale(1)",
                transition: "transform 0.7s",
              }}
            />
          ) : (
            <span
              className="font-serif text-4xl font-bold tracking-wide"
              style={{ color: "#F5F0E8" }}
            >
              {project.title}
            </span>
          )}
        </div>
        <div
          className="absolute top-3 left-3 px-2 py-1 text-xs tracking-widest uppercase flex items-center gap-2"
          style={{ background: "rgba(91,33,182,0.8)", color: "#F5F0E8" }}
        >
          <motion.span
            className="w-1.5 h-1.5 rounded-full"
            style={{ background: "#A78BFA" }}
            animate={{ opacity: [1, 0.2, 1] }}
            transition={{ duration: 1.6, repeat: Infinity }}
          />
          {pick(project.category)}
        </div>
      </div>

      {/* Contenido */}
      <div className="p-6 lg:p-8 lg:col-span-3 flex flex-col">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-6 h-px" style={{ background: "#5B21B6" }} />
          <p
            className="text-xs tracking-[.3em] uppercase"
            style={{ color: "#A78BFA" }}
          >
            {proj.buildingTag || "Ahora mismo estoy construyendo"}
          </p>
        </div>
        <p
          className="text-sm leading-relaxed mb-4"
          style={{ color: "#6B6B7B" }}
        >
          {pick(project.description)}
        </p>
        <ul className="mb-6 space-y-1">
          {(project.highlights?.[lang] || []).map((h) => (
            <li
              key={h}
              className="text-xs flex items-center gap-2"
              style={{ color: "#F5F0E8" }}
            >
              <span style={{ color: "#A78BFA" }}>▸</span>
              {h}
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap items-center gap-4 mb-6">
          <a
            href={project.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 text-xs tracking-widest uppercase"
            style={{ background: "#5B21B6", color: "#F5F0E8" }}
          >
            {proj.play || "Jugar ahora"} →
          </a>
          <span
            className="text-xs tracking-widest uppercase"
            style={{ color: "#6B6B7B" }}
          >
            {proj.privateCode || "Código privado"}
          </span>
        </div>

        <div
          className="flex flex-wrap gap-2 pt-4 mt-auto"
          style={{ borderTop: "1px solid #1A1A2E" }}
        >
          {project.techs.map((tech) => {
            const Icon = techIcons[tech];
            return (
              <div
                key={tech}
                className="flex items-center gap-1.5 text-xs px-3 py-1.5"
                style={{
                  background: "rgba(91,33,182,0.08)",
                  border: "1px solid #1A1A2E",
                  color: "#6B6B7B",
                }}
              >
                {Icon && <Icon size={12} style={{ color: "#A78BFA" }} />}
                {tech}
              </div>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}

function Projects() {
  const { t, lang } = useLanguage();
  const proj = t?.projects || {};

  return (
    <section id="projects" className="py-28 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-px" style={{ background: "#5B21B6" }} />
            <p
              className="text-xs tracking-[.4em] uppercase"
              style={{ color: "#A78BFA" }}
            >
              {proj.tag || "Mi trabajo"}
            </p>
          </div>
          <h2
            className="font-serif text-5xl font-bold"
            style={{ color: "#F5F0E8" }}
          >
            {proj.title || "Proyectos"}
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={i}
              demoLabel={proj.demo}
              lang={lang}
            />
          ))}
        </div>

        {inProgressProject && (
          <InProgressCard project={inProgressProject} proj={proj} lang={lang} />
        )}
      </div>
    </section>
  );
}

export default Projects;
