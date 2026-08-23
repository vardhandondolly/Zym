import { images } from "./images";

export const exerciseCategories = ["ALL", "Chest", "Back", "Shoulders", "Arms", "Legs", "Core", "Cardio"];

export const exercises = [
  {
    id: "bench-press",
    name: "Bench Press",
    category: "Chest",
    target: "Chest, Triceps, Shoulders",
    difficulty: "Intermediate",
    equipment: "Barbell, Bench",
    image: images.exercises.benchPress,
    instructions:
      "Lie on the bench with feet flat on the floor. Grip the bar slightly wider than shoulder-width, lower it to your mid-chest with control, then press back up to full lock-out.",
    tips: "Keep your shoulder blades pinned and drive through your feet for stability.",
  },
  {
    id: "squats",
    name: "Squats",
    category: "Legs",
    target: "Quads, Glutes, Hamstrings",
    difficulty: "Intermediate",
    equipment: "Barbell, Squat Rack",
    image: images.exercises.squats,
    instructions:
      "Set the bar across your upper back, feet shoulder-width apart. Bend at the hips and knees to lower until thighs are parallel to the floor, then drive back up.",
    tips: "Keep your chest up and knees tracking over your toes throughout the movement.",
  },
  {
    id: "deadlift",
    name: "Deadlift",
    category: "Back",
    target: "Hamstrings, Glutes, Back",
    difficulty: "Advanced",
    equipment: "Barbell",
    image: images.exercises.deadlift,
    instructions:
      "Stand with feet hip-width apart, bar over mid-foot. Hinge at the hips to grip the bar, keep your back flat, and drive through your heels to stand tall.",
    tips: "Keep the bar close to your shins and avoid rounding your lower back.",
  },
  {
    id: "pull-ups",
    name: "Pull Ups",
    category: "Back",
    target: "Lats, Biceps, Upper Back",
    difficulty: "Advanced",
    equipment: "Pull-up Bar",
    image: images.exercises.pullUps,
    instructions:
      "Hang from the bar with an overhand grip. Pull your chest toward the bar by driving your elbows down, then lower with control.",
    tips: "Avoid swinging — control the negative for maximum benefit.",
  },
  {
    id: "shoulder-press",
    name: "Shoulder Press",
    category: "Shoulders",
    target: "Deltoids, Triceps",
    difficulty: "Intermediate",
    equipment: "Dumbbells",
    image: images.exercises.shoulderPress,
    instructions:
      "Stand or sit with dumbbells at shoulder height. Press overhead until arms are fully extended, then lower back to start.",
    tips: "Brace your core to avoid arching your lower back.",
  },
  {
    id: "bicep-curl",
    name: "Bicep Curl",
    category: "Arms",
    target: "Biceps",
    difficulty: "Beginner",
    equipment: "Dumbbells",
    image: images.exercises.bicepCurl,
    instructions:
      "Stand tall holding dumbbells at your sides. Curl the weights up toward your shoulders, squeeze, then lower slowly.",
    tips: "Keep elbows pinned to your sides throughout the movement.",
  },
  {
    id: "tricep-pushdown",
    name: "Tricep Pushdown",
    category: "Arms",
    target: "Triceps",
    difficulty: "Beginner",
    equipment: "Cable Machine",
    image: images.exercises.tricepPushdown,
    instructions:
      "Grip the cable attachment with elbows tucked in. Push down until arms are fully extended, then return with control.",
    tips: "Keep your elbows fixed — only your forearms should move.",
  },
  {
    id: "lunges",
    name: "Lunges",
    category: "Legs",
    target: "Quads, Glutes, Hamstrings",
    difficulty: "Beginner",
    equipment: "Bodyweight or Dumbbells",
    image: images.exercises.lunges,
    instructions:
      "Step forward and lower your hips until both knees are bent at roughly 90 degrees, then push back to standing.",
    tips: "Keep your front knee aligned over your ankle, not past your toes.",
  },
  {
    id: "plank",
    name: "Plank",
    category: "Core",
    target: "Core, Shoulders",
    difficulty: "Beginner",
    equipment: "Bodyweight",
    image: images.exercises.plank,
    instructions:
      "Hold a push-up position on your forearms with your body in a straight line from head to heels.",
    tips: "Squeeze your glutes and brace your abs to prevent your hips from sagging.",
  },
];
