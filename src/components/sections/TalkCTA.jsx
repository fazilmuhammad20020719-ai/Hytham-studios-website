import Title from '../ui/Title';
import Reveal from '../ui/Reveal';
import Icon from '../ui/Icon';
import SmartLink from '../ui/SmartLink';
import { whatsappHref } from '../../data/site';

export default function TalkCTA() {
  return (
    <section className="section overflow-hidden">
      <div className="orb left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 !opacity-20" />
      <div className="container-x relative text-center">
        <Reveal><span className="eyebrow">No forms needed</span></Reveal>
        <Title text="Skip the form, let’s *talk.*" className="display mt-5 text-[40px] sm:text-[60px] lg:text-[76px]" />
        <Reveal delay={0.1}>
          <p className="lead mx-auto mt-6 max-w-xl">Send us a WhatsApp message with your idea and goals. A real person replies, usually within the hour.</p>
        </Reveal>
        <Reveal delay={0.2} className="mt-10 flex flex-col items-center gap-4">
          <SmartLink href={whatsappHref()} className="group relative inline-flex items-center gap-3 rounded-pill bg-lime py-3 pl-3 pr-7 text-[16px] font-semibold text-night transition-transform duration-500 ease-expo hover:-translate-y-1">
            <span className="relative grid h-11 w-11 place-items-center rounded-full bg-ink text-lime">
              <span className="absolute inset-0 animate-pulseRing rounded-full bg-lime/60" />
              <Icon name="whatsapp" className="relative h-5 w-5" />
            </span>
            WhatsApp message
          </SmartLink>
          <span className="font-mono text-[12px] text-white/45">You’ll continue in the WhatsApp app or web.</span>
        </Reveal>
      </div>
    </section>
  );
}
