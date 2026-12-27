import { useEffect } from 'react'
import ProjectPreview from './ProjectPreview'
import './ProjectModal.css'

const ProjectModal = ({ project, onClose }) => {
    useEffect(() => {
        if (!project) return

        const handleKeyDown = (e) => {
            if (e.key === 'Escape') onClose()
        }

        const prevOverflow = document.body.style.overflow
        document.body.style.overflow = 'hidden'
        window.addEventListener('keydown', handleKeyDown)

        return () => {
            document.body.style.overflow = prevOverflow
            window.removeEventListener('keydown', handleKeyDown)
        }
    }, [project, onClose])

    if (!project) return null

    const whatsappHref = `https://wa.me/916205708606?text=${encodeURIComponent(
        `Hi Ignius Studios! I'd love to build something similar to ${project.title} (${project.subtitle}).`
    )}`

    return (
        <div
            className="pm-backdrop"
            role="dialog"
            aria-modal="true"
            aria-labelledby="pm-modal-title"
            onClick={onClose}
        >
            <div className="pm-modal" onClick={(e) => e.stopPropagation()}>
                <button
                    type="button"
                    className="pm-close"
                    onClick={onClose}
                    aria-label="Close project details"
                >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <line x1="18" y1="6" x2="6" y2="18" />
                        <line x1="6" y1="6" x2="18" y2="18" />
                    </svg>
                </button>

                <div className="pm-hero">
                    <ProjectPreview project={project} enlarged />
                </div>

                <div className="pm-body">
                    <div className="pm-meta-row">
                        <span className="pm-badge">{project.categoryLabel}</span>
                        <span className="pm-meta-text">{project.location}</span>
                        <span className="pm-meta-dot">•</span>
                        <span className="pm-meta-text">{project.year}</span>
                    </div>

                    <h3 id="pm-modal-title" className="pm-title">{project.title}</h3>
                    <p className="pm-subtitle">{project.subtitle}</p>
                    <p className="pm-description">{project.description}</p>

                    <div className="pm-columns">
                        <div className="pm-block">
                            <h4>The Challenge</h4>
                            <p>{project.challenge}</p>
                        </div>
                        <div className="pm-block">
                            <h4>Our Solution</h4>
                            <p>{project.solution}</p>
                        </div>
                    </div>

                    <div className="pm-section">
                        <h4>Key Capabilities &amp; Architecture</h4>
                        <ul className="pm-highlights">
                            {project.highlights.map((item, idx) => (
                                <li key={idx}>
                                    <span className="pm-check">✓</span>
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="pm-section">
                        <h4>Deliverables &amp; Stack</h4>
                        <div className="pm-tags-wrap">
                            {project.deliverables.map((item, idx) => (
                                <span key={`del-${idx}`} className="pm-deliverable-pill">{item}</span>
                            ))}
                            {project.tags.map((tag, idx) => (
                                <span key={`tag-${idx}`} className="pm-stack-pill">{tag}</span>
                            ))}
                        </div>
                    </div>

                    <div className="pm-actions">
                        {project.url && (
                            <a
                                href={project.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn btn-accent"
                            >
                                {project.urlLabel || 'Visit Live Site'} ↗
                            </a>
                        )}
                        {project.secondaryUrl && (
                            <a
                                href={project.secondaryUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn btn-primary"
                            >
                                {project.secondaryLabel || 'Open Companion App'} ↗
                            </a>
                        )}
                        <a
                            href={whatsappHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`btn ${project.url ? 'btn-secondary' : 'btn-accent'}`}
                        >
                            Request Similar Build on WhatsApp
                        </a>
                        <button
                            type="button"
                            className="btn btn-secondary"
                            onClick={() => {
                                onClose()
                                const el = document.getElementById('contact')
                                if (el) el.scrollIntoView({ behavior: 'smooth' })
                            }}
                        >
                            Send Inquiry
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ProjectModal
