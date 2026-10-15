import familyCelebration from "@/assets/family-celebration.png";
import { weddingData } from "@/data/wedding";
import { Reveal } from "@/components/ui/vintage";

function Diya() {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="0.8" aria-hidden="true">
      <path d="M10 2 C14 7 13 9 10 10 C7 9 6 7 10 2Z" fill="currentColor" fillOpacity="0.25" />
      <path d="M2 12 H18 C16 18 4 18 2 12Z" fill="currentColor" fillOpacity="0.12" />
      <path d="M1 12 H19" />
    </svg>
  );
}

function FamilySignature({ first, last }: { first: string; last: string }) {
  return (
    <div className="family-signature">
      <span>{first}</span>
      <svg viewBox="0 0 90 45" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden="true">
        <path d="M2 35 C18 40 31 38 45 32 C30 22 27 12 35 9 C40 7 43 10 45 14 C49 7 56 7 59 12 C64 20 54 27 45 32 C62 38 73 38 88 32" />
      </svg>
      <span>{last}</span>
    </div>
  );
}

function FamilySprig({ className }: { className: string }) {
  return (
    <svg
      viewBox="0 0 64 104"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="0.9"
      aria-hidden="true"
    >
      <path d="M8 104 C25 81 35 42 40 8" />
      <path d="M22 86 C9 80 6 70 10 62 C21 67 25 77 22 86Z M30 64 C17 56 16 46 20 38 C31 45 33 55 30 64Z M28 74 C41 72 49 64 50 56 C38 56 30 64 28 74Z M36 46 C49 44 56 36 58 28 C46 28 38 36 36 46Z M40 30 C32 22 32 12 38 6 C45 14 44 23 40 30Z" />
      <path
        d="M22 86 L11 64 M30 64 L21 40 M28 74 L48 57 M36 46 L56 29 M40 30 L38 8"
        opacity="0.5"
      />
    </svg>
  );
}

export function WeddingFamily() {
  const families = [
    {
      role: "Parents of the Bride",
      names: weddingData.bride.family.replace(/^Daughter of /, ""),
      message: (
        <>
          With <em>joy</em> in our hearts, we welcome you to share this day with our family.
        </>
      ),
    },
    {
      role: "Parents of the Groom",
      names: weddingData.groom.family.replace(/^Son of /, ""),
      message: (
        <>
          Your <em>blessings</em> mean everything to us. Thank you for standing with our children.
        </>
      ),
    },
  ];
  return (
    <section id="family" className="family-section" aria-labelledby="family-title">
      <Reveal className="family-header">
        <p className="family-eyebrow">Together with</p>
        <h2 id="family-title">With our families</h2>
      </Reveal>
      <Reveal>
        <img
          src={familyCelebration}
          alt="Watercolor illustration of the couple and their families celebrating in festive Indian attire"
          width={1024}
          height={768}
          loading="lazy"
          className="family-illustration"
        />
      </Reveal>
      <Reveal className="family-divider">
        <span />
        <svg
          viewBox="0 0 24 30"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.9"
          aria-hidden="true"
        >
          <path d="M12 9 C8 5 5 6 3 8 L12 11 L21 8 C19 6 16 5 12 9Z" />
          <circle cx="12" cy="6" r="3" fill="currentColor" fillOpacity="0.2" />
          <path d="M7 12 H17 M8 14 C2 18 4 26 8 27 H16 C20 26 22 18 16 14Z M5 21 H19" />
        </svg>
        <span />
      </Reveal>
      <div className="family-details">
        {families.map((family, i) => (
          <div key={family.role}>
            {i === 1 && (
              <Reveal>
                <FamilySignature first="Better" last="together" />
              </Reveal>
            )}
            <Reveal className="family-parent-group" delay={i * 100}>
              <h3 className="family-role">
                <Diya />
                <span>{family.role}</span>
                <Diya />
              </h3>
              <p className="family-names">
                {family.names.split(" & ").map((name, index) => (
                  <span key={name}>
                    {index > 0 && <span className="family-amp">&</span>}
                    {name}
                  </span>
                ))}
              </p>
              <p className="family-message">{family.message}</p>
            </Reveal>
          </div>
        ))}
      </div>
      <Reveal className="family-closing">
        <FamilySprig className="family-sprig" />
        <FamilySignature first="together" last="forever" />
        <FamilySprig className="family-sprig family-sprig-right" />
      </Reveal>
    </section>
  );
}
