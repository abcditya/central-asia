import { useEffect, useRef, useState } from "react";

const StatisticsSection = () => {
  const [hasAnimated, setHasAnimated] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  const stats = [
    { number: 5, label: "Negara" },
    { number: 6, label: "Tokoh Besar" },
    { number: 1400, label: "Tahun Besar", suffix: "+" },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated) {
          setHasAnimated(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, [hasAnimated]);

  return (
    <section ref={sectionRef} className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {stats.map((stat, index) => (
            <StatCounter
              key={index}
              target={stat.number}
              label={stat.label}
              suffix={stat.suffix}
              delay={index * 0.1}
              shouldAnimate={hasAnimated}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

interface StatCounterProps {
  target: number;
  label: string;
  suffix?: string;
  delay: number;
  shouldAnimate: boolean;
}

const StatCounter = ({ target, label, suffix = "", delay, shouldAnimate }: StatCounterProps) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!shouldAnimate) return;

    const duration = 2000; // 2 seconds
    const startTime = Date.now() + delay * 1000;
    const timer = setInterval(() => {
      const now = Date.now();
      const elapsed = now - startTime;

      if (elapsed < 0) return;

      if (elapsed < duration) {
        const progress = elapsed / duration;
        // Ease out cubic function for smooth deceleration
        const easeOut = 1 - Math.pow(1 - progress, 3);
        setCount(Math.floor(easeOut * target));
      } else {
        setCount(target);
        clearInterval(timer);
      }
    }, 16); // ~60fps

    return () => clearInterval(timer);
  }, [target, delay, shouldAnimate]);

  return (
    <div
      className="text-center animate-slide-up"
      style={{ animationDelay: `${delay}s` }}
    >
      <div className="text-5xl md:text-6xl font-bold text-primary mb-2">
        {count}
        {suffix}
      </div>
      <div className="text-lg font-semibold text-muted-foreground">{label}</div>
    </div>
  );
};

export default StatisticsSection;
