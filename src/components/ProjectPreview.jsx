import './ProjectPreview.css'

/**
 * Renders a bespoke, crisp miniature UI artboard tailored to each client project.
 * Avoids broken screenshots and gives every card an interactive product showcase stage.
 */
const ProjectPreview = ({ project, enlarged = false }) => {
    const { previewType, theme, logo, photo, title } = project

    const styleVars = {
        '--pv-accent': theme?.accent || '#00f0ff',
        '--pv-secondary': theme?.secondary || '#7c3aed',
        '--pv-surface': theme?.surface || '#111115'
    }

    const renderArtboard = () => {
        switch (previewType) {
            case 'zaika':
                return (
                    <div className="pv-stage pv-zaika">
                        {photo && <img src={photo} alt={title} className="pv-bg-photo" loading="lazy" />}
                        <div className="pv-bg-scrim" />
                        <div className="pv-browser-frame">
                            <div className="pv-chrome">
                                <span className="pv-dots"><i /><i /><i /></span>
                                <span className="pv-url">pmzaika.in · Live Ordering</span>
                                <span className="pv-live-pill">OPEN NOW</span>
                            </div>
                            <div className="pv-zaika-body">
                                <div className="pv-zaika-left">
                                    <div className="pv-brand-row">
                                        {logo && <img src={logo} alt="PM Zaika" className="pv-brand-logo" />}
                                        <div>
                                            <div className="pv-mini-kicker">Taste Bhi Best Bhi</div>
                                            <div className="pv-mini-title">PM Zaika Restaurant</div>
                                        </div>
                                    </div>
                                    <div className="pv-chip-row">
                                        <span className="pv-chip active">Biryani</span>
                                        <span className="pv-chip">Mughlai</span>
                                        <span className="pv-chip">Tandoor</span>
                                    </div>
                                    <div className="pv-order-mini">
                                        <span>Royal Chicken Dum Biryani</span>
                                        <strong>₹240 · + Add</strong>
                                    </div>
                                </div>
                                <div className="pv-phone-peek">
                                    <div className="pv-phone-notch" />
                                    <div className="pv-qr-badge">QR</div>
                                    <div className="pv-phone-line w70" />
                                    <div className="pv-phone-line w50" />
                                    <div className="pv-phone-cta">Cart (2) →</div>
                                </div>
                            </div>
                        </div>
                    </div>
                )

            case 'badshah':
                return (
                    <div className="pv-stage pv-badshah">
                        {photo && <img src={photo} alt={title} className="pv-bg-photo pv-bg-dim" loading="lazy" />}
                        <div className="pv-bg-scrim pv-scrim-emerald" />
                        <div className="pv-browser-frame">
                            <div className="pv-chrome">
                                <span className="pv-dots"><i /><i /><i /></span>
                                <span className="pv-url">biryanibadshah · Web + Android</span>
                                <span className="pv-live-pill emerald">VIP CLUB</span>
                            </div>
                            <div className="pv-badshah-grid">
                                <div className="pv-badshah-card">
                                    <div className="pv-brand-row">
                                        {logo && <img src={logo} alt="Biryani Badshah" className="pv-brand-logo round-white" />}
                                        <div>
                                            <div className="pv-mini-kicker emerald">Phulwari Sharif</div>
                                            <div className="pv-mini-title">Biryani Badshah</div>
                                        </div>
                                    </div>
                                    <div className="pv-metric-row">
                                        <div className="pv-metric">
                                            <span>Sync</span>
                                            <strong>Mongo + Fire</strong>
                                        </div>
                                        <div className="pv-metric">
                                            <span>Alerts</span>
                                            <strong>Telegram + APK</strong>
                                        </div>
                                    </div>
                                </div>
                                <div className="pv-android-toast">
                                    <span className="pv-android-tag">ANDROID ORDER DESK</span>
                                    <strong>New Handi Order #408</strong>
                                    <small>Instant sound + Hindi voice alert</small>
                                </div>
                            </div>
                        </div>
                    </div>
                )

            case 'biryani-station':
                return (
                    <div className="pv-stage pv-station">
                        <div className="pv-ember-glow" />
                        <div className="pv-browser-frame">
                            <div className="pv-chrome">
                                <span className="pv-dots"><i /><i /><i /></span>
                                <span className="pv-url">biryanistation · Express Menu</span>
                                <span className="pv-live-pill amber">DUM SPECIAL</span>
                            </div>
                            <div className="pv-station-body">
                                <div className="pv-station-hero">
                                    <span className="pv-station-badge">PLATFORM #01 · FRESH DUM</span>
                                    <div className="pv-station-heading">Biryani Station</div>
                                </div>
                                <div className="pv-menu-rows">
                                    <div className="pv-menu-item">
                                        <span>Hyderabadi Chicken Dum</span>
                                        <span className="pv-price-pill">Half / Full</span>
                                    </div>
                                    <div className="pv-menu-item">
                                        <span>Special Matka Mutton Biryani</span>
                                        <span className="pv-price-pill">Order →</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )

            case 'charminar':
                return (
                    <div className="pv-stage pv-charminar">
                        <div className="pv-browser-frame">
                            <div className="pv-chrome">
                                <span className="pv-dots"><i /><i /><i /></span>
                                <span className="pv-url">ReviewPulse · Biryani Charminar</span>
                                <span className="pv-live-pill amber">AI DRAFT</span>
                            </div>
                            <div className="pv-rp-layout">
                                <div className="pv-qr-box">
                                    <div className="pv-qr-matrix">
                                        <span /><span /><span /><span />
                                        <span /><span className="off" /><span /><span />
                                        <span /><span /><span className="off" /><span />
                                        <span /><span /><span /><span />
                                    </div>
                                    <small>Scan Table QR</small>
                                </div>
                                <div className="pv-review-draft">
                                    <div className="pv-stars">★★★★★</div>
                                    <div className="pv-draft-text">
                                        "Authentic Charminar spices &amp; tender dum biryani. Fast tabletop service!"
                                    </div>
                                    <span className="pv-handoff-btn">Post to Google →</span>
                                </div>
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

            case 'motu':
                return (
                    <div className="pv-stage pv-motu">
                        <div className="pv-browser-frame">
                            <div className="pv-chrome">
                                <span className="pv-dots"><i /><i /><i /></span>
                                <span className="pv-url">ReviewPulse · Motu Seth</span>
                                <span className="pv-live-pill sky">PWA</span>
                            </div>
                            <div className="pv-motu-body">
                                <div className="pv-motu-header">
                                    <div>
                                        <div className="pv-mini-kicker sky">Three Star Suite</div>
                                        <div className="pv-mini-title">Campaign Analytics</div>
                                    </div>
                                    <span className="pv-rate-badge">4.9 ★</span>
                                </div>
                                <div className="pv-bars">
                                    <div className="pv-bar" style={{ height: '48%' }} />
                                    <div className="pv-bar" style={{ height: '65%' }} />
                                    <div className="pv-bar" style={{ height: '58%' }} />
                                    <div className="pv-bar" style={{ height: '82%' }} />
                                    <div className="pv-bar active" style={{ height: '96%' }} />
                                </div>
                            </div>
                        </div>
                    </div>
                )

            case 'invoice':
                return (
                    <div className="pv-stage pv-invoice">
                        <div className="pv-browser-frame">
                            <div className="pv-chrome">
                                <span className="pv-dots"><i /><i /><i /></span>
                                <span className="pv-url">◈ Invoice Manager · SQLite</span>
                                <span className="pv-live-pill teal">PDFKIT</span>
                            </div>
                            <div className="pv-invoice-body">
                                <div className="pv-inv-row">
                                    <span>INV-2026-08 · Biryani Badshah</span>
                                    <strong className="paid">PAID</strong>
                                </div>
                                <div className="pv-inv-row">
                                    <span>INV-2026-09 · Lady&apos;s Era NFC</span>
                                    <strong className="paid">PAID</strong>
                                </div>
                                <div className="pv-inv-row">
                                    <span>INV-2026-10 · PM Zaika Suite</span>
                                    <strong className="pdf">PDF ↓</strong>
                                </div>
                            </div>
                        </div>
                    </div>
                )

            case 'pfc':
                return (
                    <div className="pv-stage pv-pfc">
                        <div className="pv-browser-frame">
                            <div className="pv-chrome">
                                <span className="pv-dots"><i /><i /><i /></span>
                                <span className="pv-url">Patna Fried Chicken · QSR</span>
                                <span className="pv-live-pill red">TABLE ORDER</span>
                            </div>
                            <div className="pv-pfc-body">
                                <div className="pv-pfc-badge">PFC</div>
                                <div className="pv-pfc-info">
                                    <div className="pv-mini-title">Patna Fried Chicken</div>
                                    <div className="pv-mini-sub">In-Restaurant Ordering + NFC Review Cards</div>
                                    <div className="pv-chip-row">
                                        <span className="pv-chip active">Crispy Buckets</span>
                                        <span className="pv-chip">NFC Card</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )

            case 'maa-parvati':
            default:
                return (
                    <div className="pv-stage pv-maa">
                        <div className="pv-browser-frame">
                            <div className="pv-chrome">
                                <span className="pv-dots"><i /><i /><i /></span>
                                <span className="pv-url">Maa Parvati · Dine-In Suite</span>
                                <span className="pv-live-pill amber">QR + ORDER</span>
                            </div>
                            <div className="pv-pfc-body">
                                <div className="pv-pfc-badge warm">MP</div>
                                <div className="pv-pfc-info">
                                    <div className="pv-mini-title">Maa Parvati Restaurant</div>
                                    <div className="pv-mini-sub">Digital Table Ordering &amp; Smart Review Card</div>
                                    <div className="pv-chip-row">
                                        <span className="pv-chip active">Family Dining</span>
                                        <span className="pv-chip">Google QR</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )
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
