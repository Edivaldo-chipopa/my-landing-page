import { EMAIL, EMAIL_URL, INSTAGRAM_HANDLE, INSTAGRAM_URL } from "../data/site";
import { InstagramIcon, MailIcon } from "./icons";
import { ButtonLink, Logo, Marker, Reveal } from "./ui";

export function Footer() {
  return (
    <footer className="wrap">
      <div className="@container border-t-3 border-ink pt-14 pb-20 sm:pt-20 lg:pt-24 lg:pb-32">
        <Reveal>
          <h2 className="display display-fit leading-[0.97]">
            Ready to <br />
            <Marker stroke="phrase">launch yours</Marker>
            <span className="ml-[0.035em]">?</span>
          </h2>
        </Reveal>

        <Reveal
          delay={140}
          className="mt-9 grid gap-8 sm:mt-14 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center lg:gap-16"
        >
          <p className="max-w-[30rem] text-xl leading-snug sm:text-2xl sm:leading-snug">
            Tell us about your business and we’ll point you to the right package.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <ButtonLink size="lg" href={INSTAGRAM_URL} icon={<InstagramIcon width={26} height={26} />}>
              DM Us on Instagram
            </ButtonLink>
            <ButtonLink
              size="lg"
              variant="outline"
              href={EMAIL_URL}
              icon={<MailIcon width={26} height={26} />}
            >
              Email Us Directly
            </ButtonLink>
          </div>
        </Reveal>
      </div>

      <div className="flex flex-col gap-5 border-t border-rule py-8 text-base sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
        <Logo />
        <ul className="flex flex-col gap-x-8 gap-y-2 font-semibold sm:flex-row">
          <li>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block py-1 underline-offset-4 hover:underline"
            >
              {INSTAGRAM_HANDLE}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </li>
          <li>
            <a href={EMAIL_URL} className="inline-block py-1 underline-offset-4 hover:underline">
              {EMAIL}
            </a>
          </li>
        </ul>
        <p className="text-ink-soft">© {new Date().getFullYear()} Main Street Sites</p>
      </div>
    </footer>
  );
}
