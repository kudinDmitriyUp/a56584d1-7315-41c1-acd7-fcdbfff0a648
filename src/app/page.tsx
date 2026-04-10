"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import AboutMetric from '@/components/sections/about/AboutMetric';
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FeatureCardTwentyEight from '@/components/sections/feature/FeatureCardTwentyEight';
import FooterBaseCard from '@/components/sections/footer/FooterBaseCard';
import HeroSplit from '@/components/sections/hero/HeroSplit';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import TestimonialCardSix from '@/components/sections/testimonial/TestimonialCardSix';
import { Award, Sparkles, Users } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="directional-hover"
        defaultTextAnimation="background-highlight"
        borderRadius="rounded"
        contentWidth="small"
        sizing="largeSizeMediumTitles"
        background="none"
        cardStyle="inset"
        primaryButtonStyle="double-inset"
        secondaryButtonStyle="solid"
        headingFontWeight="extrabold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleApple
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "About",
          id: "about",
        },
        {
          name: "Classes",
          id: "classes",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="Popelushka"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplit
      background={{
        variant: "gradient-bars",
      }}
      title="Dance with Soul at Popelushka"
      description="Discover the art of movement in our premier dance club. Expert instruction, supportive community, and a stage waiting for you."
      buttons={[
        {
          text: "Join Our Club",
          href: "#contact",
        },
        {
          text: "Explore Classes",
          href: "#classes",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/young-woman-standing-universe-texture-projection_23-2149512137.jpg"
      imageAlt="Professional dance performer"
      mediaAnimation="slide-up"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/contemporary-dance-performance_1385-1579.jpg",
          alt: "Contemporary dance performance",
        },
        {
          src: "http://img.b2bpic.net/free-photo/talented-male-performing-tights_23-2148252979.jpg",
          alt: "Talented male performing in tights",
        },
        {
          src: "http://img.b2bpic.net/free-photo/black-model-posing_23-2148171712.jpg",
          alt: "Black model posing",
        },
        {
          src: "http://img.b2bpic.net/free-photo/unrecognizable-graceful-dancer-leotard-with-spread-arms-from_23-2148252987.jpg",
          alt: "Unrecognizable graceful dancer in leotard",
        },
        {
          src: "http://img.b2bpic.net/free-photo/cool-dancer-guy_1163-1399.jpg",
          alt: "Cool dancer guy",
        },
      ]}
      avatarText="Join 500+ happy dancers"
      marqueeItems={[
        {
          type: "text",
          text: "Ballet",
        },
        {
          type: "text",
          text: "Contemporary",
        },
        {
          type: "text",
          text: "Jazz Funk",
        },
        {
          type: "text",
          text: "Hip Hop",
        },
        {
          type: "text",
          text: "Tango",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <AboutMetric
      useInvertedBackground={true}
      title="Our Impact in Numbers"
      metrics={[
        {
          icon: Users,
          label: "Active Dancers",
          value: "500+",
        },
        {
          icon: Award,
          label: "Years Experience",
          value: "15",
        },
        {
          icon: Sparkles,
          label: "Annual Shows",
          value: "20",
        },
      ]}
      metricsAnimation="blur-reveal"
    />
  </div>

  <div id="classes" data-section="classes">
      <FeatureCardTwentyEight
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      features={[
        {
          id: "1",
          title: "Classical Ballet",
          subtitle: "Foundation for elegance",
          category: "Beginner",
          value: "Learn precision and poise",
        },
        {
          id: "2",
          title: "Contemporary",
          subtitle: "Freedom of movement",
          category: "Intermediate",
          value: "Expressive modern techniques",
        },
        {
          id: "3",
          title: "Jazz Funk",
          subtitle: "High energy rhythm",
          category: "All Levels",
          value: "Dynamic and fun performance",
        },
      ]}
      title="Explore Our Dance Programs"
      description="From classical ballet to contemporary rhythm, our diverse curriculum caters to all skill levels."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardSix
      textboxLayout="default"
      useInvertedBackground={true}
      testimonials={[
        {
          id: "1",
          name: "Elena K.",
          handle: "@elena_dance",
          testimonial: "The atmosphere is incredible!",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-beautiful-stylish-young-woman-biting-her-finger_158538-3911.jpg",
        },
        {
          id: "2",
          name: "Mark S.",
          handle: "@mark_moves",
          testimonial: "Best instructors in the city.",
          imageSrc: "http://img.b2bpic.net/free-photo/woman-bettering-bow-her-boyfriend_329181-5699.jpg",
        },
        {
          id: "3",
          name: "Sarah J.",
          handle: "@sarah_ballet",
          testimonial: "Variety keeps training fresh.",
          imageSrc: "http://img.b2bpic.net/free-photo/joyful-woman-white-top-green-shirt-sunglasses-rises-hand-smiles-widely-isolated-yellow-background_197531-29226.jpg",
        },
        {
          id: "4",
          name: "David W.",
          handle: "@david_dances",
          testimonial: "Feels like a second home.",
          imageSrc: "http://img.b2bpic.net/free-photo/male-modern-style-dancer_1163-1408.jpg",
        },
        {
          id: "5",
          name: "Nina R.",
          handle: "@nina_rhythm",
          testimonial: "Great for starting journey.",
          imageSrc: "http://img.b2bpic.net/free-photo/rythmic-gymnast-posing-with-ribbon_23-2148144098.jpg",
        },
      ]}
      title="Voices of Our Community"
      description="See why our members love dancing with us."
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplitForm
      useInvertedBackground={false}
      title="Join Popelushka Today"
      description="Ready to take the first step? Fill out the form and our team will contact you soon."
      inputs={[
        {
          name: "name",
          type: "text",
          placeholder: "Your Name",
          required: true,
        },
        {
          name: "email",
          type: "email",
          placeholder: "Your Email",
          required: true,
        },
      ]}
      textarea={{
        name: "message",
        placeholder: "How can we help?",
        rows: 4,
        required: true,
      }}
      imageSrc="http://img.b2bpic.net/free-photo/attractive-woman-dancing-star_23-2147651832.jpg"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseCard
      logoText="Popelushka"
      columns={[
        {
          title: "Company",
          items: [
            {
              label: "About Us",
              href: "#about",
            },
            {
              label: "Classes",
              href: "#classes",
            },
          ],
        },
        {
          title: "Support",
          items: [
            {
              label: "Contact",
              href: "#contact",
            },
            {
              label: "Privacy Policy",
              href: "#",
            },
          ],
        },
      ]}
      copyrightText="© 2025 | Popelushka Dance Club"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
