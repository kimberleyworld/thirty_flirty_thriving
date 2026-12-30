import Image from "next/image";
import { WordArt } from "./artwork";

const whatsappGroup = "https://chat.whatsapp.com/K91WpxeMB663OeGjTHcEB1";
const imagePath = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH || ""}${path}`;

const bulletList = "slide-bullets list-disc space-y-3 pl-[1.35em] text-[clamp(1.15rem,3vw,2rem)] leading-snug sm:space-y-5";
const rsvpButton = "rsvp-button inline-flex min-h-11 items-center justify-center border border-[#777] bg-[#eee] px-4 py-2 text-center text-base text-black shadow-[inset_1px_1px_0_white] hover:bg-[#ddd]";

type Photo = { src: string; alt: string };
type SlideProps = { revealed: number };

function revealClass(visible: boolean) {
  return visible ? "reveal-bounce" : "invisible";
}

function PhotoStrip({ photos, revealed, firstStep, cover = false, revealAll = false }: { photos: Photo[]; revealed: number; firstStep: number; cover?: boolean; revealAll?: boolean }) {
  return (
    <div className={`grid gap-3 ${cover ? "grid-cols-3" : "grid-cols-2"}`}>
      {photos.map((photo, index) => (
        <div key={photo.src} className={cover || revealAll ? undefined : revealClass(revealed >= firstStep + index)} aria-hidden={!cover && !revealAll && revealed < firstStep + index}>
          <div className={`relative overflow-hidden ${cover ? "aspect-[3/4]" : "aspect-square"}`}>
            <Image
              src={imagePath(photo.src)}
              alt={photo.alt}
              fill
              sizes={cover ? "(min-width: 640px) 250px, 28vw" : "(min-width: 640px) 160px, 38vw"}
              className="object-cover"
            />
          </div>
        </div>
      ))}
    </div>
  );
}

export function Cover({ revealed }: SlideProps) {
  return (
    <div className="cover-slide mx-auto w-full text-center">
      <WordArt title="You're invited to my 30th" mobileLines={["You're invited", "to my 30th"]} />
      <p className="cover-subtitle mt-1 text-[clamp(1.15rem,3.2vw,2rem)] sm:mt-3">Sat 24th April - ppt party - save the date</p>
      <div className="cover-photos mx-auto mt-7 w-full max-w-[min(750px,max(180px,calc((100dvh-400px)*1.8)))] sm:mt-8">
        <PhotoStrip cover revealed={revealed} firstStep={2} photos={[
          { src: "/images/baby1.jpeg", alt: "Baby sitting in a blue dress" },
          { src: "/images/airguitar.jpeg", alt: "Child holding a toy guitar" },
          { src: "/images/baby2.jpeg", alt: "Baby surrounded by wrapping paper and presents" },
        ]} />
      </div>
    </div>
  );
}

export function Signup({ revealed }: SlideProps) {
  return (
    <div className="mx-auto w-full">
      <WordArt title="See you there!" level={2} />
      <div className="slide-layout mt-5 grid gap-6 sm:mt-8 sm:grid-cols-[minmax(0,1fr)_minmax(0,0.65fr)] sm:items-center sm:gap-10">
        <div>
          <p className="rsvp-copy">Please RSVP by clicking the button below which will add you to the WhatsApp group. just important party updates.</p>
          <div>
            {whatsappGroup ? (
              <a className={rsvpButton} href={whatsappGroup} target="_blank" rel="noreferrer">RSVP</a>
            ) : (
              <button type="button" className={`${rsvpButton} cursor-not-allowed`} disabled>RSVP</button>
            )}
          </div>
        </div>
        <PhotoStrip revealed={revealed} firstStep={3} revealAll photos={[
          { src: "/images/snow3.jpeg", alt: "Fluffy cat relaxing on a blanket" },
          { src: "/images/shoe.jpeg", alt: "Silver shoe in colorful party lights" },
        ]} />
      </div>
    </div>
  );
}

export function Premise({ revealed }: SlideProps) {
  return (
    <div className="plan-slide mx-auto w-full">
      <WordArt title="The plan" level={2} />
      <div className="slide-layout plan-layout mt-5 grid gap-7 sm:mt-8 sm:items-center">
        <p className={`plan-copy ${revealClass(revealed >= 1)}`} aria-hidden={revealed < 1}>
          Watch some interesting presentations on things people find interesting and then hang out.
        </p>
        <div className="premise-photos grid gap-2">
          <Image src={imagePath("/images/snow1.jpeg")} alt="Person holding a mug beside a cat" width={320} height={144} className={`h-32 w-full object-cover object-[center_70%] lg:h-36 ${revealClass(revealed >= 2)}`} aria-hidden={revealed < 2} />
          <Image src={imagePath("/images/aboutaboy.jpeg")} alt="A scene from About a Boy" width={320} height={144} className={`h-32 w-full object-cover object-[center_42%] lg:h-36 ${revealClass(revealed >= 3)}`} aria-hidden={revealed < 3} />
          <Image src={imagePath("/images/vest.jpeg")} alt="Person wearing a red knitted vest and holding a mug" width={320} height={144} className={`h-32 w-full object-cover lg:h-36 ${revealClass(revealed >= 4)}`} aria-hidden={revealed < 4} />
        </div>
      </div>
    </div>
  );
}

export function TopicIdeas({ revealed }: SlideProps) {
  return (
    <div className="mx-auto w-full">
      <WordArt title="Topic ideas" level={2} />
      <div className="slide-layout topic-layout mt-5 grid gap-6 sm:mt-8 sm:items-center">
        <ul className={bulletList}>
          <li className={revealClass(revealed >= 1)} aria-hidden={revealed < 1}>The mechanics of the clicky pen</li>
          <li className={revealClass(revealed >= 2)} aria-hidden={revealed < 2}>The National Grid</li>
          <li className={revealClass(revealed >= 3)} aria-hidden={revealed < 3}>The origins of Donk</li>
          <li className={revealClass(revealed >= 4)} aria-hidden={revealed < 4}>etc...</li>
        </ul>
        <Image src={imagePath("/images/clicky-pen.svg")} alt="Clip art of a retractable ballpoint pen" width={180} height={264} className="slide-pen mx-auto h-32 w-auto sm:h-60" />
      </div>
    </div>
  );
}

export function Presenting({ revealed }: SlideProps) {
  return (
    <div className="mx-auto w-full">
      <WordArt title="Want to present?" level={2} />
      <div className="slide-layout mt-5 grid gap-6 sm:mt-8 sm:items-center">
        <ul className={bulletList}>
          <li className={revealClass(revealed >= 1)} aria-hidden={revealed < 1}>make your slide show and send to me pre party or bring a memory stick</li>
          <li className={revealClass(revealed >= 2)} aria-hidden={revealed < 2}>presentations should be no longer than 5 minutes.</li>
          <li className={revealClass(revealed >= 4)} aria-hidden={revealed < 4}>dm me if you want to present, first come first serve, limited slots!!!</li>
        </ul>
        <Image src={imagePath("/images/30-Flirty-Thriving-Playlist.gif")} alt="An animated scene from 13 Going on 30" width={496} height={258} unoptimized className="h-auto w-full" />
      </div>
    </div>
  );
}

export function PartyDetails({ revealed }: SlideProps) {
  return (
    <div className="mx-auto w-full">
      <WordArt title="Details" level={2} />
      <ul className={`${bulletList} mt-5 sm:mt-8`}>
        <li className={revealClass(revealed >= 1)} aria-hidden={revealed < 1}><strong>Date:</strong>Saturday 24th April</li>
        <li className={revealClass(revealed >= 2)} aria-hidden={revealed < 2}><strong>Time:</strong>7:30pm (presentations will commence towards the start of eve) - late</li>
        <li className={revealClass(revealed >= 3)} aria-hidden={revealed < 3}><strong>Location:</strong>probs my house - to be confirmed</li>
        <li className={revealClass(revealed >= 4)} aria-hidden={revealed < 4}><strong>Dress code:</strong>presentation attire</li>
        <li className={revealClass(revealed >= 5)} aria-hidden={revealed < 5}>BYOB there will be some snacks but eat dinner before.</li>
      </ul>
    </div>
  );
}
