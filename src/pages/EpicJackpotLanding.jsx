import React, { useState, useEffect } from 'react';
import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
} from "@/components/ui/carousel"
import Autoplay from "embla-carousel-autoplay"
import Testimonials from "@/components/Testimonials"

export default function EpicJackpotLanding() {
    const gameFiles = [
        "Fire Kirin.png",
        "Game Room.jpg",
        "Juwa 777.png",
        "Milky Way.jpg",
        "Orion Stars.svg",
        "Ultra Panda.webp",
    ];

    const apps = gameFiles.map((file, i) => ({
        id: i + 1,
        name: file.replace(/\.[^/.]+$/, ""),
        icon: `/games/${file}`,
    }));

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
            background: `
                radial-gradient(ellipse at top, rgba(128, 0, 32, 0.15) 0%, transparent 50%),
                radial-gradient(ellipse at bottom, rgba(11, 102, 35, 0.15) 0%, transparent 50%),
                linear-gradient(135deg, #0A0A0A 0%, #120D0D 50%, #1A1414 100%)
            `,
            position: 'relative',
            overflow: 'hidden'
        }}>
            {/* Subtle pattern overlay */}
            <div style={{
                position: 'absolute',
                inset: 0,
                backgroundImage: `
                    repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(212, 175, 55, 0.03) 2px, rgba(212, 175, 55, 0.03) 4px),
                    repeating-linear-gradient(90deg, transparent, transparent 2px, rgba(212, 175, 55, 0.03) 2px, rgba(212, 175, 55, 0.03) 4px)
                `,
                opacity: 0.5,
                pointerEvents: 'none'
            }} />

            {/* Hero Section */}
            <main style={{
                maxWidth: '1200px',
                margin: '0 auto',
                padding: '80px 32px',
                position: 'relative',
                zIndex: 1
            }}>
                <div style={{
                    textAlign: 'center',
                    marginBottom: '80px'
                }}>
                    <h1 style={{
                        fontSize: '72px',
                        fontWeight: '900',
                        marginBottom: '24px',
                        lineHeight: '1.1',
                        fontFamily: "'Poppins', sans-serif",
                        letterSpacing: '0.02em',
                        color: '#D4AF37',
                        textShadow: `
                            0 2px 4px rgba(0, 0, 0, 0.8),
                            0 0 20px rgba(212, 175, 55, 0.4)
                        `
                    }}>
                        Welcome to Epic Jackpot
                    </h1>

                    <p style={{
                        fontSize: '22px',
                        color: '#C0C0C0',
                        maxWidth: '700px',
                        margin: '0 auto',
                        lineHeight: '1.6',
                        fontWeight: '500'
                    }}>
                        Experience the thrill of premium casino gaming with our exclusive collection of games
                    </p>
                </div>

                {/* Apps Grid */}
                <div>
                    <h2 style={{
                        fontSize: '42px',
                        fontWeight: 'bold',
                        marginBottom: '50px',
                        textAlign: 'center',
                        fontFamily: "'Poppins', sans-serif",
                        color: '#D4AF37',
                        textShadow: '0 2px 4px rgba(0, 0, 0, 0.6)'
                    }}>
                        Featured Games
                    </h2>

                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
                        gap: '28px',
                        marginBottom: '60px'
                    }}>
                        {apps.map((app, index) => {
                            const borderColors = ['#D4AF37', '#C41E3A', '#0B6623', '#C0C0C0'];
                            const borderColor = borderColors[index % borderColors.length];

                            return (
                                <div
                                    key={app.id}
                                    style={{
                                        background: 'linear-gradient(135deg, rgba(26, 20, 20, 0.9) 0%, rgba(18, 13, 13, 0.95) 100%)',
                                        border: `3px solid ${borderColor}`,
                                        borderRadius: '16px',
                                        padding: '28px 20px',
                                        textAlign: 'center',
                                        cursor: 'pointer',
                                        boxShadow: `
                                            0 4px 8px rgba(0, 0, 0, 0.3),
                                            0 0 15px rgba(${borderColor === '#D4AF37' ? '212, 175, 55' : borderColor === '#C41E3A' ? '196, 30, 58' : borderColor === '#0B6623' ? '11, 102, 35' : '192, 192, 192'}, 0.2)
                                        `,
                                        position: 'relative',
                                        overflow: 'hidden'
                                    }}
                                >
                                    <div style={{
                                        width: '90px',
                                        height: '90px',
                                        margin: '0 auto 18px',
                                        borderRadius: '12px',
                                        overflow: 'hidden',
                                        background: `linear-gradient(135deg, rgba(${borderColor === '#D4AF37' ? '212, 175, 55' : borderColor === '#C41E3A' ? '196, 30, 58' : borderColor === '#0B6623' ? '11, 102, 35' : '192, 192, 192'}, 0.2) 0%, rgba(0, 0, 0, 0.3) 100%)`,
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        border: `2px solid ${borderColor}`
                                    }}>
                                        <img
                                            src={app.icon || "/placeholder.svg"}
                                            alt={app.name}
                                            style={{
                                                width: '100%',
                                                height: '100%',
                                                objectFit: 'cover'
                                            }}
                                        />
                                    </div>
                                    <h3 style={{
                                        fontSize: '17px',
                                        fontWeight: 'bold',
                                        color: '#FFFFFF',
                                        margin: '0',
                                        fontFamily: "'Inter', sans-serif"
                                    }}>
                                        {app.name}
                                    </h3>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Connect Section */}
                <section style={{
                    position: 'relative',
                    overflow: 'hidden',
                    padding: '80px 0',
                    borderTop: '2px solid rgba(212, 175, 55, 0.3)'
                }}>
                    <div style={{
                        position: 'relative',
                        maxWidth: '896px',
                        margin: '0 auto',
                    }}>
                        <div style={{
                            textAlign: 'center',
                            marginBottom: '64px'
                        }}>
                            <h2 style={{
                                fontSize: '48px',
                                fontWeight: 'bold',
                                marginBottom: '24px',
                                fontFamily: "'Poppins', sans-serif",
                                color: '#D4AF37',
                                textShadow: '0 2px 4px rgba(0, 0, 0, 0.6)'
                            }}>
                                Connect With Us
                            </h2>
                            <p style={{
                                maxWidth: '672px',
                                margin: '24px auto 0',
                                fontSize: '18px',
                                lineHeight: '1.6',
                                color: 'rgba(255, 255, 255, 0.8)',
                                fontWeight: '500'
                            }}>
                                Stay updated with the latest news, promotions, and jackpot wins
                            </p>
                        </div>

                        <div style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                            gap: '32px'
                        }}>
                            {/* Telegram Group Card */}
                            <a href="https://t.me/+11U3NcMcBehmMjYx" target="_blank" rel="noopener noreferrer"
                                style={{ textDecoration: 'none' }}
                            >
                                <div className="card" style={{
                                    background: 'linear-gradient(135deg, rgba(26, 20, 20, 0.95) 0%, rgba(18, 13, 13, 0.98) 100%)',
                                    border: '3px solid #2AABEE',
                                    borderRadius: '16px',
                                    padding: '40px',
                                    cursor: 'pointer',
                                    boxShadow: `
                                        0 4px 8px rgba(0, 0, 0, 0.3),
                                        0 0 15px rgba(42, 171, 238, 0.2)
                                    `
                                }}>
                                    <div style={{
                                        marginBottom: '28px',
                                        display: 'flex',
                                        justifyContent: 'center'
                                    }}>
                                        <div style={{
                                            display: 'flex',
                                            height: '100px',
                                            width: '100px',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            borderRadius: '50%',
                                            background: 'linear-gradient(135deg, rgba(42, 171, 238, 0.3), rgba(34, 158, 217, 0.2))',
                                            color: '#2AABEE',
                                            border: '3px solid #2AABEE'
                                        }}>
                                            <svg style={{ height: '50px', width: '50px' }} viewBox="0 0 24 24" fill="currentColor">
                                                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69a.2.2 0 00-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.36.74-.55 2.92-1.27 4.86-2.11 5.83-2.51 2.78-1.16 3.35-1.36 3.73-1.36.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.24 0 .38z" />
                                            </svg>
                                        </div>
                                    </div>
                                    <div style={{ textAlign: 'center' }}>
                                        <h2 style={{
                                            marginBottom: '12px',
                                            fontSize: '28px',
                                            fontWeight: 'bold',
                                            color: '#FFFFFF',
                                            fontFamily: "'Inter', sans-serif"
                                        }}>Telegram Group</h2>
                                        <p style={{ marginBottom: '20px', color: 'rgba(255, 255, 255, 0.7)', fontSize: '16px' }}>Join our community</p>
                                        <p style={{
                                            fontSize: '18px',
                                            fontWeight: '700',
                                            color: '#2AABEE'
                                        }}>Join Group</p>
                                    </div>
                                </div>
                            </a>

                            {/* Telegram Channel Card */}
                            <a href="https://t.me/realepicjackpot" target="_blank" rel="noopener noreferrer"
                                style={{ textDecoration: 'none' }}
                            >
                                <div className="card" style={{
                                    background: 'linear-gradient(135deg, rgba(26, 20, 20, 0.95) 0%, rgba(18, 13, 13, 0.98) 100%)',
                                    border: '3px solid #2AABEE',
                                    borderRadius: '16px',
                                    padding: '40px',
                                    cursor: 'pointer',
                                    boxShadow: `
                                        0 4px 8px rgba(0, 0, 0, 0.3),
                                        0 0 15px rgba(42, 171, 238, 0.2)
                                    `
                                }}>
                                    <div style={{
                                        marginBottom: '28px',
                                        display: 'flex',
                                        justifyContent: 'center'
                                    }}>
                                        <div style={{
                                            display: 'flex',
                                            height: '100px',
                                            width: '100px',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            borderRadius: '50%',
                                            background: 'linear-gradient(135deg, rgba(42, 171, 238, 0.3), rgba(34, 158, 217, 0.2))',
                                            color: '#2AABEE',
                                            border: '3px solid #2AABEE'
                                        }}>
                                            <svg style={{ height: '50px', width: '50px' }} viewBox="0 0 24 24" fill="currentColor">
                                                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69a.2.2 0 00-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.36.74-.55 2.92-1.27 4.86-2.11 5.83-2.51 2.78-1.16 3.35-1.36 3.73-1.36.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.24 0 .38z" />
                                            </svg>
                                        </div>
                                    </div>
                                    <div style={{ textAlign: 'center' }}>
                                        <h2 style={{
                                            marginBottom: '12px',
                                            fontSize: '28px',
                                            fontWeight: 'bold',
                                            color: '#FFFFFF',
                                            fontFamily: "'Inter', sans-serif"
                                        }}>Telegram Channel</h2>
                                        <p style={{ marginBottom: '20px', color: 'rgba(255, 255, 255, 0.7)', fontSize: '16px' }}>Get updates & news</p>
                                        <p style={{
                                            fontSize: '18px',
                                            fontWeight: '700',
                                            color: '#2AABEE'
                                        }}>@realepicjackpot</p>
                                    </div>
                                </div>
                            </a>

                            {/* Facebook Card */}
                            <a href="https://facebook.com/epicjackpot" target="_blank" rel="noopener noreferrer"
                                style={{ textDecoration: 'none' }}
                            >
                                <div className="card" style={{
                                    background: 'linear-gradient(135deg, rgba(26, 20, 20, 0.95) 0%, rgba(18, 13, 13, 0.98) 100%)',
                                    border: '3px solid #1877F2',
                                    borderRadius: '16px',
                                    padding: '40px',
                                    cursor: 'pointer',
                                    boxShadow: `
                                        0 4px 8px rgba(0, 0, 0, 0.3),
                                        0 0 15px rgba(24, 119, 242, 0.2)
                                    `
                                }}>
                                    <div style={{
                                        marginBottom: '28px',
                                        display: 'flex',
                                        justifyContent: 'center'
                                    }}>
                                        <div style={{
                                            display: 'flex',
                                            height: '100px',
                                            width: '100px',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            borderRadius: '50%',
                                            background: 'linear-gradient(135deg, rgba(24, 119, 242, 0.3), rgba(12, 99, 212, 0.2))',
                                            color: '#1877F2',
                                            border: '3px solid #1877F2'
                                        }}>
                                            <svg style={{ height: '50px', width: '50px' }} viewBox="0 0 24 24" fill="currentColor">
                                                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                                            </svg>
                                        </div>
                                    </div>
                                    <div style={{ textAlign: 'center' }}>
                                        <h2 style={{
                                            marginBottom: '12px',
                                            fontSize: '28px',
                                            fontWeight: 'bold',
                                            color: '#FFFFFF',
                                            fontFamily: "'Montserrat', sans-serif"
                                        }}>Facebook</h2>
                                        <p style={{ marginBottom: '20px', color: 'rgba(255, 255, 255, 0.7)', fontSize: '16px' }}>Follow our page</p>
                                        <p style={{
                                            fontSize: '20px',
                                            fontWeight: '700',
                                            color: '#1877F2'
                                        }}>Epic Jackpot Official</p>
                                    </div>
                                </div>
                            </a>
                        </div>

                        {/* Payment Information Section */}
                        <div style={{
                            marginTop: '50px',
                            padding: '40px',
                            background: 'linear-gradient(135deg, rgba(26, 20, 20, 0.95) 0%, rgba(18, 13, 13, 0.98) 100%)',
                            border: '3px solid #D4AF37',
                            borderRadius: '16px',
                            boxShadow: `
                                0 4px 8px rgba(0, 0, 0, 0.3),
                                0 0 20px rgba(212, 175, 55, 0.25)
                            `,
                            textAlign: 'center'
                        }}>
                            <h3 style={{
                                fontSize: '28px',
                                fontWeight: 'bold',
                                marginBottom: '24px',
                                color: '#D4AF37',
                                fontFamily: "'Playfair Display', serif"
                            }}>Payment Methods</h3>

                            {/* Payment Icons */}
                            <div style={{
                                display: 'flex',
                                justifyContent: 'center',
                                alignItems: 'center',
                                gap: '32px',
                                marginBottom: '28px',
                                flexWrap: 'wrap'
                            }}>
                                <div style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '12px',
                                    padding: '16px 24px',
                                    background: 'rgba(0, 200, 83, 0.1)',
                                    borderRadius: '12px',
                                    border: '2px solid rgba(0, 200, 83, 0.3)'
                                }}>
                                    <img
                                        src="https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/Square_Cash_app_logo.svg/1200px-Square_Cash_app_logo.svg.png"
                                        alt="CashApp"
                                        style={{
                                            width: '48px',
                                            height: '48px',
                                            objectFit: 'contain'
                                        }}
                                    />
                                    <span style={{
                                        color: '#00C853',
                                        fontWeight: 'bold',
                                        fontSize: '20px'
                                    }}>CashApp</span>
                                </div>

                                <div style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '12px',
                                    padding: '16px 24px',
                                    background: 'rgba(0, 200, 83, 0.1)',
                                    borderRadius: '12px',
                                    border: '2px solid rgba(0, 200, 83, 0.3)'
                                }}>
                                    <img
                                        src="https://img.icons8.com/color/512/chime.png"
                                        alt="Chime"
                                        style={{
                                            width: '48px',
                                            height: '48px',
                                            objectFit: 'contain'
                                        }}
                                    />
                                    <span style={{
                                        color: '#00C853',
                                        fontWeight: 'bold',
                                        fontSize: '20px'
                                    }}>Chime</span>
                                </div>
                            </div>

                            <p style={{
                                fontSize: '18px',
                                color: '#FFFFFF',
                                lineHeight: '1.8',
                                marginBottom: '20px',
                                fontWeight: '500'
                            }}>
                                We accept payments in <span style={{ color: '#0B6623', fontWeight: 'bold' }}>CashApp</span> and <span style={{ color: '#0B6623', fontWeight: 'bold' }}>Chime</span> only.
                            </p>

                            <div style={{
                                marginTop: '24px',
                                padding: '24px',
                                background: 'rgba(212, 175, 55, 0.1)',
                                borderRadius: '12px',
                                border: '2px solid rgba(212, 175, 55, 0.3)'
                            }}>
                                <p style={{
                                    fontSize: '16px',
                                    color: 'rgba(255, 255, 255, 0.9)',
                                    lineHeight: '1.7',
                                    marginBottom: '0'
                                }}>
                                    For special requests including <span style={{ color: '#C0C0C0', fontWeight: 'bold' }}>Cash Deposits & Withdrawals</span>, <span style={{ color: '#C0C0C0', fontWeight: 'bold' }}>Bitcoin</span>, or <span style={{ color: '#C0C0C0', fontWeight: 'bold' }}>Special Games</span>, please DM us on Telegram or Facebook.
                                </p>
                            </div>
                        </div>

                        {/* Image Slider Section */}
                        <div className="mt-16 w-full max-w-4xl mx-auto px-4">
                            <h2 style={{
                                fontSize: '42px',
                                fontWeight: 'bold',
                                marginBottom: '50px',
                                textAlign: 'center',
                                fontFamily: "'Poppins', sans-serif",
                                color: '#D4AF37',
                                textShadow: '0 2px 4px rgba(0, 0, 0, 0.6)'
                            }}>Latest Cashouts & Jackpots</h2>
                            <div style={{
                                border: '3px solid #C41E3A',
                                borderRadius: '20px',
                                padding: '20px',
                                boxShadow: `
                                    0 4px 8px rgba(0, 0, 0, 0.3),
                                    0 0 20px rgba(196, 30, 58, 0.2)
                                `,
                                background: 'linear-gradient(135deg, rgba(26, 20, 20, 0.6) 0%, rgba(18, 13, 13, 0.7) 100%)'
                            }}>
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
                                                    <div style={{
                                                        overflow: 'hidden',
                                                        borderRadius: '12px',
                                                        border: '2px solid #D4AF37',
                                                        background: 'rgba(0, 0, 0, 0.6)',
                                                        boxShadow: '0 0 10px rgba(212, 175, 55, 0.2)'
                                                    }}>
                                                        <div className="aspect-[3/4] w-full relative">
                                                            <img
                                                                src={slide.image}
                                                                alt={slide.title}
                                                                className="h-full w-full object-cover transition-transform duration-500 hover:scale-110"
                                                                onError={(e) => { e.currentTarget.src = "/placeholder.svg" }}
                                                            />
                                                            <div style={{
                                                                position: 'absolute',
                                                                bottom: 0,
                                                                left: 0,
                                                                right: 0,
                                                                background: 'linear-gradient(to top, rgba(0, 0, 0, 0.95), transparent)',
                                                                padding: '16px'
                                                            }}>
                                                                <p style={{
                                                                    color: '#D4AF37',
                                                                    fontWeight: 'bold',
                                                                    fontSize: '18px',
                                                                    fontFamily: "'Inter', sans-serif"
                                                                }}>{slide.title}</p>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </CarouselItem>
                                        ))}
                                    </CarouselContent>
                                    <CarouselPrevious style={{
                                        background: 'rgba(212, 175, 55, 0.2)',
                                        border: '2px solid #D4AF37',
                                        color: '#D4AF37'
                                    }} className="hidden md:flex -left-12 hover:bg-[#D4AF37] hover:text-black" />
                                    <CarouselNext style={{
                                        background: 'rgba(212, 175, 55, 0.2)',
                                        border: '2px solid #D4AF37',
                                        color: '#D4AF37'
                                    }} className="hidden md:flex -right-12 hover:bg-[#D4AF37] hover:text-black" />
                                </Carousel>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Testimonials Section */}
                <Testimonials />

            </main>

            {/* Footer */}
            <footer style={{
                borderTop: '2px solid rgba(212, 175, 55, 0.3)',
                padding: '40px 32px',
                textAlign: 'center',
                background: 'linear-gradient(180deg, transparent, rgba(26, 20, 20, 0.8))'
            }}>
                <p style={{
                    color: '#C0C0C0',
                    fontSize: '15px',
                    fontWeight: '500'
                }}>© 2026 Epic Jackpot. All rights reserved. Play Responsibly</p>
            </footer>
        </div >
    );
}
