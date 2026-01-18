import React, { useState, useEffect } from 'react';

const ALL_TESTIMONIALS = [
    { name: "Sarah J.", text: "I never thought I'd win this big! The instant payout feature is a game-changer. Absolutely loving the vibe here.", character: "char1.png" },
    { name: "Mike T.", text: "The interface is so smooth and the graphics are next level. Best jackpot site I've played on in years!", character: "char2.png" },
    { name: "Jessica R.", text: "Customer support helped me out immediately when I had a question. Great service and even better games.", character: "char3.png" },
    { name: "David K.", text: "Just hit a major jackpot on Mega Fortune! This site is legit. 10/10 would recommend to anyone.", character: "char4.png" },
    { name: "Emily W.", text: "Love the daily bonuses. It keeps things exciting even when I'm just playing for fun. Super generous!", character: "char1.png" },
    { name: "Chris B.", text: "Mobile play is flawless. I can spin a few reels heavily on my commute and it works perfectly everytime.", character: "char2.png" },
    { name: "Amanda L.", text: "The variety of games is insane. I find something new to play every single day. Never gets boring.", character: "char3.png" },
    { name: "Robert P.", text: "Finally a site that treats loyal players right. The VIP rewards are actually worth it here.", character: "char4.png" },
    { name: "Lisa M.", text: "Withdrawals are super fast. I had my winnings in my account within minutes. Trustworthy and reliable.", character: "char1.png" },
    { name: "Tom H.", text: "The community here is great. Love the live tournaments and the competitive spirit. So much fun!", character: "char2.png" },
    { name: "Rachel G.", text: "Epic Jackpot lives up to its name. The thrill of the spin is unmatched. My new favorite hobby.", character: "char3.png" },
    { name: "Kevin S.", text: "Fair odds and transparent rules. I feel safe playing here, which is the most important thing for me.", character: "char4.png" },
    { name: "Nicole D.", text: "The design is beautiful, feels like a real casino. Immerse trully immersive experience.", character: "char1.png" },
    { name: "Brian F.", text: "Got a huge win on my birthday! This site brought me some serious luck. unique experience.", character: "char2.png" },
    { name: "Ashley C.", text: "Simple to sign up and get started. No complicated hoops to jump through. Just pure gaming fun.", character: "char3.png" },
    { name: "Mark O.", text: "I've tried many sites, but nothing compares to the polish and speed of Epic Jackpot. It's in a league of its own.", character: "char4.png" },
    { name: "Samantha Y.", text: "The 'Star Blast' game is addictive in the best way. Can't stop playing! Highly recommended.", character: "char1.png" },
    { name: "Daniel V.", text: "Great detailed graphics and sound effects. It really sets the mood for a big win night.", character: "char2.png" }
];

export default function Testimonials() {
    const [displayedTestimonials, setDisplayedTestimonials] = useState([]);

    useEffect(() => {
        // Randomly select 4 unique testimonials
        const shuffled = [...ALL_TESTIMONIALS].sort(() => 0.5 - Math.random());
        setDisplayedTestimonials(shuffled.slice(0, 4));
    }, []);

    const borderColors = ['#D4AF37', '#C41E3A', '#0B6623', '#C0C0C0'];

    return (
        <div className="w-full max-w-6xl mx-auto px-4 py-16" style={{ marginTop: '60px' }}>
            <h2 style={{
                fontSize: '42px',
                fontWeight: 'bold',
                marginBottom: '60px',
                textAlign: 'center',
                fontFamily: "'Poppins', sans-serif",
                color: '#D4AF37',
                textShadow: '0 2px 4px rgba(0, 0, 0, 0.6)'
            }}>
                What Winners Are Saying
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {displayedTestimonials.map((t, index) => {
                    const borderColor = borderColors[index % borderColors.length];

                    return (
                        <div
                            key={index}
                            style={{
                                background: 'linear-gradient(135deg, rgba(26, 20, 20, 0.95) 0%, rgba(18, 13, 13, 0.98) 100%)',
                                border: `3px solid ${borderColor}`,
                                borderRadius: '16px',
                                padding: '28px',
                                backdropFilter: 'blur(10px)',
                                boxShadow: `
                                    0 4px 8px rgba(0, 0, 0, 0.3),
                                    0 0 15px rgba(${borderColor === '#D4AF37' ? '212, 175, 55' : borderColor === '#C41E3A' ? '196, 30, 58' : borderColor === '#0B6623' ? '11, 102, 35' : '192, 192, 192'}, 0.2)
                                `,
                                position: 'relative',
                                overflow: 'hidden'
                            }}
                            className="group"
                        >
                            <div className="flex flex-col h-full" style={{ position: 'relative', zIndex: 1 }}>
                                {/* Stars */}
                                <div style={{
                                    marginBottom: '16px',
                                    color: borderColor
                                }}>
                                    <div className="flex gap-1">
                                        {[...Array(5)].map((_, i) => (
                                            <svg key={i} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" style={{
                                                width: '18px',
                                                height: '18px'
                                            }}>
                                                <path fillRule="evenodd" d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.007 5.404.433c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.433 2.082-5.006z" clipRule="evenodd" />
                                            </svg>
                                        ))}
                                    </div>
                                </div>

                                {/* Testimonial Text */}
                                <p style={{
                                    color: 'rgba(255, 255, 255, 0.9)',
                                    fontStyle: 'italic',
                                    marginBottom: '24px',
                                    flexGrow: 1,
                                    lineHeight: '1.6',
                                    fontSize: '14px',
                                    fontWeight: '500'
                                }}>
                                    "{t.text}"
                                </p>

                                {/* User Info with Character Image */}
                                <div className="flex items-center gap-3 mt-auto">
                                    <div style={{
                                        width: '50px',
                                        height: '50px',
                                        borderRadius: '50%',
                                        overflow: 'hidden',
                                        border: `3px solid ${borderColor}`,
                                        boxShadow: `0 0 10px rgba(${borderColor === '#D4AF37' ? '212, 175, 55' : borderColor === '#C41E3A' ? '196, 30, 58' : borderColor === '#0B6623' ? '11, 102, 35' : '192, 192, 192'}, 0.3)`
                                    }}>
                                        <img
                                            src={`/characters/${t.character}`}
                                            alt={t.name}
                                            style={{
                                                width: '100%',
                                                height: '100%',
                                                objectFit: 'cover'
                                            }}
                                            onError={(e) => {
                                                // Fallback to initials if image doesn't load
                                                e.currentTarget.style.display = 'none';
                                                e.currentTarget.parentElement.innerHTML = `<div style="width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; background: linear-gradient(135deg, ${borderColor}, rgba(0,0,0,0.5)); color: white; font-weight: bold; font-size: 20px; font-family: 'Inter', sans-serif;">${t.name.charAt(0)}</div>`;
                                            }}
                                        />
                                    </div>
                                    <div>
                                        <p style={{
                                            color: '#FFFFFF',
                                            fontWeight: 'bold',
                                            fontSize: '15px',
                                            marginBottom: '2px',
                                            fontFamily: "'Inter', sans-serif"
                                        }}>{t.name}</p>
                                        <p style={{
                                            color: borderColor,
                                            fontSize: '12px',
                                            fontWeight: '600'
                                        }}>Verified Winner</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
