import { createRoot } from "react-dom/client";
import ReviewsGallery, { LogoMarquee } from "./components/ReviewsGallery";
import { servers } from "./data/servers";

const reviewRoot = document.getElementById("reviews-gallery-root");
if (reviewRoot) {
  createRoot(reviewRoot).render(
    <ReviewsGallery
      headingClassName="hero-title"
      background="transparent"
      servers={servers}
    />,
  );
}

const suiteRoot = document.getElementById("bot-suite-marquee-root");
if (suiteRoot) {
  createRoot(suiteRoot).render(
    <LogoMarquee
      items={[
        { name: "Music" },
        { name: "Security" },
        { name: "Greet" },
        { name: "Ping" },
        { name: "Ticket" },
        { name: "Level" },
      ]}
      label="The Aurex suite"
      secondsPerItem={7}
      reverse={false}
    />,
  );
}
