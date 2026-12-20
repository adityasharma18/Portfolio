import Image from "next/image";
import { contactItems } from "@/data/contact";
import ContactForm from "./ContactForm";
import CopyCard from "./CopyCard";

export default function ContactTwo() {
  return (
    <div className="mt-page-area z-index-3">
      <div className="container">
        <div className="mt-page-wrap pt-60 pl-80 pr-80">
          <div className="page-tilte-2-wrap">
            <div className="row">
              <div className="col-12">
                <div className="mt-page-title-wrap mb-40">
                  <h1 className="page-title">Contact</h1>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-contact-2-wrap">
            <div className="row">
              <div className="col-xl-4 col-lg-12">
                <div className="mt-contact-2-item-wrap mb-60">
                  <div className="row">
                    {contactItems.map((elm) => {
                      const card = (
                        <div className={`mt-contact-item ${elm.bgColor} mb-30`}>
                          <div className="icon">
                            <Image width={40} height={40} src={elm.iconSrc} alt={elm.title} />
                          </div>
                          <div className="text">
                            <h5 className="title">{elm.title}:</h5>
                            {elm.content.map((line) => (
                              <span key={line}>{line}</span>
                            ))}
                          </div>
                        </div>
                      );
                      return (
                        <div key={elm.id} className="col-xl-12 col-lg-4 col-md-6">
                          {elm.copy ? (
                            <CopyCard text={elm.copy} label={elm.title}>
                              {card}
                            </CopyCard>
                          ) : elm.href ? (
                            <a href={elm.href} className="pf-contact-link">
                              {card}
                            </a>
                          ) : (
                            card
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="col-xl-8 col-lg-12">
                <div className="contact-area pf-contact-area mb-60">
                  <p className="pf-contact-eyebrow">Let&apos;s work together</p>
                  <h2 className="pf-contact-heading">
                    Open to AI/ML roles, collaborations and freelance projects.
                  </h2>
                  <p className="pf-contact-sub">
                    Send me a message and I&apos;ll get back to you as soon as I can.
                  </p>
                  <ContactForm />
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
