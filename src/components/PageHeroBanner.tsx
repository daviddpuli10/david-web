interface PageHeroBannerProps {
  label: string;
  title: string;
  subtitle: string;
}

export function PageHeroBanner({ label, title, subtitle }: PageHeroBannerProps) {
  return (
    <section
      className="relative border-b-[3px] border-brand-green-light"
      style={{
        background:
          "radial-gradient(ellipse 80% 130% at 15% 50%, #253347 0%, #1a2332 65%)",
      }}
    >
      <div className="relative mx-auto max-w-[900px] px-4 sm:px-6 lg:px-8 py-7 sm:py-9 md:py-12">
        {/* Label */}
        <p
          className="uppercase text-brand-green-light mb-2.5 font-sans font-medium tracking-[0.15em]"
          style={{ fontSize: "11px" }}
        >
          {label}
        </p>

        {/* Title */}
        <h1
          className="text-[24px] md:text-[36px] font-bold font-sans text-white my-[10px]"
          style={{ lineHeight: 1.2 }}
        >
          {title}
        </h1>

        {/* Subtitle */}
        <p
          className="text-[14px] md:text-[16px] font-sans"
          style={{
            color: "rgba(255,255,255,0.65)",
            maxWidth: "560px",
            lineHeight: 1.6,
          }}
        >
          {subtitle}
        </p>
      </div>
    </section>
  );
}
