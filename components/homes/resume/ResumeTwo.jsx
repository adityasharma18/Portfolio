import { education } from "@/data/education";
import { experiences, Projects } from "@/data/projects";
import { technicalSkills } from "@/data/skills";
import Image from "next/image";
import React from "react";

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
const linkStyle = { textDecoration: "underline", marginRight: "16px" };

function SectionTitle({ icon, width, height, children }) {
  return (
    <div className="mt-section-title-wrap mb-20">
      <h4 className="section-title">
        <Image width={width} height={height} src={icon} alt="" />
        {children}
      </h4>
    </div>
  );
}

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
                <SectionTitle
                  icon="/assets/img/icon/exper-icon-2.png"
                  width={30}
                  height={27}
                >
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
                <SectionTitle
                  icon="/assets/img/icon/exper-icon-2.png"
                  width={30}
                  height={27}
                >
                  Projects
                </SectionTitle>
              </div>
              {Projects.map((elm) => (
                <div key={elm.id} className="col-lg-6 mb-50">
                  <div
                    className={`mt-card-item ${elm.bgClass}`}
                    style={{ height: "100%" }}
                  >
                    <span className="card-subtitle">{elm.stack}</span>
                    <h6 className="card-title">{elm.title}</h6>
                    <p className="card-text" style={{ marginTop: "8px" }}>
                      <a
                        href={elm.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={linkStyle}
                      >
                        <i className="fa-brands fa-github"></i> GitHub
                      </a>
                      <a
                        href={elm.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={linkStyle}
                      >
                        <i className="fa-regular fa-arrow-up-right-from-square"></i>{" "}
                        Live Demo
                      </a>
                    </p>
                    <Bullets points={elm.points} />
                  </div>
                </div>
              ))}
            </div>

            {/* Education + Skills */}
            <div className="row">
              <div className="col-xl-6 col-lg-6 col-md-12">
                <SectionTitle
                  icon="/assets/img/icon/edu-icon-2.png"
                  width={38}
                  height={23}
                >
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
                <div className="mt-section-title-wrap mb-20">
                  <h4 className="section-title">Technical Skills</h4>
                </div>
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
