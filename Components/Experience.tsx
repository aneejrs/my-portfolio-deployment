"use client";

import { motion } from "framer-motion";

const experiences = [
      {
    role: "React Developer Intern",
    company: "Wynxio Technologies",
    location: "Trivandrum, Kerala, India",
    period: "Sep 2025 – Present",
    description:
      "Developed responsive web applications using React.js, Next.js, TypeScript, and JavaScript. Built reusable UI components, integrated REST APIs, implemented CRUD operations and JWT-based authentication, and contributed to debugging, testing, and deployment.",
  },
  {
    role: "Relationship Manager",
    company: "Access Insurance Broking Pvt. Ltd.",
    location: "Kochi, Kerala, India",
    period: "Dec 2024 – Sep 2025",
    description:
      "Managed client relationships, understood customer requirements, coordinated business operations, and supported insurance-related processes while maintaining service quality and client satisfaction.",
  },
   {
    role: "Process Associate",
    company: "M Squared Software and Services",
    location: "Trivandrum, Kerala, India",
    period: "Jun 2022 – Oct 2022",
    description:
      "Handled medical billing, insurance claims processing, eligibility verification, payment posting, account reconciliation, and claims follow-up while maintaining accuracy and compliance with US healthcare processes.",
  },
  {
    role: "Data Processing Team Lead",
    company: "Standout IT Solutions",
    location: "Technopark, Trivandrum, Kerala, India",
    period: "Jan 2018 – Apr 2022",
    description:
      "Managed US-based data processing operations, maintained process accuracy, monitored SLA and TAT requirements, prepared operational reports, and supported team coordination and quality standards.",
  },
 
];

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">

        <div className="section-heading center">
          <p className="section-tag">EXPERIENCE</p>

          <h2>
            My professional{" "}
            <span className="gradient-text">
              journey.
            </span>
          </h2>

          <p>
            Experience across frontend development,
            business operations, data processing and
            client relationship management.
          </p>
        </div>

        <div className="timeline">

          {experiences.map((experience, index) => (
            <motion.div
              key={`${experience.company}-${experience.role}`}
              className="experience-item"
              initial={{
                opacity: 0,
                y: 35,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
                amount: 0.2,
              }}
              transition={{
                duration: 0.6,
                delay: index * 0.1,
              }}
            >

              <div className="timeline-dot"></div>

              <div className="experience-card">

                <div className="experience-header">

                  <div>
                    <h3>
                      {experience.role}
                    </h3>

                    <p className="company">
                      {experience.company}
                    </p>

                    <p className="company">
                      {experience.location}
                    </p>
                  </div>

                  <span>
                    {experience.period}
                  </span>

                </div>

                <p className="experience-text">
                  {experience.description}
                </p>

              </div>

            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}