"use client";

import React, { useEffect, useRef } from "react";

const Background = () => {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        let animationFrameId: number;
        let stars: Star[] = [];
        let width = window.innerWidth;
        let height = window.innerHeight;

        // Mouse interaction
        let mouseX = width / 2;
        let mouseY = height / 2;
        let targetX = width / 2;
        let targetY = height / 2;

        const handleResize = () => {
            width = window.innerWidth;
            height = window.innerHeight;
            canvas.width = width;
            canvas.height = height;
            initStars();
        };

        const handleMouseMove = (e: MouseEvent) => {
            targetX = e.clientX;
            targetY = e.clientY;
        };

        class Star {
            x: number;
            y: number;
            z: number;
            size: number;
            color: string;

            constructor() {
                this.x = (Math.random() - 0.5) * width * 2;
                this.y = (Math.random() - 0.5) * height * 2;
                this.z = Math.random() * width;
                this.size = Math.random() * 2;

                // Randomly assign colors: white, or slight red tint
                this.color = Math.random() > 0.9 ? "#F42328" : "#ffffff";
            }

            update(speed: number) {
                this.z -= speed;
                if (this.z <= 0) {
                    this.z = width;
                    this.x = (Math.random() - 0.5) * width * 2;
                    this.y = (Math.random() - 0.5) * height * 2;
                }
            }

            draw() {
                if (!ctx) return;

                // Perspective projection
                const sx = (this.x / this.z) * width + width / 2;
                const sy = (this.y / this.z) * height + height / 2;

                // Mouse parallax effect
                const parallaxX = (mouseX - width / 2) * 0.05 * (width / this.z);
                const parallaxY = (mouseY - height / 2) * 0.05 * (width / this.z);

                const r = (1 - this.z / width) * this.size * 2;

                if (sx + parallaxX > 0 && sx + parallaxX < width && sy + parallaxY > 0 && sy + parallaxY < height) {
                    ctx.fillStyle = this.color;
                    ctx.beginPath();
                    ctx.arc(sx + parallaxX, sy + parallaxY, r, 0, Math.PI * 2);
                    ctx.fill();

                    // Glow effect for larger/closer stars
                    if (r > 1.5) {
                        ctx.shadowBlur = 10;
                        ctx.shadowColor = this.color;
                    } else {
                        ctx.shadowBlur = 0;
                    }
                }
            }
        }

        const initStars = () => {
            stars = [];
            const numStars = Math.floor((width * height) / 2000); // Adjust density
            for (let i = 0; i < numStars; i++) {
                stars.push(new Star());
            }
        };

        const animate = () => {
            if (!ctx) return;

            // Smooth mouse movement
            mouseX += (targetX - mouseX) * 0.05;
            mouseY += (targetY - mouseY) * 0.05;

            // Clear canvas with trail effect
            ctx.fillStyle = "rgba(13, 13, 12, 0.3)";
            ctx.fillRect(0, 0, width, height);

            stars.forEach((star) => {
                star.update(2); // Speed
                star.draw();
            });

            // Draw nebula/galaxy glow (simplified as a radial gradient following mouse primarily)
            // Or static centers

            // Center Nebula (Red/Black)
            const gradient = ctx.createRadialGradient(width / 2, height / 2, 0, width / 2, height / 2, width);
            gradient.addColorStop(0, "rgba(244, 35, 40, 0.02)");
            gradient.addColorStop(0.5, "rgba(0, 0, 0, 0)");
            ctx.fillStyle = gradient;
            ctx.fillRect(0, 0, width, height);

            animationFrameId = requestAnimationFrame(animate);
        };

        window.addEventListener("resize", handleResize);
        window.addEventListener("mousemove", handleMouseMove);

        handleResize();
        animate();

        return () => {
            window.removeEventListener("resize", handleResize);
            window.removeEventListener("mousemove", handleMouseMove);
            cancelAnimationFrame(animationFrameId);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            className="fixed inset-0 z-[-1] pointer-events-none"
        />
    );
};

export { Background };
