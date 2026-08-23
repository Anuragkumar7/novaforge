import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { LoadingScreen } from "@/components/layout/loading-screen";
import { AuroraBackground } from "@/components/effects/aurora-background";
import { Particles } from "@/components/effects/particles";
import { MouseTrail } from "@/components/effects/mouse-trail";
import { Spotlight } from "@/components/effects/spotlight";
import { NoiseOverlay } from "@/components/effects/noise-overlay";
import { CustomCursor } from "@/components/effects/custom-cursor";
import { CommandPalette } from "@/components/command/command-palette";
import { ChatWidget } from "@/components/chat/chat-widget";

export default function StudioLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <LoadingScreen />
      <AuroraBackground />
      <Particles />
      <MouseTrail />
      <Spotlight />
      <NoiseOverlay />
      <CustomCursor />
      <Navbar />
      <main className="relative z-10 flex-1">{children}</main>
      <Footer />
      <CommandPalette />
      <ChatWidget />
    </>
  );
}
