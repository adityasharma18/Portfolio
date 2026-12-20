import { education } from "@/data/education";
import { experiences, Projects } from "@/data/projects";
import { technicalSkills } from "@/data/skills";
import React from "react";
import SectionTitle from "../common/SectionTitle";

const bulletListStyle = {
  listStyleType: "disc",
  paddingLeft: "20px",
  marginTop: "12px",
  marginBottom: 0,
};
const bulletItemStyle = {
  listStyleType: "disc",
  fontSize: "15px",
  lineHeight: 1.6,
  marginBottom: "6px",
};

function Bullets({ points }) {
  return (
    <ul style={bulletListStyle}>
      {points.map((point, i) => (
        <li key={i} style={bulletItemStyle}>
          {point}
        </li>
      ))}
    </ul>
  );
}

export default function ResumeTwo() {
  return (
    <div className="mt-page-area z-index-3">
      <div className="container">
        <div className="mt-page-wrap pt-60 pl-80 pr-80">
          <div className="page-tilte-2-wrap">
            <div className="row">
              <div className="col-12">
                <div className="mt-page-title-wrap mb-40">
                  <h2 className="page-title">Resume</h2>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-resume-2">
            {/* Experience */}
            <div className="row">
              <div className="col-12">
                <SectionTitle icon="fa-light fa-briefcase">
                  Experience
                </SectionTitle>
                <div className="mt-card-wrap mb-50">
                  {experiences.map((elm, i) => (
                    <div
                      key={elm.id}
                      className={`mt-card-item ${elm.bgClass} ${
                        i + 1 != experiences.length ? "mb-20" : ""
                      }`}
                    >
                      <span className="card-subtitle">{elm.session}</span>
                      <h6 className="card-title">
                        {elm.role} <span>- {elm.company}</span>
                      </h6>
                      <Bullets points={elm.points} />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Projects */}
            <div className="row">
              <div className="col-12">
                <SectionTitle icon="fa-light fa-laptop-code">
                  Projects
                </SectionTitle>
              </div>
              {Projects.map((elm) => (
                <div key={elm.id} className="col-lg-6 mb-30">
                  <div
                    className={`mt-card-item ${elm.bgClass}`}
                    style={{ height: "100%" }}
                  >
                    <span className="card-subtitle">{elm.stack}</span>
                    <h6 className="card-title">{elm.title}</h6>
                    <div className="pf-project-links" style={{ marginTop: "10px" }}>
                      <a href={elm.github} target="_blank" rel="noopener noreferrer">
                        <i className="fa-brands fa-github"></i> GitHub
                      </a>
                      {elm.demo && (
                        <a href={elm.demo} target="_blank" rel="noopener noreferrer">
                          <i className="fa-regular fa-arrow-up-right-from-square"></i> Live Demo
                        </a>
                      )}
                    </div>
                    <Bullets points={elm.points} />
                  </div>
                </div>
              ))}
            </div>

            {/* Education + Skills */}
            <div className="row">
              <div className="col-xl-6 col-lg-6 col-md-12">
                <SectionTitle icon="fa-light fa-graduation-cap">
                  Education
                </SectionTitle>
                <div className="mt-card-wrap mb-50">
                  {education.map((elm, i) => (
                    <div
                      key={elm.id}
                      className={`mt-card-item ${elm.bgClass} ${
                        i + 1 != education.length ? "mb-20" : ""
                      }`}
                    >
                      <span className="card-subtitle">{elm.session}</span>
                      <h6 className="card-title">
                        {elm.cardTitle} <span>- {elm.cardSubtitleSecondary}</span>
                      </h6>
                      <p className="card-text">{elm.location}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="col-xl-6 col-lg-6 col-md-12">
                <SectionTitle icon="fa-light fa-microchip">
                  Technical Skills
                </SectionTitle>
                <div className="knowledeges-item-wrap mb-50">
                  {technicalSkills.map((group) => (
                    <div key={group.category} style={{ marginBottom: "10px" }}>
                      <h6
                        className="card-title"
                        style={{ fontSize: "16px", marginBottom: "8px" }}
                      >
                        {group.category}
                      </h6>
                      {group.items.map((item) => (
                        <span
                          key={item}
                          className="gk-item"
                          style={{ marginBottom: "10px", padding: "4px 14px" }}
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="footer-copyright text-center pt-25 pb-25">
            <span>
              © {new Date().getFullYear()} All Rights Reserved by Aditya Sharma.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
