"use client";

import React from "react";


const skills = [
  {
    name: "Next.js",
    icon: "fa-brands fa-nextjs",
    color: "#000000",
  },
  {
    name: "React",
    icon: "fa-brands fa-react",
    color: "#61DBFB",
  },
  {
    name: "TypeScript",
    icon: "fa-brands fa-js",
    color: "#3178C6",
  },
  {
    name: "Tailwind CSS",
    icon: "fa-solid fa-wind",
    color: "#38BDF8",
  },
  {
    name: "Bootstrap",
    icon: "fa-brands fa-bootstrap",
    color: "#7952B3",
  },
  {
    name: "JavaScript",
    icon: "fa-brands fa-js",
    color: "#F7DF1E",
  },
  {
    name: "HTML",
    icon: "fa-brands fa-html5",
    color: "#E34F26",
  },
  {
    name: "CSS",
    icon: "fa-brands fa-css3-alt",
    color: "#1572B6",
  },
  {
    name: "Git",
    icon: "fa-brands fa-git-alt",
    color: "#F05032",
  },
  {
    name: "Node.js",
    icon: "fa-brands fa-node-js",
    color: "#339933",
  },
];

export default function SkillsSection() {
  return (
    <section className="skills-section" id="skills">
      <div className="container">
        <div className="glow glow1"></div>
        <div className="glow glow2"></div>

        <h2 className="title">Skills & Technologies</h2>

        <p className="subtitle">
          The magical tools I use to bring <b>ideas to life</b>
        </p>

        <div className="skills-slider">
          <div className="slider-track">
            {[...skills, ...skills].map((skill, i) => (
              <div className="skill-item" key={i}>
                <div className="skill-logo">
                  <i
                    className={skill.icon}
                    style={{ color: skill.color }}
                  ></i>

                  <span>{skill.name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}