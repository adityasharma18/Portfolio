import { services } from "@/data/services";
import SectionTitle from "../common/SectionTitle";

export default function WhatIDo() {
  return (
    <div className="pf-what-i-do mb-50">
      <SectionTitle icon="fa-light fa-sparkles" className="mb-25">
        What I Do
      </SectionTitle>
      <div className="row g-4">
        {services.map((item) => (
          <div key={item.id} className="col-xl-3 col-md-6">
            <div className="pf-service-card">
              <span className="pf-service-icon">
                <i className={item.icon}></i>
              </span>
              <h5 className="pf-service-title">{item.title}</h5>
              <p className="pf-service-text">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
