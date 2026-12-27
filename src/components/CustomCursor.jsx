import { useEffect, useRef } from 'react'
import './CustomCursor.css'

const CustomCursor = () => {
    const cursorRef = useRef(null)
    const cursorDotRef = useRef(null)

    useEffect(() => {
        const cursor = cursorRef.current
        const cursorDot = cursorDotRef.current
        if (!cursor || !cursorDot) return

        const hasHover = window.matchMedia('(hover: hover)').matches
        if (!hasHover) return

        let mouseX = 0
        let mouseY = 0
        let cursorX = 0
        let cursorY = 0
        let rafId = null

        const handleMouseMove = (e) => {
            mouseX = e.clientX
            mouseY = e.clientY

            cursor.classList.add('visible')
            cursorDot.classList.add('visible')

            cursorDot.style.left = `${mouseX}px`
            cursorDot.style.top = `${mouseY}px`
        }

        const animate = () => {
            cursorX += (mouseX - cursorX) * 0.16
            cursorY += (mouseY - cursorY) * 0.16

            cursor.style.left = `${cursorX}px`
            cursor.style.top = `${cursorY}px`

            rafId = requestAnimationFrame(animate)
        }

        const handleMouseOver = (e) => {
            if (e.target.closest('a, button, [role="button"], .project-card, .service-card, .faq-item')) {
                cursor.classList.add('hover')
            } else {
                cursor.classList.remove('hover')
            }
        }

        const handleMouseLeave = () => {
            cursor.classList.remove('visible')
            cursorDot.classList.remove('visible')
        }

        document.addEventListener('mousemove', handleMouseMove)
        document.addEventListener('mouseover', handleMouseOver)
        document.addEventListener('mouseleave', handleMouseLeave)

        rafId = requestAnimationFrame(animate)

        return () => {
            if (rafId) cancelAnimationFrame(rafId)
            document.removeEventListener('mousemove', handleMouseMove)
            document.removeEventListener('mouseover', handleMouseOver)
            document.removeEventListener('mouseleave', handleMouseLeave)
        }
    }, [])

    return (
        <>
            <div ref={cursorRef} className="custom-cursor" />
            <div ref={cursorDotRef} className="custom-cursor-dot" />
        </>
    )
}

export default CustomCursor
