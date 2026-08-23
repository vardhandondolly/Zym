import { images } from "./images";

export const programs = [
  {
    id: "strength",
    name: "Strength Training",
    category: "STRENGTH",
    description:
      "Build power, improve technique and develop functional strength with progressive overload training.",
    duration: "45–60 min",
    difficulty: "Intermediate",
    image: images.programs.strength,
  },
  {
    id: "weight-loss",
    name: "Weight Loss",
    category: "WEIGHT LOSS",
    description:
      "High-output conditioning and nutrition coaching designed to burn fat and build lasting habits.",
    duration: "40–50 min",
    difficulty: "Beginner",
    image: images.programs.weightLoss,
  },
  {
    id: "muscle-building",
    name: "Muscle Building",
    category: "MUSCLE",
    description:
      "Hypertrophy-focused programming with structured volume to pack on lean, quality muscle.",
    duration: "60–75 min",
    difficulty: "Intermediate",
    image: images.programs.muscle,
  },
  {
    id: "hiit",
    name: "HIIT",
    category: "CARDIO",
    description:
      "Explosive interval circuits that torch calories and sharpen conditioning in minimal time.",
    duration: "30–40 min",
    difficulty: "Advanced",
    image: images.programs.hiit,
  },
  {
    id: "functional",
    name: "Functional Training",
    category: "FUNCTIONAL",
    description:
      "Multi-plane movement patterns that build real-world strength, balance and mobility.",
    duration: "45 min",
    difficulty: "All Levels",
    image: images.programs.functional,
  },
  {
    id: "personal",
    name: "Personal Training",
    category: "STRENGTH",
    description:
      "One-on-one coaching with a dedicated trainer building a plan around your exact goals.",
    duration: "60 min",
    difficulty: "All Levels",
    image: images.programs.personal,
  },
];

export const programFilters = ["ALL", "STRENGTH", "CARDIO", "WEIGHT LOSS", "MUSCLE", "FUNCTIONAL"];
