import { useEffect, useMemo, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ARCHIVE_PROJECTS, PROJECT_CATEGORIES, PROJECTS } from '../data/projects'
import ProjectPreview from './ProjectPreview'
import ProjectModal from './ProjectModal'
import './Projects.css'

gsap.registerPlugin(ScrollTrigger)

const Projects = () => {
    const sectionRef = useRef(null)
    const headerRef = useRef(null)
    const projectsRef = useRef(null)

    const [activeCategory, setActiveCategory] = useState('all')
    const [selectedProject, setSelectedProject] = useState(null)

    const categoryCounts = useMemo(() => {
        const counts = { all: PROJECTS.length }
        PROJECTS.forEach((p) => {
            counts[p.category] = (counts[p.category] || 0) + 1
        })
        return counts
    }, [])

    const filteredProjects = useMemo(() => {
        if (activeCategory === 'all') return PROJECTS
        return PROJECTS.filter((p) => p.category === activeCategory)
    }, [activeCategory])

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(
                headerRef.current,
                { y: 40, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.8,
                    scrollTrigger: {
                        trigger: headerRef.current,
                        start: 'top 85%',
                        toggleActions: 'play none none none'
                    }
                }
            )
        }, sectionRef)

        return () => ctx.revert()
    }, [])

    useEffect(() => {
        if (!projectsRef.current) return
        const ctx = gsap.context(() => {
            gsap.fromTo(
                projectsRef.current.children,
                { y: 32, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.5,
                    stagger: 0.06,
                    ease: 'power3.out',
                    clearProps: 'transform'
                }
            )
        }, projectsRef)

        return () => ctx.revert()
    }, [activeCategory])

    const getSpanClass = (project) => {
        if (activeCategory !== 'all') {
            if (filteredProjects.length === 1) return 'span-12'
            return filteredProjects.length <= 2 ? 'span-6' : 'span-4'
        }
        return `span-${project.span || 6}`
    }

    return (
        <section id="projects" className="projects section" ref={sectionRef}>
            <div className="container">
                <div className="projects-top" ref={headerRef}>
                    <div className="section-header-content">
                        <div className="section-label">Selected Work</div>
                        <h2 className="section-title">Products &amp; Platforms We&apos;ve Shipped</h2>
                        <p className="section-subtitle">
                            From restaurant ordering ecosystems and smart QR/NFC review suites to geo-verified
                            fitness PWAs and billing software — built end-to-end for real businesses.
                        </p>
                    </div>

                    <div className="projects-filters" role="tablist" aria-label="Filter projects by category">
                        {PROJECT_CATEGORIES.map((cat) => (
                            <button
                                key={cat.id}
                                type="button"
                                role="tab"
                                aria-selected={activeCategory === cat.id}
                                className={`filter-pill ${activeCategory === cat.id ? 'active' : ''}`}
                                onClick={() => setActiveCategory(cat.id)}
                            >
                                <span>{cat.label}</span>
                                <span className="filter-count">{categoryCounts[cat.id] || 0}</span>
                            </button>
                        ))}
                    </div>
                </div>

                <div
                    className={`projects-grid ${activeCategory !== 'all' ? 'is-filtered' : ''}`}
                    ref={projectsRef}
                >
                    {filteredProjects.map((project) => (
                        <article
                            key={project.id}
                            className={`project-card ${project.featured ? 'featured' : ''} ${getSpanClass(project)}`}
                            onClick={() => setSelectedProject(project)}
                            tabIndex={0}
                            role="button"
                            aria-label={`View case study for ${project.title}`}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === ' ') {
                                    e.preventDefault()
                                    setSelectedProject(project)
                                }
                            }}
                        >
                            <div className="project-image-wrapper">
                                <ProjectPreview project={project} />
                                <div className="project-overlay">
                                    <div className="project-overlay-actions">
                                        {project.url && (
                                            <a
                                                href={project.url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="project-link project-link-secondary"
                                                onClick={(e) => e.stopPropagation()}
                                            >
                                                Live Site
                                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                    <path d="M7 17L17 7M17 7H7M17 7V17" />
                                                </svg>
                                            </a>
                                        )}
                                        <span className="project-link">
                                            Case Study
                                            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                <circle cx="11" cy="11" r="8" />
                                                <line x1="21" y1="21" x2="16.65" y2="16.65" />
                                            </svg>
                                        </span>
                                    </div>
                                </div>
                            </div>

                            <div className="project-content">
                                <div className="project-meta-line">
                                    <span className="project-category">{project.categoryLabel}</span>
                                    <span className="project-location">{project.location}</span>
                                </div>
                                <h3 className="project-title">{project.title}</h3>
                                <p className="project-subtitle-line">{project.subtitle}</p>
                                <p className="project-description">{project.description}</p>
                                <div className="project-tags">
                                    {project.tags.slice(0, 4).map((tag, index) => (
                                        <span key={index} className="project-tag">{tag}</span>
                                    ))}
                                    {project.tags.length > 4 && (
                                        <span className="project-tag project-tag-more">+{project.tags.length - 4}</span>
                                    )}
                                </div>
                            </div>
                        </article>
                    ))}
                </div>

                {/* Earlier Client Launches Archive */}
                <div className="archive-strip">
                    <div className="archive-strip-header">
                        <span className="archive-kicker">Earlier Agency Launches</span>
                        <p>Live web experiences delivered across corporate, travel, education &amp; hospitality</p>
                    </div>
                    <div className="archive-grid">
                        {ARCHIVE_PROJECTS.map((item) => (
                            <a
                                key={item.title}
                                href={item.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="archive-chip"
                            >
                                <div className="archive-chip-text">
                                    <strong>{item.title}</strong>
                                    <span>{item.category}</span>
                                </div>
                                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M7 17L17 7M17 7H7M17 7V17" />
                                </svg>
                            </a>
                        ))}
                    </div>
                </div>
            </div>

            <ProjectModal
                project={selectedProject}
                onClose={() => setSelectedProject(null)}
            />
        </section>
    )
}

export default Projects
