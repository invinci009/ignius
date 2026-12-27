import './ProjectPreview.css'

/**
 * Renders a bespoke, crisp miniature UI artboard tailored to each client project.
 * Avoids broken screenshots and gives every card an interactive product showcase stage.
 */
const ProjectPreview = ({ project, enlarged = false }) => {
    const { previewType, theme, logo, photo, desktopShot, mobileShot, title } = project

    const styleVars = {
        '--pv-accent': theme?.accent || '#f95c4e',
        '--pv-secondary': theme?.secondary || '#13768f',
        '--pv-surface': theme?.surface || '#0c1419'
    }

    const renderArtboard = () => {
        switch (previewType) {
            case 'zaika':
                return (
                    <div className="pv-stage pv-zaika pv-dual-stage">
                        <div className="pv-browser-frame pv-shot-browser">
                            <div className="pv-chrome">
                                <span className="pv-dots"><i /><i /><i /></span>
                                <span className="pv-url">pmzaikarestaurant.in</span>
                                <span className="pv-live-pill">LIVE</span>
                            </div>
                            <div className="pv-shot-frame">
                                <img
                                    src={desktopShot || photo}
                                    alt={`${title} website`}
                                    className="pv-real-shot pv-shot-top"
                                    loading="lazy"
                                />
                            </div>
                        </div>

                        {mobileShot && (
                            <div className="pv-phone-device pv-phone-floating" aria-hidden="true">
                                <div className="pv-phone-speaker" />
                                <img
                                    src={mobileShot}
                                    alt={`${title} QR menu app`}
                                    className="pv-phone-screen"
                                    loading="lazy"
                                />
                            </div>
                        )}
                    </div>
                )

            case 'badshah':
                return (
                    <div className="pv-stage pv-badshah pv-split-phone-stage">
                        <div className="pv-phone-device pv-phone-main">
                            <div className="pv-phone-speaker" />
                            <img
                                src={mobileShot}
                                alt={`${title} guest feedback & ordering portal`}
                                className="pv-phone-screen"
                                loading="lazy"
                            />
                        </div>

                        <div className="pv-side-info-card">
                            <div className="pv-brand-row">
                                {logo && <img src={logo} alt="Biryani Badshah" className="pv-brand-logo round-white" />}
                                <div>
                                    <div className="pv-mini-kicker emerald">Phulwari Sharif</div>
                                    <div className="pv-mini-title">Biryani Badshah</div>
                                </div>
                            </div>
                            <div className="pv-metric-row">
                                <div className="pv-metric">
                                    <span>Portal</span>
                                    <strong>QR + Table Order</strong>
                                </div>
                                <div className="pv-metric">
                                    <span>Companion</span>
                                    <strong>Android APK</strong>
                                </div>
                            </div>
                            <div className="pv-android-toast">
                                <span className="pv-android-tag">LIVE REVIEWPULSE</span>
                                <strong>4.5 ★ Royal Dining</strong>
                                <small>30s feedback + instant table menu</small>
                            </div>
                        </div>
                    </div>
                )

            case 'biryani-station':
                return (
                    <div className="pv-stage pv-station pv-split-phone-stage pv-station-split">
                        <div className="pv-ember-glow" />
                        <div className="pv-phone-device pv-phone-main">
                            <div className="pv-phone-speaker" />
                            <img
                                src={mobileShot}
                                alt={`${title} live mobile storefront`}
                                className="pv-phone-screen"
                                loading="lazy"
                            />
                        </div>
                        <div className="pv-side-info-card pv-station-side">
                            <span className="pv-station-badge">BIRIYANISTATION.IN</span>
                            <div className="pv-station-heading">Zaiqa Lazeez</div>
                            <p className="pv-mini-sub">Slow dum over hardwood coals &amp; traditional clay oven.</p>
                            <div className="pv-chip-row">
                                <span className="pv-chip active">Live Cart</span>
                                <span className="pv-chip">Orders</span>
                            </div>
                        </div>
                    </div>
                )

            case 'ladys-era':
                return (
                    <div className="pv-stage pv-ladys-era">
                        <div className="pv-rose-orb" />
                        <div className="pv-nfc-card-mockup">
                            <div className="pv-nfc-top">
                                <span className="pv-nfc-wave">))) NFC + QR</span>
                                <span className="pv-era-pill">BOUTIQUE</span>
                            </div>
                            <div className="pv-era-brand">Lady&apos;s Era</div>
                            <div className="pv-era-sub">Tap to Review &amp; Connect</div>
                            <div className="pv-era-footer">
                                <span>★★★★★ Google Verified</span>
                                <span>Instant Mobile Flow →</span>
                            </div>
                        </div>
                    </div>
                )

            case 'gym':
                return (
                    <div className="pv-stage pv-gym">
                        <div className="pv-browser-frame">
                            <div className="pv-chrome">
                                <span className="pv-dots"><i /><i /><i /></span>
                                <span className="pv-url">fit-fiber-gym · /check-in</span>
                                <span className="pv-live-pill cyan">GPS 75M</span>
                            </div>
                            <div className="pv-gym-body">
                                <div className="pv-streak-ring">
                                    <div className="pv-streak-inner">
                                        <strong>30d</strong>
                                        <span>STREAK</span>
                                    </div>
                                </div>
                                <div className="pv-gym-stats">
                                    <div className="pv-gym-pill ok">● Within 18m of Gym</div>
                                    <div className="pv-gym-pill">+10 Daily Points Credited</div>
                                    <div className="pv-gym-pill dim">Rewards: Shake · Towel · PT</div>
                                </div>
                            </div>
                        </div>
                    </div>
                )

            case 'invoice':
                return (
                    <div className="pv-stage pv-invoice">
                        <div className="pv-browser-frame pv-shot-browser pv-invoice-shot-browser">
                            <div className="pv-chrome">
                                <span className="pv-dots"><i /><i /><i /></span>
                                <span className="pv-url">◈ Invoice Manager · Live Dashboard</span>
                                <span className="pv-live-pill teal">SQLITE + PDF</span>
                            </div>
                            <div className="pv-shot-frame pv-invoice-shot-frame">
                                <img
                                    src={desktopShot}
                                    alt={`${title} analytics dashboard`}
                                    className="pv-real-shot pv-shot-top"
                                    loading="lazy"
                                />
                            </div>
                        </div>
                    </div>
                )

            case 'browser-shot':
                return (
                    <div className="pv-stage pv-generic-shot">
                        <div className="pv-browser-frame pv-shot-browser pv-invoice-shot-browser">
                            <div className="pv-chrome">
                                <span className="pv-dots"><i /><i /><i /></span>
                                <span className="pv-url">{project.domainLabel || title}</span>
                                <span className="pv-live-pill">LIVE</span>
                            </div>
                            <div className="pv-shot-frame">
                                <img
                                    src={desktopShot}
                                    alt={title}
                                    className="pv-real-shot pv-shot-top"
                                    loading="lazy"
                                />
                            </div>
                        </div>
                    </div>
                )

            default:
                return null
        }
    }

    return (
        <div
            className={`project-preview ${enlarged ? 'project-preview--enlarged' : ''}`}
            style={styleVars}
        >
            {renderArtboard()}
        </div>
    )
}

export default ProjectPreview
