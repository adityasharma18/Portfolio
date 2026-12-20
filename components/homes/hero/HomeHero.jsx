import { profileInfo } from "@/data/profileInfo";
import { socialMediaData } from "@/data/socials";
import Image from "next/image";
import Link from "next/link";
import WhatIDo from "../services/WhatIDo";
import FeaturedProjects from "../projects/FeaturedProjects";

export default function HomeHero() {
  return (
    <div className="mt-page-wrap pt-60 pl-80 pr-80 pf-home">
      <div className="pf-hero mb-60">
        <div className="row align-items-center">
          <div className="col-lg-5 col-md-12">
            <div className="pf-hero-photo">
              <Image
                width={800}
                height={1000}
                quality={90}
                priority
                sizes="(max-width: 991px) 300px, 400px"
                src={profileInfo.imagePortrait}
                alt={profileInfo.name}
              />
            </div>
          </div>

          <div className="col-lg-7 col-md-12">
            <div className="pf-hero-content">
              <span className="pf-eyebrow">
                <span className="pf-status-dot"></span> Hello, I&apos;m
              </span>
              <h1 className="pf-hero-name">{profileInfo.name}</h1>
              <p className="pf-hero-role">{profileInfo.title}</p>
              <p className="pf-hero-text">{profileInfo.summary}</p>

              <div className="pf-stats">
                {profileInfo.stats.map((stat) => (
                  <div key={stat.label} className="pf-stat">
                    <span className="pf-stat-value">{stat.value}</span>
                    <span className="pf-stat-label">{stat.label}</span>
                  </div>
                ))}
              </div>

              <div className="pf-hero-actions">
                <a className="btn-2 circle" href={profileInfo.resumeHref} download>
                  <span className="icon">
                    <i className="fa-regular fa-download"></i>
                  </span>
                  Download Resume
                </a>
                <Link className="pf-btn-outline" href="/contact">
                  <i className="fa-regular fa-paper-plane"></i> Contact Me
                </Link>
              </div>

              <ul className="pf-socials">
                {socialMediaData.map((item) => (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      aria-label={item.label}
                      target={item.href.startsWith("http") ? "_blank" : undefined}
                      rel="noopener noreferrer"
                      style={{ color: item.color }}
                    >
                      <i className={item.className}></i>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      <WhatIDo />
      <FeaturedProjects />

      <div className="footer-copyright text-center pt-25 pb-25">
        <span>
          © {new Date().getFullYear()} All Rights Reserved by Aditya Sharma.
        </span>
      </div>
    </div>
  );
}
