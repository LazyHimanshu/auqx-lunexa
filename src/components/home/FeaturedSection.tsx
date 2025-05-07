
import ScrollAnimate from "../ScrollAnimate";

const logos = [
  { name: "TechCrunch", width: 140 },
  { name: "Forbes", width: 110 },
  { name: "Bloomberg", width: 150 },
  { name: "CoinDesk", width: 140 },
  { name: "CryptoNews", width: 150 },
];

const FeaturedSection = () => {
  return (
    <section className="py-16 border-t border-b border-border/30">
      <div className="container mx-auto px-4">
        <ScrollAnimate>
          <p className="text-center text-sm text-foreground/60 mb-10">FEATURED IN</p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16">
            {logos.map((logo) => (
              <div
                key={logo.name}
                className="flex items-center justify-center"
                style={{ width: logo.width }}
              >
                <p className="text-2xl font-light opacity-40 tracking-tight">{logo.name}</p>
              </div>
            ))}
          </div>
        </ScrollAnimate>
      </div>
    </section>
  );
};

export default FeaturedSection;
