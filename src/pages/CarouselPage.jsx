
import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import { Button } from "@/components/ui/button"
import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
} from "@/components/ui/carousel"
import Autoplay from "embla-carousel-autoplay"

export default function CarouselPage() {
    const [api, setApi] = useState()
    const [current, setCurrent] = useState(0)

    const slides = [
        {
            id: 1,
            image: "/slot-machine-jackpot-winner-celebration.jpg",
            title: "Mega Jackpot Winner!",
            description: "Congratulations to our latest $1M winner",
        },
        {
            id: 2,
            image: "/roulette-wheel-spinning-casino.jpg",
            title: "Roulette Royale",
            description: "Experience the thrill of the wheel",
        },
        {
            id: 3,
            image: "/poker-cards-royal-flush.jpg",
            title: "Poker Championship",
            description: "Join our weekly poker tournaments",
        },
        {
            id: 4,
            image: "/dice-golden-casino-game.jpg",
            title: "Lucky Dice Roll",
            description: "Roll your way to fortune",
        },
        {
            id: 5,
            image: "/bingo-game-winner-celebration.jpg",
            title: "Bingo Bonanza",
            description: "Play and win every hour",
        },
    ]

    const featuredGames = [
        "Fire Kirin.png",
        "Game Room.jpg",
        "Juwa 777.png",
        "Milky Way.jpg",
        "Orion Stars.svg",
        "Ultra Panda.webp",
    ]

    useEffect(() => {
        if (!api) return

        setCurrent(api.selectedScrollSnap())

        api.on("select", () => {
            setCurrent(api.selectedScrollSnap())
        })
    }, [api])

    return (
        <div className="min-h-screen bg-background">
            {/* Header */}
            <header className="border-b border-border">
                <div className="mx-auto max-w-7xl px-6 py-6 lg:px-8">
                    <Link to="/" className="inline-flex items-center gap-2 text-2xl font-bold">
                        <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                            Epic Jackpot
                        </span>
                    </Link>
                </div>
            </header>

            {/* Hero Section */}
            <section className="relative overflow-hidden border-b border-border">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-background to-secondary/20" />
                <div className="relative mx-auto max-w-7xl px-6 py-16 lg:px-8">
                    <div className="text-center">
                        <h1 className="text-balance text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
                            Featured Games & Winners
                        </h1>
                        <p className="mx-auto mt-4 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
                            Check out our latest promotions and big winners
                        </p>
                    </div>
                </div>
            </section>

            {/* Carousel Section */}
            <section className="mx-auto max-w-6xl px-6 py-16 lg:px-8">
                <Carousel
                    setApi={setApi}
                    opts={{
                        align: "start",
                        loop: true,
                    }}
                    plugins={[
                        Autoplay({
                            delay: 3000,
                            stopOnInteraction: false,
                        }),
                    ]}
                    className="w-full"
                >
                    <CarouselContent>
                        {slides.map((slide) => (
                            <CarouselItem key={slide.id}>
                                <div className="relative overflow-hidden rounded-2xl border border-border bg-card">
                                    <div className="aspect-[2/1] w-full">
                                        <img
                                            src={slide.image || "/placeholder.svg"}
                                            onError={(e) => {
                                                e.currentTarget.src = "/placeholder.svg"
                                            }}
                                            alt={slide.title}
                                            className="h-full w-full object-cover"
                                        />
                                    </div>
                                    <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
                                    <div className="absolute bottom-0 left-0 right-0 p-8">
                                        <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                                            {slide.title}
                                        </h2>
                                        <p className="mt-2 text-pretty text-lg text-muted-foreground">{slide.description}</p>
                                    </div>
                                </div>
                            </CarouselItem>
                        ))}
                    </CarouselContent>
                    <CarouselPrevious className="left-4" />
                    <CarouselNext className="right-4" />
                </Carousel>

                {/* Slide Indicators */}
                <div className="mt-8 flex justify-center gap-2">
                    {slides.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => api?.scrollTo(index)}
                            className={`h-2 rounded-full transition-all duration-300 ${current === index ? "w-8 bg-primary" : "w-2 bg-border hover:bg-primary/50"
                                }`}
                            aria-label={`Go to slide ${index + 1}`}
                        />
                    ))}
                </div>

                {/* Featured Games */}
                <section className="mx-auto max-w-6xl px-6 py-12 lg:px-8">
                    <h3 className="text-2xl font-bold mb-6">Featured Games</h3>
                    <div className="grid grid-cols-3 sm:grid-cols-6 gap-4">
                        {featuredGames.map((file) => {
                            const name = file.replace(/\.[^/.]+$/, "")
                            return (
                                <div key={file} className="flex flex-col items-center gap-2">
                                    <img
                                        src={encodeURI(`/games/${file}`)}
                                        alt={name}
                                        onError={(e) => (e.currentTarget.src = "/placeholder.svg")}
                                        className="h-16 w-16 rounded-lg object-contain"
                                    />
                                    <span className="text-sm text-muted-foreground text-center">{name}</span>
                                </div>
                            )
                        })}
                    </div>
                </section>
            </section>

            {/* CTA Section */}
            <section className="border-t border-border bg-gradient-to-br from-primary/10 via-background to-secondary/10">
                <div className="mx-auto max-w-7xl px-6 py-16 sm:py-24 lg:px-8">
                    <div className="text-center">
                        <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                            Ready to Join the Action?
                        </h2>
                        <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
                            Start playing now and become our next big winner
                        </p>
                        <div className="mt-10 flex items-center justify-center gap-6">
                            <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
                                Play Now
                            </Button>
                            <Button size="lg" variant="outline" asChild>
                                <Link to="/">Back to Home</Link>
                            </Button>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}
