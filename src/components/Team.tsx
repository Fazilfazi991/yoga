import React from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const Team: React.FC = () => {
    const { ref, isVisible } = useScrollAnimation({ threshold: 0.2 });

    return (
        <section id="team" className="section" style={{ backgroundColor: 'var(--bg-secondary)', padding: '4rem 0' }}>
            <div ref={ref} className="container" style={{ opacity: isVisible ? 1 : 0, transition: 'opacity 0.6s ease', maxWidth: '1000px', margin: '0 auto', textAlign: 'center' }}>
                <h2 className={isVisible ? 'animate-fade-up' : ''} style={{ marginBottom: '3rem', color: 'var(--text-primary)' }}>Founder</h2>

                <div className={`animate-fade-up`} style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '2rem'
                }}>
                    <div style={{
                        width: '250px',
                        height: '250px',
                        borderRadius: '50%',
                        overflow: 'hidden',
                        boxShadow: '0 8px 30px rgba(0,0,0,0.1)',
                        marginBottom: '1rem',
                        border: '4px solid #fff'
                    }}>
                        <img
                            src="/yoga-pose-1.png"
                            alt="Sandhya Vijayadas"
                            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        />
                    </div>

                    <div>
                        <h3 style={{ fontSize: '28px', marginBottom: '0.5rem', color: 'var(--accent-green)' }}>Sandhya Vijayadas</h3>
                        <p style={{ fontStyle: 'italic', color: 'var(--text-secondary)', marginBottom: '2rem', fontSize: '18px' }}>Founder & Lead Instructor</p>

                        <div style={{ textAlign: 'left', lineHeight: '1.8', color: 'var(--text-primary)', maxWidth: '800px', margin: '0 auto', fontSize: '16px' }}>
                            <p style={{ marginBottom: '1.5rem' }}>
                                With over 15 years of experience in Hatha and Vinyasa yoga, Sandhya founded Nature Universal Yoga Center with a vision to bring holistic healing to the Dubai community. Her teaching style blends traditional wisdom with modern anatomical understanding, ensuring a safe and transformative practice for all.
                            </p>
                            <p style={{ fontWeight: 500, fontStyle: 'italic', textAlign: 'center', marginTop: '2rem', fontSize: '18px', color: 'var(--accent-green)' }}>
                                "Yoga is not just about flexibility of the body, but the flexibility of the mind. My mission is to help every student discover their own inner strength and peace."
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Team;
