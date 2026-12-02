import AnimatedIcon from './AnimatedIcon';

export default function FloatingWhatsApp() {
  return (
    <a
      href="https://wa.me/919324114939"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp with Puranik & Associates"
      className="hidden md:flex fixed bottom-6 right-6 z-40 w-13 h-13 rounded-full bg-imperial-forest hover:bg-primary text-on-primary shadow-xl items-center justify-center border border-champagne/40 transition-transform duration-250 hover:scale-105 group"
    >
      <AnimatedIcon
        name="chat"
        animation="pop"
        size={24}
        className="text-champagne-light"
        pulseLoop
      />
    </a>
  );
}
