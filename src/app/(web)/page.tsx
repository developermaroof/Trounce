import Features from "@/components/web/features";
import Hero from "@/components/web/hero";
import HeroSplit from "@/components/web/hero-split";
import Integration from "@/components/web/integrations";
import Timeline from "@/components/web/timeline";
import TrustedByCompanies from "@/components/web/trusted-by-companies";
import type { Metadata } from "next";
import {
  BarChart,
  Database,
  Layers,
  PieChart,
  SquareKanban
} from "lucide-react";
import Cta from "@/components/web/cta";
import Stats from "@/components/web/stats";
import Testimonials from "@/components/web/testimonials";
import Faqs from "@/components/web/faqs";
import FeaturesTwo from "@/components/web/features-two";
import ProfessionalTabs from "@/components/web/professionaltabs";
import Servicechatbot from "@/components/web/servicechatbot";
import CommunityService from "@/components/web/servicechatbot";
import AdvanceProfileCard from "@/components/web/advanceprofilecard";

const heroContent = {
  title: "AI meets Social Media",
  description: "Push a button, post on all socials. Social media - using AI.",
  primaryButtonText: "Start for free",
  primaryButtonUrl: "/signup",
  secondaryButtonText: "Sign In",
  secondaryButtonUrl: "/login",
  tabs: [
    {
      title: "Insights",
      icon: <SquareKanban />,
      image:
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&h=800&fit=crop&q=80"
    },
    {
      title: "Metrics",
      icon: <BarChart />,
      image:
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&h=800&fit=crop&q=80"
    },
    {
      title: "Trends",
      icon: <PieChart />,
      image:
        "https://images.unsplash.com/photo-1543286386-713bdd548da4?w=1200&h=800&fit=crop&q=80"
    },
    {
      title: "Sources",
      icon: <Database />,
      image:
        "https://images.unsplash.com/photo-1518770660439-4636190af475?w=1200&h=800&fit=crop&q=80"
    },
    {
      title: "Models",
      icon: <Layers />,
      image:
        "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=1200&h=800&fit=crop&q=80"
    }
  ]
};

const featuresContent = {
  heading: "Why Choose Our Platform",
  description: "A premium experience built for modern professional websites.",
  features: [
    {
      title: "Smart Automation",
      description:
        "AI powered workflows that save time and increase productivity.",
      accent: "linear-gradient(90deg,#6366f1,#22d3ee)"
    },
    {
      title: "Enterprise Security",
      description: "End-to-end encryption and secure architecture.",
      accent: "linear-gradient(90deg,#f97316,#fb7185)"
    },
    {
      title: "Premium UI Experience",
      description: "Glassmorphism design with smooth micro-interactions.",
      accent: "linear-gradient(90deg,#10b981,#34d399)"
    },
    {
      title: "Scalable Architecture",
      description: "Built to grow with your business seamlessly.",
      accent: "linear-gradient(90deg,#a855f7,#ec4899)"
    }
  ]
};

const timelineContent = {
  heading: "Experience the difference with us",
  description:
    "We believe in creating lasting partnerships with our clients, focusing on long-term success through collaborative innovation and dedicated support.",
  buttons: {
    primary: {
      text: "Sign In",
      url: "/login"
    },
    secondary: {
      text: "Start For Free",
      url: "/signup"
    }
  },
  features: [
    {
      image:
        "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=600&h=400&fit=crop&q=80",
      title: "Dedicated Support",
      description:
        "Expanded operations to 5 new countries, reaching millions of new users."
    },
    {
      image:
        "https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=600&h=400&fit=crop&q=80",
      title: "Series B Funding",
      description:
        "Secured $50M in Series B funding to accelerate product development."
    },
    {
      image:
        "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&h=400&fit=crop&q=80",
      title: "Product Launch",
      description: "Successfully launched our flagship product to market."
    },
    {
      image:
        "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=600&h=400&fit=crop&q=80",
      title: "Company Founded",
      description: "Started with a vision to revolutionize the industry."
    }
  ]
};

const heroContent1 = {
  heading: "Ecommerce too? Yes sir!",
  description:
    "Integrate your shop and produce professional graphics in seconds.",
  buttons: {
    primary: {
      text: "Start Free",
      url: "/signup"
    },
    secondary: {
      text: "See Examples",
      url: "#features"
    }
  },
  image: {
    src: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1000&h=700&fit=crop&q=80",
    alt: "Ecommerce integration preview"
  },

  reverse: false
};

const heroContent2 = {
  heading: "Captions, hashtags? AI-generated.",
  description:
    "Produce captions, long blogs, or generate hashtags. All generated through your short description.",
  buttons: {
    primary: {
      text: "Try AI Tools",
      url: "/signup"
    },
    secondary: {
      text: "See How It Works",
      url: "#features"
    }
  },
  image: {
    src: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1000&h=700&fit=crop&q=80",
    alt: "AI caption generator UI"
  },
  reverse: true
};

const heroContent3 = {
  heading: "Schedule on socials. For your clients too.",
  description:
    "Collaborate with teams or clients to plan and review campaigns together.",
  buttons: {
    primary: {
      text: "Start Scheduling",
      url: "/signup"
    },
    secondary: {
      text: "For Agencies",
      url: "#pricing"
    }
  },
  image: {
    src: "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?w=1000&h=700&fit=crop&q=80",
    alt: "Social media calendar interface"
  },
  reverse: false
};

const faqItems = [
  {
    id: "faq-1",
    question: "What is a FAQ?",
    answer:
      "A FAQ is a list of frequently asked questions and answers on a particular topic."
  },
  {
    id: "faq-2",
    question: "What is the purpose of a FAQ?",
    answer:
      "The purpose of a FAQ is to provide answers to common questions and help users find the information they need quickly and easily."
  },
  {
    id: "faq-3",
    question: "How do I create a FAQ?",
    answer:
      "To create a FAQ, you need to compile a list of common questions and answers on a particular topic and organize them in a clear and easy-to-navigate format."
  },
  {
    id: "faq-4",
    question: "What are the benefits of a FAQ?",
    answer:
      "The benefits of a FAQ include providing quick and easy access to information, reducing the number of support requests, and improving the overall user experience."
  },
  {
    id: "faq-5",
    question: "How should I organize my FAQ?",
    answer:
      "You should organize your FAQ in a logical manner, grouping related questions together and ordering them from most basic to more advanced topics."
  },
  {
    id: "faq-6",
    question: "How long should FAQ answers be?",
    answer:
      "FAQ answers should be concise and to the point, typically a few sentences or a short paragraph is sufficient for most questions."
  },
  {
    id: "faq-7",
    question: "Should I include links in my FAQ?",
    answer:
      "Yes, including links to more detailed information or related resources can be very helpful for users who want to learn more about a particular topic."
  }
];

export const metadata: Metadata = {
  title: "Content Management - Trounce",
  description:
    "Manage all your creative assets and posts in one place with Trounce's powerful content management system."
};
function Home() {
  return (
    <>
      {/* <Hero {...heroContent} /> */}
      <ProfessionalTabs tabs={heroContent.tabs} />
      <TrustedByCompanies />
      <CommunityService />
      {/* <AdvanceProfileCard/> */}
      <Features {...featuresContent} />
      <Integration />
      <Timeline {...timelineContent} />
      <Stats />
      <HeroSplit {...heroContent1} />
      <HeroSplit {...heroContent2} />
      <HeroSplit {...heroContent3} />
      <Faqs
        heading="Got Questions?"
        description="We’ve got answers. Everything you need to know about the platform."
        items={faqItems}
      />
      <Testimonials />
      <FeaturesTwo />
      <Cta />
    </>
  );
}

export default Home;
