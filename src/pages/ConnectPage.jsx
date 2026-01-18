import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
} from "@/components/ui/carousel"
import Autoplay from "embla-carousel-autoplay"

export default function ConnectPage() {
    const defaultSlides = [
        {
            id: 1,
            image: "/slot-machine-jackpot-winner-celebration.jpg",
            title: "Big Wins Daily",
        },
        {
            id: 2,
            image: "/poker-cards-royal-flush.jpg",
            title: "High Stakes Poker",
        },
        {
            id: 3,
            image: "/slot-machine-jackpot-winner-celebration.jpg",
            title: "Join the Winners",
        },
        {
            id: 4,
            image: "/poker-cards-royal-flush.jpg",
            title: "Live Tournaments",
        },
        {
            id: 5,
            image: "/slot-machine-jackpot-winner-celebration.jpg",
            title: "Jackpot Alerts",
        }
    ];

    const [slides, setSlides] = useState(defaultSlides);

    useEffect(() => {
        // Shuffle slides on mount
        setSlides([...defaultSlides].sort(() => 0.5 - Math.random()));
    }, []);
    return (
        <div style={{
            minHeight: '100vh',
            background: 'linear-gradient(135deg, #1a1a1a 0%, #2d1810 50%, #1a1a1a 100%)',
            color: '#ffffff',
            fontFamily: 'system-ui, -apple-system, sans-serif'
        }}>
            {/* Header */}
            <header style={{
                padding: '24px 32px',
                borderBottom: '1px solid rgba(255, 183, 77, 0.2)'
            }}>
                <div style={{
                    maxWidth: '1280px',
                    margin: '0 auto',
                    display: 'flex',
                    alignItems: 'center'
                }}>
                    <Link to="/" style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '8px',
                        fontSize: '24px',
                        fontWeight: 'bold',
                        textDecoration: 'none'
                    }}>
                        <span style={{
                            background: 'linear-gradient(135deg, #FFB74D 0%, #FF6F00 100%)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            backgroundClip: 'text'
                        }}>
                            Epic Jackpot
                        </span>
                    </Link>
                </div>
            </header>

            {/* Main Content */}
            <section style={{
                position: 'relative',
                overflow: 'hidden',
                padding: '96px 24px'
            }}>
                {/* Background Overlay - approximated from gradient-to-br */}
                <div style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(135deg, rgba(255, 183, 77, 0.05) 0%, transparent 50%, rgba(255, 183, 77, 0.05) 100%)',
                    pointerEvents: 'none'
                }} />

                <div style={{
                    position: 'relative',
                    maxWidth: '896px',
                    margin: '0 auto',
                }}>
                    <div style={{
                        textAlign: 'center',
                        marginBottom: '64px'
                    }}>
                        <h1 style={{
                            fontSize: '48px', // sm:text-6xl approx
                            fontWeight: 'bold',
                            marginBottom: '24px',
                            color: '#ffffff'
                        }}>
                            Connect With Us
                        </h1>
                        <p style={{
                            maxWidth: '672px',
                            margin: '24px auto 0',
                            fontSize: '18px',
                            lineHeight: '1.6',
                            color: 'rgba(255, 255, 255, 0.7)'
                        }}>
                            Stay updated with the latest news, promotions, and jackpot wins
                        </p>
                    </div>

                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                        gap: '32px'
                    }}>
                        {/* Telegram Card */}
                        <a href="https://t.me/epicjackpot" target="_blank" rel="noopener noreferrer"
                            style={{ textDecoration: 'none' }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.transform = 'scale(1.05)';
                                e.currentTarget.style.borderColor = 'rgba(42, 171, 238, 0.5)';
                                e.currentTarget.style.boxShadow = '0 20px 25px -5px rgba(42, 171, 238, 0.1), 0 10px 10px -5px rgba(42, 171, 238, 0.04)';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.transform = 'scale(1)';
                                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.1)';
                                e.currentTarget.style.boxShadow = 'none';
                            }}>
                            <div style={{
                                background: '#1e1e1e', // bg-card
                                border: '1px solid rgba(255, 255, 255, 0.1)',
                                borderRadius: '12px',
                                padding: '32px',
                                transition: 'all 0.3s ease',
                                cursor: 'pointer'
                            }}>
                                <div style={{
                                    marginBottom: '24px',
                                    display: 'flex',
                                    justifyContent: 'center'
                                }}>
                                    <div style={{
                                        display: 'flex',
                                        height: '96px',
                                        width: '96px',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        borderRadius: '16px',
                                        background: 'linear-gradient(135deg, rgba(42, 171, 238, 0.2), rgba(34, 158, 217, 0.2))',
                                        color: '#2AABEE'
                                    }}>
                                        <svg style={{ height: '48px', width: '48px' }} viewBox="0 0 24 24" fill="currentColor">
                                            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69a.2.2 0 00-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.36.74-.55 2.92-1.27 4.86-2.11 5.83-2.51 2.78-1.16 3.35-1.36 3.73-1.36.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.24 0 .38z" />
                                        </svg>
                                    </div>
                                </div>
                                <div style={{ textAlign: 'center' }}>
                                    <h2 style={{ marginBottom: '8px', fontSize: '24px', fontWeight: 'bold', color: '#ffffff' }}>Telegram</h2>
                                    <p style={{ marginBottom: '16px', color: 'rgba(255, 255, 255, 0.7)' }}>Join our community</p>
                                    <p style={{ fontSize: '18px', fontWeight: '600', color: '#2AABEE' }}>@epicjackpot</p>
                                </div>
                            </div>
                        </a>

                        {/* Facebook Card */}
                        <a href="https://facebook.com/epicjackpot" target="_blank" rel="noopener noreferrer"
                            style={{ textDecoration: 'none' }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.transform = 'scale(1.05)';
                                e.currentTarget.style.borderColor = 'rgba(24, 119, 242, 0.5)';
                                e.currentTarget.style.boxShadow = '0 20px 25px -5px rgba(24, 119, 242, 0.1), 0 10px 10px -5px rgba(24, 119, 242, 0.04)';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.transform = 'scale(1)';
                                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.1)';
                                e.currentTarget.style.boxShadow = 'none';
                            }}>
                            <div style={{
                                background: '#1e1e1e', // bg-card
                                border: '1px solid rgba(255, 255, 255, 0.1)',
                                borderRadius: '12px',
                                padding: '32px',
                                transition: 'all 0.3s ease',
                                cursor: 'pointer'
                            }}>
                                <div style={{
                                    marginBottom: '24px',
                                    display: 'flex',
                                    justifyContent: 'center'
                                }}>
                                    <div style={{
                                        display: 'flex',
                                        height: '96px',
                                        width: '96px',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        borderRadius: '16px',
                                        background: 'linear-gradient(135deg, rgba(24, 119, 242, 0.2), rgba(12, 99, 212, 0.2))',
                                        color: '#1877F2'
                                    }}>
                                        <svg style={{ height: '48px', width: '48px' }} viewBox="0 0 24 24" fill="currentColor">
                                            <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                                        </svg>
                                    </div>
                                </div>
                                <div style={{ textAlign: 'center' }}>
                                    <h2 style={{ marginBottom: '8px', fontSize: '24px', fontWeight: 'bold', color: '#ffffff' }}>Facebook</h2>
                                    <p style={{ marginBottom: '16px', color: 'rgba(255, 255, 255, 0.7)' }}>Follow our page</p>
                                    <p style={{ fontSize: '18px', fontWeight: '600', color: '#1877F2' }}>Epic Jackpot Official</p>
                                </div>
                            </div>
                        </a>
                    </div>

                    {/* Image Slider Section */}
                    <div className="mt-16 w-full max-w-4xl mx-auto px-4">
                        <h2 className="text-3xl font-bold mb-8 text-center text-white">Latest Cashouts & Jackpots</h2>
                        <Carousel
                            opts={{
                                align: "start",
                                loop: true,
                            }}
                            plugins={[
                                Autoplay({
                                    delay: 3000,
                                }),
                            ]}
                            className="w-full"
                        >
                            <CarouselContent>
                                {slides.map((slide) => (
                                    <CarouselItem key={slide.id} className="md:basis-1/2 lg:basis-1/3">
                                        <div className="p-1">
                                            <div className="overflow-hidden rounded-xl border border-white/10 bg-black/40">
                                                <div className="aspect-[3/4] w-full relative">
                                                    <img
                                                        src={slide.image}
                                                        alt={slide.title}
                                                        className="h-full w-full object-cover transition-transform duration-500 hover:scale-110"
                                                        onError={(e) => { e.currentTarget.src = "/placeholder.svg" }}
                                                    />
                                                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                                                        <p className="text-white font-semibold text-lg">{slide.title}</p>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </CarouselItem>
                                ))}
                            </CarouselContent>
                            <CarouselPrevious className="hidden md:flex -left-12 bg-white/10 hover:bg-white/20 border-white/10 text-white" />
                            <CarouselNext className="hidden md:flex -right-12 bg-white/10 hover:bg-white/20 border-white/10 text-white" />
                        </Carousel>
                    </div>

                    <div style={{ marginTop: '64px', textAlign: 'center' }}>
                        <Link to="/" style={{
                            display: 'inline-block',
                            padding: '12px 32px',
                            background: 'transparent',
                            color: '#FFB74D',
                            border: '1px solid #FFB74D',
                            borderRadius: '8px',
                            fontSize: '16px',
                            fontWeight: '600',
                            textDecoration: 'none',
                            transition: 'all 0.2s',
                        }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.background = 'rgba(255, 183, 77, 0.1)';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.background = 'transparent';
                            }}>
                            Back to Home
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
