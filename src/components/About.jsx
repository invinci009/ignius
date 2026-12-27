import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './About.css'

gsap.registerPlugin(ScrollTrigger)

const About = () => {
    const sectionRef = useRef(null)
    const contentRef = useRef(null)
    const servicesRef = useRef(null)

    const services = [
        {
            number: '01',
            title: 'Ordering & E-Commerce',
            description: 'Zero-commission restaurant and retail storefronts with live menus, cart flows, and instant kitchen alerts.'
        },
        {
            number: '02',
            title: 'Smart QR & NFC Suites',
            description: 'ReviewPulse AI review drafting, tabletop QR campaigns, and custom NFC tap cards that grow verified trust.'
        },
        {
            number: '03',
            title: 'Full-Stack Web & PWAs',
            description: 'Fast, offline-capable Next.js, React, Firebase, and Supabase applications built for reliability.'
        },
        {
            number: '04',
            title: 'Android & Ops Systems',
            description: 'Capacitor Android companion apps, geo-verified attendance engines, and automated PDF billing portals.'
        }
    ]

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(
                contentRef.current,
                { y: 60, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.8,
                    scrollTrigger: {
                        trigger: contentRef.current,
                        start: 'top 80%',
                        toggleActions: 'play none none none'
                    }
                }
            )

            gsap.fromTo(
                servicesRef.current.children,
                { y: 40, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.6,
                    stagger: 0.1,
                    scrollTrigger: {
                        trigger: servicesRef.current,
                        start: 'top 80%',
                        toggleActions: 'play none none none'
                    }
                }
            )
        }, sectionRef)

        return () => ctx.revert()
    }, [])

    return (
        <section id="about" className="about section" ref={sectionRef}>
            <div className="container">
                <div className="about-content">
                    <div className="about-text" ref={contentRef}>
                        <div className="section-label">About Us</div>
                        <h2 className="about-title">
                            We craft digital products that drive business growth.
                        </h2>
                        <p className="about-description">
                            We are a creative digital agency passionate about transforming ideas into
                            exceptional digital experiences. With a team of talented designers and developers,
                            we craft websites and applications that not only look stunning but also drive
                            real business results.
                        </p>
                        <p className="about-description">
                            Our approach combines cutting-edge technology with creative excellence to deliver
                            solutions that exceed expectations.
                        </p>
                        <div className="about-stats-inline">
                            <div className="stat-inline">
                                <span className="stat-number-inline">15+</span>
                                <span className="stat-label-inline">Launches</span>
                            </div>
                            <div className="stat-inline">
                                <span className="stat-number-inline">10+</span>
                                <span className="stat-label-inline">Featured Systems</span>
                            </div>
                            <div className="stat-inline">
                                <span className="stat-number-inline">100%</span>
                                <span className="stat-label-inline">Custom Built</span>
                            </div>
                        </div>
                    </div>

                    <div className="services-section">
                        <div className="services-header">
                            <h3 className="services-title">What We Do</h3>
                        </div>
                        <div className="services-grid" ref={servicesRef}>
                            {services.map((service, index) => (
                                <div key={index} className="service-card">
                                    <span className="service-number">{service.number}</span>
                                    <h4 className="service-title">{service.title}</h4>
                                    <p className="service-description">{service.description}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default About
