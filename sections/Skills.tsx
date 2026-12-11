"use client";

import { useState } from "react";
import type { LucideIcon } from "lucide-react";
import { Code2, Paintbrush, Database, Layout, Cpu } from "lucide-react";
import {
  FaReact,
  FaNodeJs,
  FaGitAlt,
  FaCubes,
  FaGithub,
} from "react-icons/fa";
import {
  SiJavascript,
  SiTypescript,
  SiTailwindcss,
  SiMongodb,
  SiWebpack,
  SiRedux,
  SiVercel,
  SiVite,
  SiExpress,
  SiMysql,
  SiMaterialdesign,
  SiPostman,
  SiNetlify,
  SiRender,
  SiNextdotjs,
  SiPrisma,
} from "react-icons/si";
import { TbBrandVscode } from "react-icons/tb";
import { BsFileEarmarkCode, BsGrid1X2 } from "react-icons/bs";
import { MdAnimation } from "react-icons/md";
import type { IconType } from "react-icons";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import IconCloudDemo from "@/components/globe";
import { FloatShapes } from "@/components/MotionGraphics";
import type { ReactNode } from "react";

interface Skill {
  name: string;
  icon: ReactNode;
}

interface Category {
  icon: LucideIcon;
  title: string;
  color: string;
  skills: Skill[];
}

function SkillRow({
  index,
  icon: Icon,
  title,
  skills,
  color,
}: {
  index: number;
  icon: LucideIcon;
  title: string;
  skills: Skill[];
  color: string;
}) {
  return (
    <Reveal delay={index * 0.05}>
      <article className="group relative border-b app-border transition-colors duration-500 first:border-t hover:bg-[var(--glow)]">
        <span
          className="absolute left-0 top-0 h-full w-[3px] origin-top scale-y-0 transition-transform duration-500 group-hover:scale-y-100"
          style={{ background: "var(--accent)" }}
        />
        <div className="grid gap-6 px-2 py-8 sm:grid-cols-[3rem_1fr_auto] sm:items-center sm:px-6 md:py-10">
          <span className="font-mono text-sm app-faint transition-colors duration-300 group-hover:text-[var(--accent)]">
            {String(index + 1).padStart(2, "0")}
          </span>
          <div className="flex items-center gap-4">
            <span
              className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border app-border app-surface-2 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3 ${color}`}
            >
              <Icon className="h-5 w-5" />
            </span>
            <div>
              <h3 className="font-display text-xl font-bold app-text transition-all duration-300 group-hover:translate-x-1 sm:text-2xl">
                {title}
              </h3>
              <p className="mt-0.5 font-mono text-[11px] uppercase tracking-[0.2em] app-faint">
                {skills.length} technologies
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2 sm:justify-end sm:pl-8">
            {skills.map((skill, i) => (
              <span
                key={i}
                className="group/badge flex items-center gap-1.5 rounded-full border app-border app-surface px-3 py-1.5 text-xs font-medium app-text transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--accent)]"
                title={skill.name}
              >
                <span className="transition-transform duration-300 group-hover/badge:scale-125">
                  {skill.icon}
                </span>
                <span className="hidden xl:inline">{skill.name}</span>
              </span>
            ))}
          </div>
        </div>
      </article>
    </Reveal>
  );
}

const skillCategories: Category[] = [
  {
    icon: Code2,
    title: "Frontend Development",
    color: "text-blue-400",
    skills: [
      { name: "React", icon: <FaReact className="w-4 h-4 text-[#61DAFB]" /> },
      {
        name: "Next.js",
        icon: <SiNextdotjs className="w-4 h-4 text-white" />,
      },
      {
        name: "JavaScript",
        icon: <SiJavascript className="w-4 h-4 text-[#F7DF1E]" />,
      },
      {
        name: "TypeScript",
        icon: <SiTypescript className="w-4 h-4 text-[#3178C6]" />,
      },
      {
        name: "Tailwind CSS",
        icon: <SiTailwindcss className="w-4 h-4 text-[#38B2AC]" />,
      },
      {
        name: "HTML5",
        icon: <BsFileEarmarkCode className="w-4 h-4 text-[#E34F26]" />,
      },
      {
        name: "CSS3",
        icon: <BsFileEarmarkCode className="w-4 h-4 text-[#1572B6]" />,
      },
    ],
  },
  {
    icon: Database,
    title: "Backend Development",
    color: "text-green-400",
    skills: [
      { name: "Node.js", icon: <FaNodeJs className="w-4 h-4 text-[#339933]" /> },
      { name: "Express.js", icon: <SiExpress className="w-4 h-4 text-[#000000] dark:text-white" /> },
      { name: "MongoDB", icon: <SiMongodb className="w-4 h-4 text-[#47A248]" /> },
      { name: "MySQL", icon: <SiMysql className="w-4 h-4 text-[#4479A1]" /> },
      { name: "REST APIs", icon: <BsGrid1X2 className="w-4 h-4 text-[#FF6C37]" /> },
      { name: "Prisma", icon: <SiPrisma className="w-4 h-4 text-[#2D3748] dark:text-white" /> },
    ],
  },
  {
    icon: Layout,
    title: "UI/UX Design",
    color: "text-purple-400",
    skills: [
      {
        name: "Responsive Design",
        icon: <Layout className="w-4 h-4 text-[#38B2AC]" />,
      },
      {
        name: "Wireframing",
        icon: <BsGrid1X2 className="w-4 h-4 text-[#9CA3AF]" />,
      },
      {
        name: "Prototyping",
        icon: <MdAnimation className="w-4 h-4 text-[#F59E0B]" />,
      },
      {
        name: "TailwindCSS",
        icon: <SiTailwindcss className="w-4 h-4 text-[#38B2AC]" />,
      },
      {
        name: "Material UI",
        icon: <SiMaterialdesign className="w-4 h-4 text-[#0081CB]" />,
      },
      {
        name: "shadcn/ui",
        icon: <FaCubes className="w-4 h-4 text-[#61DAFB]" />,
      },
    ],
  },
  {
    icon: Cpu,
    title: "Tools & Technologies",
    color: "text-pink-400",
    skills: [
      { name: "VS Code", icon: <TbBrandVscode className="w-4 h-4 text-[#007ACC]" /> },
      { name: "Git", icon: <FaGitAlt className="w-4 h-4 text-[#F05032]" /> },
      { name: "GitHub", icon: <FaGithub className="w-4 h-4 text-[#181717] dark:text-white" /> },
      { name: "Postman", icon: <SiPostman className="w-4 h-4 text-[#FF6C37]" /> },
      { name: "Webpack", icon: <SiWebpack className="w-4 h-4 text-[#8DD6F9]" /> },
      { name: "Redux", icon: <SiRedux className="w-4 h-4 text-[#764ABC]" /> },
      { name: "Vercel", icon: <SiVercel className="w-4 h-4 text-white" /> },
      { name: "Vite", icon: <SiVite className="w-4 h-4 text-[#646CFF]" /> },
      { name: "Netlify", icon: <SiNetlify className="w-4 h-4 text-[#00C7B7]" /> },
      { name: "Render", icon: <SiRender className="w-4 h-4 text-[#00BFFF]" /> },
    ],
  },
  {
    icon: Paintbrush,
    title: "Creative Skills",
    color: "text-yellow-400",
    skills: [
      { name: "UI Animation", icon: <MdAnimation className="w-4 h-4 text-[#FF4081]" /> },
      { name: "SVG Animation", icon: <MdAnimation className="w-4 h-4 text-[#00C853]" /> },
      { name: "3D Modeling", icon: <Cpu className="w-4 h-4 text-[#7C4DFF]" /> },
      { name: "Motion Graphics", icon: <MdAnimation className="w-4 h-4 text-[#FF6D00]" /> },
    ],
  },
  {
    icon: Cpu,
    title: "3D & Creative Development",
    color: "text-violet-400",
    skills: [
      { name: "Three.js", icon: <FaCubes className="w-4 h-4 text-[#000000] dark:text-white" /> },
      { name: "React Three Fiber", icon: <FaReact className="w-4 h-4 text-[#61DAFB]" /> },
      { name: "WebGL", icon: <BsGrid1X2 className="w-4 h-4 text-[#FF6C37]" /> },
      { name: "GSAP", icon: <MdAnimation className="w-4 h-4 text-[#88CE02]" /> },
      { name: "Blender", icon: <Paintbrush className="w-4 h-4 text-[#EA7600]" /> },
    ],
  },
];

export default function Skills() {
  return (
    <section id="stack" className="section-bg-alt relative min-h-screen py-24 md:py-32">
      <div className="absolute inset-0 bg-grid-faint opacity-60 pointer-events-none" />
      <FloatShapes />

      <div className="container mx-auto px-4 relative z-10">
        <SectionHeading
          index="02"
          eyebrow="Chapter 03"
          title={
            <>
              The Tools <span className="text-gradient">Behind</span>{" "}
              <span className="text-outline">The Experience.</span>
            </>
          }
          description="A toolkit refined across frontend, backend, and everything in between."
        />
        <div className="flex justify-center items-center mb-14">
          <IconCloudDemo />
        </div>
        <div className="mx-auto max-w-5xl border-x app-border">
          {skillCategories.map((category, index) => (
            <SkillRow
              key={index}
              index={index}
              icon={category.icon}
              title={category.title}
              skills={category.skills}
              color={category.color}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
