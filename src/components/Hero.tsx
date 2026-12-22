import type { CSSProperties } from "react";
import { EMAIL_URL, INSTAGRAM_URL } from "../data/site";
import { InstagramIcon, MailIcon } from "./icons";
import { OpenHours } from "./OpenHours";
import { ButtonLink, Marker } from "./ui";

const delay = (ms: number) => ({ "--delay": `${ms}ms` }) as CSSProperties;

export function Hero() {
  return (
    <section id="top" className="wrap pt-7 pb-20 sm:pt-10 lg:pt-10 lg:pb-32">
      <div className="@container">
        <h1 className="display display-fit hero-title">
          <span className="hero-rise block" style={delay(40)}>
            Your Website{" "}
          </span>
          <span className="hero-rise block" style={delay(140)}>
            <Marker>Never</Marker> Closes.
          </span>
        </h1>
      </div>

      <div className="mt-7 grid gap-10 sm:mt-10 lg:mt-12 lg:grid-cols-2 lg:gap-16">
        <div className="hero-rise" style={delay(260)}>
          <p className="max-w-[36rem] text-[1.0625rem] leading-[1.55] sm:text-xl sm:leading-[1.5]">
            Custom, high-converting websites built with deep market research and tailored{" "}
            <span className="whitespace-nowrap">strategy—</span>for local businesses and independent
            pros. Transparent pricing from $250 to $3,000+ depending on your project scope.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <ButtonLink href={INSTAGRAM_URL} icon={<InstagramIcon width={22} height={22} />}>
              DM Us on Instagram
            </ButtonLink>
            <ButtonLink href={EMAIL_URL} variant="outline" icon={<MailIcon width={22} height={22} />}>
              Send an Email
            </ButtonLink>
          </div>
        </div>

        <div className="hero-rise" style={delay(380)}>
          <OpenHours />
        </div>
      </div>
    </section>
  );
}
