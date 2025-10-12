'use client';

import Image from "next/image";
import PokedexCard from "@/components/PokedexCard";
import { motion } from "framer-motion";

const calligraphyTexts = ["Serendipity", "Ephemeral", "Luminous"];

export default function Home() {
  return (
    <>
      <main className="relative flex flex-col items-center justify-center min-h-screen bg-gray-100">
        <Image
          src="/milkyway.jpg"
          fill
          alt="Random image"
          className="object-cover"
        />
        <div className="z-10 text-white text-center">
          <h1 className="text-4xl font-bold mb-4">Scroll Down</h1>
          <p>to see the Pokedex Card</p>
        </div>
      </main>
      <section className="relative flex items-center justify-center min-h-screen py-8">
        <Image
          src="/milkyway.jpg"
          fill
          alt="Random grayscale image"
          className="object-cover"
        />
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="container mx-auto px-4 relative"
        >
          <div className="flex flex-nowrap justify-center gap-8">
            <PokedexCard text={calligraphyTexts[0]} backContent={<>제주도의<br />해변가</>} showButton={true} linkUrl="https://visitkorea.vercel.app/" />
            <PokedexCard text={calligraphyTexts[1]} backContent={<>영화추천</>} showButton={true} linkUrl="https://movie-site-six-sandy.vercel.app/" />
            <PokedexCard text={calligraphyTexts[2]} backContent={<>날씨</>} showButton={true} linkUrl="https://nextjs-weather-app-blush.vercel.app/" />
          </div>
        </motion.div>
      </section>
    </>
  );
}