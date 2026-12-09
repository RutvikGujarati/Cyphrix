import React, { useState, type JSX } from 'react';
import { motion } from 'framer-motion';
import servicesData from '../Data/services.json';
import { 
    ShieldCheck, Link, Zap, Lock, Cpu, Coins, Binary, Layers, 
    Network, CheckCircle, Shield, Layout, UserCheck, Webhook, 
    Infinity, Component, ClipboardList, Code2, ShieldAlert, TestTube2
} from 'lucide-react';
import SecurityCTA from './SecurityCTA';
import { servicePages, servicePath } from '../Data/servicePages';
import './ServiceDetailPage.css';

const ServicesPage: React.FC = () => {
    type Category = 'All' | 'Development' | 'Security' | 'QA';
    const [activeTab, setActiveTab] = useState<Category>('All');

    const data = servicesData;

    const categories: { id: Category; icon: JSX.Element; label: string }[] = [
        { id: 'All', icon: <Layers size={18} />, label: 'All' },
        { id: 'Development', icon: <Code2 size={18} />, label: 'Development' }, // Shortened for mobile
        { id: 'Security', icon: <ShieldAlert size={18} />, label: 'Security' },
        { id: 'QA', icon: <TestTube2 size={18} />, label: 'Assurance' }
    ];

    const getIcon = (iconName: string) => {
        const iconProps = { size: 24 };
        const iconMap: Record<string, JSX.Element> = {
            'FileCode': <Binary {...iconProps} />,
            'ShieldCheck': <ShieldCheck {...iconProps} />,
            'Globe': <Network {...iconProps} />,
            'Zap': <Zap {...iconProps} />,
            'MonitorSmartphone': <Layers {...iconProps} />,
            'CloudCog': <Cpu {...iconProps} />,
            'Sparkles': <Link {...iconProps} />,
            'Network': <Lock {...iconProps} />,
            'Coins': <Coins {...iconProps} />,
            'CheckCircle': <CheckCircle {...iconProps} />,
            'Shield': <Shield {...iconProps} />,
            'Layout': <Layout {...iconProps} />,
            'UserCheck': <UserCheck {...iconProps} />,
            'Webhook': <Webhook {...iconProps} />,
            'Infinity': <Infinity {...iconProps} />,
            'Component': <Component {...iconProps} />,
            'ClipboardList': <ClipboardList {...iconProps} />
        };
        return iconMap[iconName] || <ShieldCheck {...iconProps} />;
    };

    const categoryIds = {
        Development: [1, 2, 4, 5, 6, 7],
        Security: [3, 8, 11],
        QA: [9, 10, 12, 13, 14, 15, 16, 17],
    };

    return (
        <div className="services-page">
            <header className="page-hero" style={{ paddingBottom: '20px' }}>
                <motion.div 
                    className="container"
                    animate={{ opacity: 1, y: 0 }}
                    
                >
                    <span className="section-label">Engineering Hub</span>
                    <h1 style={{ fontSize: 'clamp(32px, 8vw, 72px)' }}>Blockchain, Web3 &amp; <span className="text-gradient">Security Services</span></h1>
                    <p style={{ maxWidth: '700px', margin: '24px auto', fontSize: '16px', color: 'var(--text-muted)' }}>
                        Blockchain development, smart contract auditing and quality assurance, from prototype to deployment.
                    </p>
                </motion.div>
            </header>

            {/* STICKY TAB SWITCHER - OPTIMIZED FOR MOBILE */}
            <div style={{ position: 'sticky', top: '70px', zIndex: 100, background: 'rgba(3, 5, 8, 0.95)', backdropFilter: 'blur(10px)', padding: '12px 0', borderBottom: '1px solid var(--border)' }}>
                <div className="container">
                    <div className="service-filter-controls" role="group" aria-label="Filter services">
                        {categories.map((cat) => (
                            <button
                                key={cat.id}
                                type="button"
                                aria-pressed={activeTab === cat.id}
                                aria-controls="services-catalog"
                                onClick={() => setActiveTab(cat.id)}
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '8px',
                                    padding: '10px 18px',
                                    borderRadius: '50px',
                                    border: '1px solid',
                                    borderColor: activeTab === cat.id ? 'var(--accent-blue)' : 'var(--border)',
                                    background: activeTab === cat.id ? 'rgba(0, 212, 255, 0.1)' : 'transparent',
                                    color: activeTab === cat.id ? '#fff' : 'var(--text-muted)',
                                    fontSize: '14px',
                                    fontWeight: '800',
                                    textTransform: 'uppercase',
                                    whiteSpace: 'nowrap',
                                    transition: 'all 0.2s ease',
                                    cursor: 'pointer'
                                }}
                            >
                                {cat.icon}
                                {cat.label}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            <section id="services-catalog" aria-label="Service catalogue" style={{ padding: '60px 0' }}>
                <div className="container">
                        <motion.div 
                            initial={false}
                            className="services-grid"
                        >
                            {data.services.map((service, index) => {
                              const detailPage = servicePages.find(item => item.serviceId === service.id);
                              return (
                                <motion.div 
                                    className="service-card" 
                                    key={service.id}
                                    id={`service-${service.id}`}
                                    hidden={activeTab !== 'All' && !categoryIds[activeTab].includes(service.id)}
                                    style={{ padding: '0', overflow: 'hidden', minHeight: '320px' }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: index * 0.02 }}
                                >
                                    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
                                        <div style={{ padding: '24px', background: 'rgba(255,255,255,0.02)', borderBottom: '1px solid var(--border)' }}>
                                            <div style={{ color: 'var(--accent-mint)', marginBottom: '16px' }}>
                                                {getIcon(service.icon)}
                                            </div>
                                            <h2 style={{ fontSize: '18px', fontWeight: '800', marginBottom: '4px' }}>{service.title}</h2>
                                            <p style={{ fontSize: '13px', fontWeight: '800', color: 'var(--accent-blue)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{service.tagline}</p>
                                        </div>

                                        <div style={{ padding: '24px', flex: 1 }}>
                                            <p style={{ fontSize: '16px', lineHeight: '1.6', color: 'var(--text-muted)', marginBottom: '20px' }}>
                                                {service.detail || service.summary}
                                            </p>
                                            {service.pdfLink && (
                                                <a 
                                                    href={service.pdfLink}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    style={{
                                                        display: 'inline-flex',
                                                        alignItems: 'center',
                                                        gap: '6px',
                                                        fontSize: '14px',
                                                        fontWeight: '800',
                                                        color: 'var(--accent-blue)',
                                                        textTransform: 'uppercase',
                                                        textDecoration: 'none',
                                                        marginTop: '8px',
                                                        background: 'rgba(0, 212, 255, 0.1)',
                                                        padding: '6px 12px',
                                                        borderRadius: '4px',
                                                        border: '1px solid rgba(0, 212, 255, 0.2)'
                                                    }}
                                                >
                                                    <Link size={12} /> View Brochure
                                                </a>
                                            )}
                                        </div>

                                        <a
                                            href={detailPage ? servicePath(detailPage) : '/inquiry'}
                                            aria-label={`${detailPage ? 'Explore' : 'Discuss'} ${service.title}`}
                                            style={{ padding: '16px 24px', background: 'rgba(255,255,255,0.03)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer' }}
                                        >
                                            <span style={{ fontSize: '14px', fontWeight: '900', letterSpacing: '0.05em' }}>{detailPage ? 'Explore service' : 'Discuss this service'}</span>
                                        </a>
                                    </div>
                                </motion.div>
                            ); })}
                        </motion.div>
                </div>
            </section>

            <section className="container service-directory" aria-labelledby="core-services-directory">
                <h2 id="core-services-directory">Explore our core services</h2>
                <nav aria-label="Core service pages">
                    {servicePages.map(service => <a key={service.slug} href={servicePath(service)}>{service.label}</a>)}
                </nav>
            </section>

            <SecurityCTA />
        </div>
    );
};

export default ServicesPage;
