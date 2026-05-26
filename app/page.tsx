"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import Lenis from "@studio-freight/lenis";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.clearScrollMemory();

export default function Home() {
  const medleyRef = useRef(null);
  const boutiqueRef = useRef(null);
  const imageRef = useRef(null);
  const scissorRef = useRef(null);
  const cutLineRef = useRef(null);

  const [loading, setLoading] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);

  const [mousePosition, setMousePosition] = useState({
    x: 0,
    y: 0,
  });

  useEffect(() => {
    // LOADING
    setTimeout(() => {
      setLoading(false);
    }, 2200);

    // START FROM TOP
    window.scrollTo(0, 0);

    // LENIS
    const lenis = new Lenis({
      duration: 1.2,
      smoothWheel: true,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    // CURSOR GLOW
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: e.clientX,
        y: e.clientY,
      });
    };

    window.addEventListener("mousemove", handleMouseMove);

    // HERO TIMELINE
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".hero",
        start: "top top",
        end: "+=1800",
        scrub: 1.5,
        pin: true,
      },
    });

    // SCISSOR ENTER
    tl.fromTo(
      scissorRef.current,
      {
        y: -700,
        opacity: 0,
        scale: 0.4,
      },
      {
        y: -20,
        opacity: 1,
        scale: 1,
        duration: 2,
        ease: "power3.out",
      },
      0
    );

    // SPLIT TEXT
    tl.to(
      medleyRef.current,
      {
        x: -1100,
        opacity: 0,
        duration: 2,
        ease: "power3.inOut",
      },
      0.5
    );

    tl.to(
      boutiqueRef.current,
      {
        x: 1100,
        opacity: 0,
        duration: 2,
        ease: "power3.inOut",
      },
      0.5
    );

    // CUT LINE REMOVE
    tl.to(
      cutLineRef.current,
      {
        opacity: 0,
        y: -400,
        duration: 1.8,
        ease: "power3.out",
      },
      0.8
    );

    // SCISSOR EXIT
    tl.to(
      scissorRef.current,
      {
        opacity: 0,
        y: -900,
        scale: 0.8,
        duration: 2,
        ease: "power3.out",
      },
      1.2
    );

    // HERO IMAGE REVEAL
    tl.to(
      imageRef.current,
      {
        opacity: 1,
        scale: 1,
        duration: 2.5,
        ease: "power3.out",
      },
      1
    );

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      lenis.destroy();
      ScrollTrigger.killAll();
    };
  }, []);

  return (
    <main className="bg-black text-white overflow-hidden">
      {/* LOADING SCREEN */}
      {loading && (
        <div className="fixed inset-0 z-[9999] bg-black flex items-center justify-center">
          <motion.h1
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              duration: 1.5,
              ease: "easeOut",
            }}
            className="text-5xl md:text-[8rem] tracking-[0.35em] font-extralight text-white"
          >
            MEDLEY
          </motion.h1>
        </div>
      )}

      {/* CURSOR GLOW */}
      <div
        className="fixed pointer-events-none z-[999] w-[300px] h-[300px] rounded-full bg-pink-500/20 blur-[120px]"
        style={{
          left: mousePosition.x - 150,
          top: mousePosition.y - 150,
        }}
      />

      {/* HERO */}
      <section className="hero relative h-screen overflow-hidden">
        {/* HERO IMAGE */}
        <div
          ref={imageRef}
          className="absolute inset-0 opacity-0 scale-[1.4]"
        >
          <img
            src="/images/hero.jpg"
            className="w-full h-full object-cover"
          />

          <div className="absolute inset-0 bg-black/45" />
        </div>

        {/* GLOW */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-[700px] h-[700px] bg-pink-500/20 blur-[180px] rounded-full" />
        </div>

        {/* NAVBAR */}
        <nav className="absolute top-0 left-0 w-full z-50 backdrop-blur-md bg-black/10 border-b border-white/10">
          <div className="flex items-center justify-between px-6 md:px-10 py-6">
            {/* LOGO */}
            <h1 className="text-xl md:text-3xl tracking-[0.3em] font-light z-50">
              MEDLEY
            </h1>

            {/* DESKTOP MENU */}
            <div className="hidden md:flex gap-14 text-sm tracking-[0.25em] uppercase">
              <a href="#">Home</a>
              <a href="#">Collections</a>
              <a href="#">About</a>
              <a href="#">Contact</a>
            </div>

            {/* MOBILE BUTTON */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden z-50 flex flex-col gap-1"
            >
              <span
                className={`w-7 h-[2px] bg-white transition-all duration-300 ${
                  menuOpen ? "rotate-45 translate-y-[6px]" : ""
                }`}
              ></span>

              <span
                className={`w-7 h-[2px] bg-white transition-all duration-300 ${
                  menuOpen ? "opacity-0" : ""
                }`}
              ></span>

              <span
                className={`w-7 h-[2px] bg-white transition-all duration-300 ${
                  menuOpen ? "-rotate-45 -translate-y-[6px]" : ""
                }`}
              ></span>
            </button>
          </div>

          {/* MOBILE MENU */}
          <div
            className={`
              fixed inset-0 bg-black/95 backdrop-blur-2xl
              flex flex-col items-center justify-center
              gap-10 text-2xl tracking-[0.3em]
              transition-all duration-700
              md:hidden
              ${
                menuOpen
                  ? "opacity-100 visible"
                  : "opacity-0 invisible"
              }
            `}
          >
            <a
              href="#"
              onClick={() => setMenuOpen(false)}
              className="hover:text-pink-400 transition"
            >
              Home
            </a>

            <a
              href="#"
              onClick={() => setMenuOpen(false)}
              className="hover:text-pink-400 transition"
            >
              Collections
            </a>

            <a
              href="#"
              onClick={() => setMenuOpen(false)}
              className="hover:text-pink-400 transition"
            >
              About
            </a>

            <a
              href="#"
              onClick={() => setMenuOpen(false)}
              className="hover:text-pink-400 transition"
            >
              Contact
            </a>
          </div>
        </nav>

        {/* SCISSOR */}
        <div
          ref={scissorRef}
          className="absolute z-30 left-1/2 top-[26%] -translate-x-1/2"
        >
          <img
            src="/images/scissor.png"
            className="
            w-32
            md:w-48
            object-contain
            brightness-125
            contrast-125
            "
            style={{
              mixBlendMode: "screen",
              filter:
                "drop-shadow(0 0 20px rgba(255,255,255,0.15))",
            }}
          />
        </div>

        {/* HERO TEXT */}
        <div className="relative z-10 h-full flex items-center justify-center text-center px-4">
          {/* MEDLEY */}
          <h1
            ref={medleyRef}
            className="text-5xl sm:text-7xl md:text-[9rem] font-extralight tracking-[0.2em]"
          >
            MEDLEY
          </h1>

          {/* CUT LINE */}
          <div
            ref={cutLineRef}
            className="mx-5 md:mx-10 w-[2px] h-[140px] md:h-[240px] bg-pink-400 shadow-[0_0_25px_rgba(255,0,128,0.9)]"
          />

          {/* BOUTIQUE */}
          <h1
            ref={boutiqueRef}
            className="text-2xl sm:text-4xl md:text-5xl font-bold tracking-[0.25em]"
          >
            BOUTIQUE
          </h1>
        </div>

        {/* HERO SUBTEXT */}
        <div className="absolute bottom-24 w-full text-center z-20 px-4">
          <p className="tracking-[0.4em] text-zinc-300 text-xs md:text-sm uppercase">
            TRUST • ELEGANCE • FASHION
          </p>

          <button className="mt-8 border border-pink-400/40 px-10 py-4 rounded-full tracking-[0.2em] uppercase text-sm hover:bg-pink-500 transition duration-500">
            Explore Collection
          </button>
        </div>
      </section>

      {/* WELCOME */}
      <section className="min-h-screen flex items-center justify-center px-6 bg-black">
        <div className="text-center max-w-4xl">
          <motion.h2
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="text-4xl md:text-7xl font-extralight tracking-[0.2em]"
          >
            Welcome To Medley Boutique
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            viewport={{ once: true }}
            className="mt-10 text-zinc-400 text-lg leading-9"
          >
            Elegant collections. Premium fabrics.
            <br />
            Timeless styles crafted beautifully.
          </motion.p>
        </div>
      </section>

      {/* COLLECTIONS */}
      <section className="bg-black py-28 px-6 md:px-10">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-center text-2xl tracking-[0.4em] uppercase mb-20 text-zinc-200">
            Collections
          </h2>

          <div className="grid md:grid-cols-3 gap-10">
            {/* CARD 1 */}
            <motion.div
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
              viewport={{ once: true }}
              className="group relative overflow-hidden rounded-[30px] h-[500px]"
            >
              <img
                src="/images/card1.jpg"
                className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
              />

              <div className="absolute inset-0 bg-black/30" />

              <div className="absolute bottom-0 left-0 p-8">
                <h3 className="text-3xl font-light">
                  Elegant Collections
                </h3>
              </div>
            </motion.div>

            {/* CARD 2 */}
            <motion.div
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.2 }}
              viewport={{ once: true }}
              className="group relative overflow-hidden rounded-[30px] h-[500px]"
            >
              <img
                src="/images/card2.jpg"
                className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
              />

              <div className="absolute inset-0 bg-black/30" />

              <div className="absolute bottom-0 left-0 p-8">
                <h3 className="text-3xl font-light">
                  Premium Fabrics
                </h3>
              </div>
            </motion.div>

            {/* CARD 3 */}
            <motion.div
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.4 }}
              viewport={{ once: true }}
              className="group relative overflow-hidden rounded-[30px] h-[500px]"
            >
              <img
                src="/images/card3.jpg"
                className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
              />

              <div className="absolute inset-0 bg-black/30" />

              <div className="absolute bottom-0 left-0 p-8">
                <h3 className="text-3xl font-light">
                  Timeless Fashion
                </h3>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* VISIT US */}
      <section className="bg-black py-32 px-6 md:px-10 border-t border-white/10">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
          >
            <p className="tracking-[0.4em] uppercase text-pink-400 text-sm mb-6">
              Visit Us
            </p>

            <h2 className="text-5xl md:text-6xl font-extralight leading-tight">
              Experience Fashion
              <br />
              In Person
            </h2>

            <p className="mt-10 text-zinc-400 leading-8 text-lg">
              Step into Medley Boutique and discover timeless
              collections and elegant styles.
            </p>

            <a
              href="https://www.google.com/maps/dir//Medley+Boutique,+X43Q%2BF6C,+CLC+Works+Rd,+New+Colony,+Pallavaram,+Chennai,+Tamil+Nadu+600044"
              target="_blank"
            >
              <button className="mt-12 border border-pink-400/40 px-10 py-4 rounded-full tracking-[0.15em] uppercase text-sm hover:bg-pink-500 transition duration-500">
                Open In Maps
              </button>
            </a>
          </motion.div>

          {/* STORE IMAGE */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="relative overflow-hidden rounded-[40px] h-[650px]"
          >
            <img
              src="/images/hero.jpg"
              className="w-full h-full object-cover"
            />

            <div className="absolute inset-0 bg-black/20" />
          </motion.div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-10 border-t border-white/10 text-center text-zinc-500 tracking-[0.2em] text-sm">
        © 2026 MEDLEY BOUTIQUE • ALL RIGHTS RESERVED
      </footer>

      {/* WHATSAPP */}
      <a
        href="https://wa.me/919841144055"
        target="_blank"
        className="fixed bottom-8 right-8 z-50"
      >
        <div className="w-16 h-16 rounded-full bg-green-500 flex items-center justify-center shadow-[0_0_30px_rgba(34,197,94,0.6)] hover:scale-110 transition duration-300">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 32 32"
            fill="white"
            className="w-8 h-8"
          >
            <path d="M16.002 3C8.821 3 3 8.821 3 16.002c0 2.574.748 5.084 2.166 7.24L3 29l5.93-2.118A12.93 12.93 0 0 0 16.002 29C23.18 29 29 23.179 29 16.002 29 8.821 23.18 3 16.002 3z" />
          </svg>
        </div>
      </a>
    </main>
  );
}