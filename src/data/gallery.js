import { images } from "./images";

export const galleryFilters = ["ALL", "STRENGTH", "WEIGHT LOSS", "MUSCLE BUILDING"];

export const transformations = [
  {
    id: 1,
    name: "David's Transformation",
    category: "WEIGHT LOSS",
    program: "Weight Loss Program",
    image: images.transformations.t1,
  },
  {
    id: 2,
    name: "Ravi's Transformation",
    category: "MUSCLE BUILDING",
    program: "Muscle Building Program",
    image: images.transformations.t2,
  },
  {
    id: 3,
    name: "Sneha's Transformation",
    category: "STRENGTH",
    program: "Strength Training",
    image: images.transformations.t3,
  },
  {
    id: 4,
    name: "Karan's Transformation",
    category: "WEIGHT LOSS",
    program: "Weight Loss Program",
    image: images.transformations.t4,
  },
  {
    id: 5,
    name: "Anita's Transformation",
    category: "MUSCLE BUILDING",
    program: "Muscle Building Program",
    image: images.transformations.t5,
  },
  {
    id: 6,
    name: "Vikram's Transformation",
    category: "STRENGTH",
    program: "Strength Training",
    image: images.transformations.t6,
  },
];

export const facilities = [
  { id: 1, name: "Weight Training Area", image: images.facilities.weights },
  { id: 2, name: "Cardio Zone", image: images.facilities.cardio },
  { id: 3, name: "Functional Training Area", image: images.facilities.functional },
  { id: 4, name: "Personal Training Studio", image: images.facilities.studio },
  { id: 5, name: "Locker Rooms", image: images.facilities.lockers },
  { id: 6, name: "Recovery Zone", image: images.facilities.recovery },
];
