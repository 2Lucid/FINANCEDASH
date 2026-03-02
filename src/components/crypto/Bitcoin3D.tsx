"use client"

import { useEffect, useState } from "react"

export function Bitcoin3D() {
    const [rotation, setRotation] = useState(0)

    useEffect(() => {
        const interval = setInterval(() => {
            setRotation(prev => (prev + 1) % 360)
        }, 50)

        return () => clearInterval(interval)
    }, [])

    return (
        <div className="relative w-64 h-64 perspective-1000">
            <div
                className="absolute inset-0 preserve-3d"
                style={{
                    transform: `rotateY(${rotation}deg) rotateX(15deg)`,
                    transition: 'transform 0.05s linear'
                }}
            >
                {/* Bitcoin coin */}
                <div className="absolute inset-0 rounded-full bg-gradient-to-br from-amber-400 via-yellow-500 to-orange-600 shadow-2xl border-8 border-yellow-600/30 flex items-center justify-center">
                    {/* Bitcoin symbol */}
                    <div className="text-8xl font-bold text-white drop-shadow-lg">
                        ₿
                    </div>
                    {/* Inner glow */}
                    <div className="absolute inset-4 rounded-full border-4 border-yellow-300/20"></div>
                </div>

                {/* Side edge effect */}
                <div
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-orange-700 to-amber-600 opacity-50"
                    style={{
                        transform: 'translateZ(-20px)',
                    }}
                ></div>
            </div>

            {/* Floating particles */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                {[...Array(8)].map((_, i) => (
                    <div
                        key={i}
                        className="absolute w-2 h-2 bg-yellow-400/30 rounded-full animate-float"
                        style={{
                            left: `${Math.random() * 100}%`,
                            top: `${Math.random() * 100}%`,
                            animationDelay: `${i * 0.5}s`,
                            animationDuration: `${3 + Math.random() * 2}s`
                        }}
                    ></div>
                ))}
            </div>

            <style jsx>{`
                .perspective-1000 {
                    perspective: 1000px;
                }
                .preserve-3d {
                    transform-style: preserve-3d;
                }
                @keyframes float {
                    0%, 100% {
                        transform: translateY(0px) scale(1);
                        opacity: 0;
                    }
                    50% {
                        transform: translateY(-50px) scale(1.5);
                        opacity: 0.6;
                    }
                }
                .animate-float {
                    animation: float 4s ease-in-out infinite;
                }
            `}</style>
        </div>
    )
}
