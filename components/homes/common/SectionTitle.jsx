export default function SectionTitle({ icon, children, className = "mb-20" }) {
  return (
    <div className={`mt-section-title-wrap ${className}`}>
      <h4 className="section-title pf-section-title">
        <span className="pf-section-icon">
          <i className={icon}></i>
        </span>
        {children}
      </h4>
    </div>
  );
}
