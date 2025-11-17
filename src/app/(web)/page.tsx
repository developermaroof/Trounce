import Features from "@/components/web/features";
import Hero from "@/components/web/hero";
import HeroSplit from "@/components/web/hero-split";
import Integration from "@/components/web/integrations";
import Timeline from "@/components/web/timeline";
import TrustedByCompanies from "@/components/web/trusted-by-companies";
import placeholder from "@/assets/placeholder.svg";
import {
  BarChart,
  Database,
  Layers,
  PieChart,
  SquareKanban,
} from "lucide-react";
import Cta from "@/components/web/cta";
import Stats from "@/components/web/stats";
import Testimonials from "@/components/web/testimonials";
import Faqs from "@/components/web/faqs";
import FeaturesTwo from "@/components/web/features-two";
import { Loading } from "@/components/shared/loading";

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
      image: placeholder,
    },
    {
      title: "Metrics",
      icon: <BarChart />,
      image: placeholder,
    },
    {
      title: "Trends",
      icon: <PieChart />,
      image: placeholder,
    },
    {
      title: "Sources",
      icon: <Database />,
      image: placeholder,
    },
    {
      title: "Models",
      icon: <Layers />,
      image: placeholder,
    },
  ],
};

const featuresContent = {
  heading: "Create social media content. Faster.",
  description:
    "We help you generate and post content quickly - both manually and automatically.",
  feature1: {
    title: "AI Writing",
    description:
      "Our AI assistant helps you generate marketing text for social media posts or blogs in 26 languages.",
    image: placeholder,
  },
  feature2: {
    title: "Automation",
    description:
      "Plan, schedule and approve content at optimal times. Even for years upfront.",
    image: placeholder,
  },
  feature3: {
    title: "Scheduling",
    description:
      "Instant recommendations on performance or reach with automated reporting.",
    image: placeholder,
  },
  feature4: {
    title: "Analytics",
    description:
      "Ensuring fast loading times and smooth performance through optimized code and assets.",
    image: placeholder,
  },
};

const timelineContent = {
  heading: "Experience the difference with us",
  description:
    "We believe in creating lasting partnerships with our clients, focusing on long-term success through collaborative innovation and dedicated support.",
  buttons: {
    primary: {
      text: "Sign In",
      url: "/login",
    },
    secondary: {
      text: "Start For Free",
      url: "/signup",
    },
  },
  features: [
    {
      image: placeholder,
      title: "Dedicated Support",
      description:
        "Expanded operations to 5 new countries, reaching millions of new users.",
    },
    {
      image: placeholder,
      title: "Series B Funding",
      description:
        "Secured $50M in Series B funding to accelerate product development.",
    },
    {
      image: placeholder,
      title: "Product Launch",
      description: "Successfully launched our flagship product to market.",
    },
    {
      image: placeholder,
      title: "Company Founded",
      description: "Started with a vision to revolutionize the industry.",
    },
  ],
};

const heroContent1 = {
  heading: "Ecommerce too? Yes sir!",
  description:
    "Integrate your shop and produce professional graphics in seconds.",
  buttons: {
    primary: {
      text: "Start Free",
      url: "/start",
    },
    secondary: {
      text: "See Examples",
      url: "/examples",
    },
  },
  image: {
    src: placeholder,
    alt: "Ecommerce integration preview",
  },
  reverse: false,
};

const heroContent2 = {
  heading: "Captions, hashtags? AI-generated.",
  description:
    "Produce captions, long blogs, or generate hashtags. All generated through your short description.",
  buttons: {
    primary: {
      text: "Try AI Tools",
      url: "/tools",
    },
    secondary: {
      text: "See How It Works",
      url: "/how-it-works",
    },
  },
  image: {
    src: placeholder,
    alt: "AI caption generator UI",
  },
  reverse: true,
};

const heroContent3 = {
  heading: "Schedule on socials. For your clients too.",
  description:
    "Collaborate with teams or clients to plan and review campaigns together.",
  buttons: {
    primary: {
      text: "Start Scheduling",
      url: "/schedule",
    },
    secondary: {
      text: "For Agencies",
      url: "/agencies",
    },
  },
  image: {
    src: placeholder,
    alt: "Social media calendar interface",
  },
  reverse: false,
};

const faqItems = [
  {
    id: "faq-1",
    question: "What is a FAQ?",
    answer:
      "A FAQ is a list of frequently asked questions and answers on a particular topic.",
  },
  {
    id: "faq-2",
    question: "What is the purpose of a FAQ?",
    answer:
      "The purpose of a FAQ is to provide answers to common questions and help users find the information they need quickly and easily.",
  },
  {
    id: "faq-3",
    question: "How do I create a FAQ?",
    answer:
      "To create a FAQ, you need to compile a list of common questions and answers on a particular topic and organize them in a clear and easy-to-navigate format.",
  },
  {
    id: "faq-4",
    question: "What are the benefits of a FAQ?",
    answer:
      "The benefits of a FAQ include providing quick and easy access to information, reducing the number of support requests, and improving the overall user experience.",
  },
  {
    id: "faq-5",
    question: "How should I organize my FAQ?",
    answer:
      "You should organize your FAQ in a logical manner, grouping related questions together and ordering them from most basic to more advanced topics.",
  },
  {
    id: "faq-6",
    question: "How long should FAQ answers be?",
    answer:
      "FAQ answers should be concise and to the point, typically a few sentences or a short paragraph is sufficient for most questions.",
  },
  {
    id: "faq-7",
    question: "Should I include links in my FAQ?",
    answer:
      "Yes, including links to more detailed information or related resources can be very helpful for users who want to learn more about a particular topic.",
  },
];

function Home() {
  return (
    <>
      <Hero {...heroContent} />
      <TrustedByCompanies />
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
      <Cta />
      <FeaturesTwo />
      <Loading />
    </>
  );
}

export default Home;
