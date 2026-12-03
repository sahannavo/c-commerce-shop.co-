import Image from "next/image";
import Link from "next/link";
import { TextReveal } from "@/components/ui/TextReveal";

const DRESS_STYLES = [
  {
    name: "Casual",
    href: "/shop/casual",
    colSpan: "md:col-span-4",
    imageUrl: "/images/styles/casual.png",
  },
  {
    name: "Formal",
    href: "/shop/formal",
    colSpan: "md:col-span-8",
    imageUrl: "/images/styles/formal.png",
  },
  {
    name: "Party",
    href: "/shop/party",
    colSpan: "md:col-span-8",
    imageUrl: "/images/styles/party.jpg",
  },
  {
    name: "Gym",
    href: "/shop/gym",
    colSpan: "md:col-span-4",
    imageUrl: "/images/styles/gym.png",
  },
];

export function DressStyleBento() {
  return (
    <section className="max-w-[1240px] mx-auto px-4 sm:px-6 py-8 sm:py-12">
      <div className="bg-surface-muted rounded-[28px] sm:rounded-[40px] px-6 py-10 sm:p-16">
        <TextReveal
          as="h2"
          text="BROWSE BY DRESS STYLE"
          staggerMs={65}
          className="font-display text-3xl sm:text-5xl text-center text-black uppercase mb-8 sm:mb-14"
        />

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-5">
          {DRESS_STYLES.map((style) => (
            <Link
              key={style.name}
              href={style.href}
              className={`group relative h-[190px] sm:h-[289px] rounded-[20px] bg-white overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl ${style.colSpan}`}
            >
              <Image
                src={style.imageUrl}
                alt={`${style.name} dress style`}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover object-center group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-white/85 via-white/30 to-transparent" />
              <span className="relative z-10 inline-block pt-5 pl-6 sm:pt-6 sm:pl-9 text-2xl sm:text-4xl font-bold text-black">
                {style.name}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
