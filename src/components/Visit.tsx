"use client";

import AnimateOnScroll from "./AnimateOnScroll";
import { Peaks } from "./Ridge";

const events = [
  { title: "Happy Birthday Jesus", date: "Sunday, December 20, 2026 • 9:45 AM", image: "/happy-birthday-jesus.png", description: "Join Bow Baptist Children's Ministry as we celebrate the birth of Jesus!" },
  { title: "Christmas Movie Night", date: "Tuesday, December 22, 2026 • 5:00 PM", image: "/movie-night.png", description: "Enjoy a Christmas movie, hot cocoa and Christmas cookies! Every child in attendance will go home with gifts while supplies last." },
  { title: "Ladies Bible Study", date: "Saturday, January 9, 2027 • 1:00 PM", image: "/ladies-bible-study.png", description: "Join us for Ladies Bible Study in the Fellowship Hall." },
];

export default function Visit() {
  return (
    <section id="visit" className="py-24 md:py-28 bg-cream">
      <div className="max-w-7xl mx-auto px-6">
        <AnimateOnScroll>
          <div className="text-center mb-10">
            <span className="inline-block text-xs font-bold tracking-[0.22em] uppercase text-gold mb-3">Special Events</span>
            <Peaks className="text-gold-light mb-5 mx-auto" />
            <h2 className="font-serif text-4xl md:text-5xl font-semibold text-text-dark">Upcoming Events</h2>
          </div>
        </AnimateOnScroll>
        <div className="grid md:grid-cols-3 gap-8 items-start">
          {events.map((event) => (
            <AnimateOnScroll key={event.title}>
              <article className="bg-warm-white rounded-2xl overflow-hidden shadow-sm ring-1 ring-navy-deep/[.06]">
                <img src={event.image} alt={event.title + " — " + event.date} className="w-full h-auto object-contain block" />
                <div className="p-6">
                  <p className="text-sm font-bold text-gold mb-2">{event.date}</p>
                  <h3 className="font-serif text-2xl font-semibold text-text-dark mb-3">{event.title}</h3>
                  <p className="text-text-light leading-relaxed">{event.description}</p>
                </div>
              </article>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
