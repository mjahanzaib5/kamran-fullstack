export default function ProjectCard({ project, className = "", ...rest }) {
  return (
    <article className={`card ${className}`.trim()} {...rest}>
      <div className="card-thumb">
        <img src={project.thumbnail} alt={`${project.name} thumbnail`} loading="lazy" />
      </div>
      <div className="card-body">
        {project.labels?.length > 0 && (
          <ul className="card-labels">
            {project.labels.map((label) => (
              <li key={`${project.name}-${label}`} className="card-label">
                {label}
              </li>
            ))}
          </ul>
        )}
        <h3 className="card-title">{project.name}</h3>
        <p className="card-text">{project.details}</p>
        {project.url ? (
          <a
            className="btn btn-sm"
            href={project.url}
            target="_blank"
            rel="noreferrer noopener"
          >
            View Project ↗
          </a>
        ) : (
          <button type="button" className="btn btn-sm btn-disabled" disabled>
            View Project
          </button>
        )}
      </div>
    </article>
  );
}
