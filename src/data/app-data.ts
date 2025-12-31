import { BenefitIcons } from "../assets/icons/icons";
import {
  aboutImages,
  avatarlist,
  HotDealsImages,
  ProductImages,
  founderList,
} from "../assets/images/images";
import { StaticImageData } from "next/image";
import { Star } from "@/components/ui/star";

export interface deals {
  image: StaticImageData;
  tag: StaticImageData;
  name: string;
  price: string;
  unit: string;
}

export interface review {
  image: StaticImageData;
  name: string;
  review: string;
  rating: number | (typeof Star)[];
}

export const listItems = [
  "Hello",
  "is",
  "Me",
  "Ho",
  "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.",
];

export const benefitRows = [
  { icon: BenefitIcons.time, label: "24/7" },
  { icon: BenefitIcons.delivery, label: "Flexible Schedule" },
  { icon: BenefitIcons.po, label: "Purchase Order" },
  { icon: BenefitIcons.service, label: "Individual Service" },
  { icon: BenefitIcons.safeDelivery, label: "Safe Delivery" },
  { icon: BenefitIcons.frozen, label: "Frozen Packaging" },
];

export const deals: deals[] = [
  {
    image: HotDealsImages.Otopus,
    tag: HotDealsImages.pricetag,
    name: "Otopus",
    price: "RM12.99",
    unit: "/per gram",
  },
  {
    image: HotDealsImages.Salmon,
    tag: HotDealsImages.pricetag,
    name: "Salmon Block",
    price: "RM9.50",
    unit: "/per gram",
  },
  {
    image: HotDealsImages.Otopus,
    tag: HotDealsImages.pricetag,
    name: "Tiger Prawn",
    price: "RM15.20",
    unit: "/per gram",
  },
  {
    image: HotDealsImages.Otopus,
    tag: HotDealsImages.pricetag,
    name: "Otopus",
    price: "RM12.99",
    unit: "/per gram",
  },
  {
    image: HotDealsImages.Salmon,
    tag: HotDealsImages.pricetag,
    name: "Salmon Block",
    price: "RM9.50",
    unit: "/per gram",
  },
  {
    image: HotDealsImages.Otopus,
    tag: HotDealsImages.pricetag,
    name: "Tiger Prawn",
    price: "RM15.20",
    unit: "/per gram",
  },
];

export const newArrivals: deals[] = [
  {
    image: HotDealsImages.KampungFish,
    tag: HotDealsImages.pricetag,
    name: "Kampung Fish",
    price: "RM1.99",
    unit: "/per gram",
  },
  {
    image: HotDealsImages.Salmon,
    tag: HotDealsImages.pricetag,
    name: "Salmon Block",
    price: "RM9.50",
    unit: "/per gram",
  },
  {
    image: HotDealsImages.Otopus,
    tag: HotDealsImages.pricetag,
    name: "Tiger Prawn",
    price: "RM15.20",
    unit: "/per gram",
  },
  {
    image: HotDealsImages.Otopus,
    tag: HotDealsImages.pricetag,
    name: "Otopus",
    price: "RM12.99",
    unit: "/per gram",
  },
  {
    image: HotDealsImages.Salmon,
    tag: HotDealsImages.pricetag,
    name: "Salmon Block",
    price: "RM9.50",
    unit: "/per gram",
  },
  {
    image: HotDealsImages.Otopus,
    tag: HotDealsImages.pricetag,
    name: "Tiger Prawn",
    price: "RM15.20",
    unit: "/per gram",
  },
];

export const CookingList = [
  {
    name: "Baked Salmon",
    image: HotDealsImages.bakedsalmon,
  },
  {
    name: "Fried Otopus",
    image: HotDealsImages.friedOtopus,
  },
  {
    name: "Baked Salmon",
    image: HotDealsImages.bakedsalmon,
  },
  {
    name: "Fried Otopus",
    image: HotDealsImages.friedOtopus,
  },
];

export const customerReviews: review[] = [
  {
    image: avatarlist.avatar1,
    name: "Rebecca",
    review:
      "Great service and fresh seafood!Great service and fresh seafood!Great service and fresh seafood!",
    rating: 5,
  },
  {
    image: avatarlist.avatar2,
    name: "Jane Smith",
    review: "Excellent quality and fast delivery!",
    rating: 5,
  },
  {
    image: avatarlist.avatar3,
    name: "John Doe",
    review: "Very satisfied with my purchase!",
    rating: 5,
  },
  {
    image: avatarlist.avatar1,
    name: "Rebecca",
    review: "Great service and fresh seafood!",
    rating: 5,
  },
  {
    image: avatarlist.avatar2,
    name: "Jane Smith",
    review: "Excellent quality and fast delivery!",
    rating: 5,
  },
  {
    image: avatarlist.avatar3,
    name: "John Doe",
    review: "Very satisfied with my purchase!",
    rating: 5,
  },
];

export const FAQList = [
  {
    question: "What is the return policy?",
    answer: "You can return any item within 30 days of purchase.",
  },
  {
    question: "What is the return policy?",
    answer: "You can return any item within 30 days of purchase.",
  },
  {
    question: "What is the return policy?",
    answer: "You can return any item within 30 days of purchase.",
  },
  {
    question: "What is the return policy?",
    answer: "You can return any item within 30 days of purchase.",
  },
  {
    question: "What is the return policy?",
    answer: "You can return any item within 30 days of purchase.",
  },
];

export const productList = [
  {
    name: "Fresh Tiger Prawn Limited",
    desc: "Item description",
    price: "10.00",
    unit: "/ gram",
    category: "Fresh",
    image1: ProductImages.freshprawn1,
    image2: ProductImages.freshprawn2,
    image3: ProductImages.freshprawn3,
  },
  {
    name: "Fresh Otopus",
    desc: "Item description",
    price: "18.00",
    unit: "/ gram",
    category: "Frozen",
    image1: ProductImages.squid1,
    image2: ProductImages.freshprawn2,
    image3: ProductImages.freshprawn3,
  },
  {
    name: "Fresh Crab",
    desc: "Item description",
    price: "18.00",
    unit: "/ unit",
    category: "Fresh",
    image1: ProductImages.crab1,
    image2: ProductImages.crab2,
    image3: ProductImages.crab3,
  },
  {
    name: "Fresh Crab",
    desc: "Item description",
    price: "18.00",
    unit: "/ unit",
    category: "Fresh",
    image1: ProductImages.crab1,
    image2: "",
    image3: "",
  },
  {
    name: "Fresh Prawn",
    desc: "Item description",
    price: "10.00",
    unit: "/ gram",
    category: "Fresh",
    image1: ProductImages.freshprawn1,
    image2: ProductImages.freshprawn2,
    image3: ProductImages.freshprawn3,
  },
  {
    name: "Fresh Otopus",
    desc: "Item description",
    price: "18.00",
    unit: "/ gram",
    category: "Frozen",
    image1: ProductImages.squid1,
    image2: ProductImages.freshprawn2,
    image3: ProductImages.freshprawn3,
  },
  {
    name: "Fresh Crab",
    desc: "Item description",
    price: "18.00",
    unit: "/ unit",
    category: "Fresh",
    image1: ProductImages.crab1,
    image2: ProductImages.crab2,
    image3: ProductImages.crab3,
  },
  {
    name: "Fresh Crab",
    desc: "Item description",
    price: "18.00",
    unit: "/ unit",
    category: "Fresh",
    image1: ProductImages.crab1,
    image2: "",
    image3: "",
  },
  {
    name: "Fresh Prawn",
    desc: "Item description",
    price: "10.00",
    unit: "/ gram",
    category: "Fresh",
    image1: ProductImages.freshprawn1,
    image2: ProductImages.freshprawn2,
    image3: ProductImages.freshprawn3,
  },
  {
    name: "Fresh Otopus",
    desc: "Item description",
    price: "18.00",
    unit: "/ gram",
    category: "Frozen",
    image1: ProductImages.squid1,
    image2: ProductImages.freshprawn2,
    image3: ProductImages.freshprawn3,
  },
  {
    name: "Fresh Crab",
    desc: "Item description",
    price: "18.00",
    unit: "/ unit",
    category: "Fresh",
    image1: ProductImages.crab1,
    image2: ProductImages.crab2,
    image3: ProductImages.crab3,
  },
  {
    name: "Fresh Crab",
    desc: "Item description",
    price: "18.00",
    unit: "/ unit",
    category: "Fresh",
    image1: ProductImages.crab1,
    image2: "",
    image3: "",
  },
  {
    name: "Fresh Prawn",
    desc: "Item description",
    price: "10.00",
    unit: "/ gram",
    category: "Fresh",
    image1: ProductImages.freshprawn1,
    image2: ProductImages.freshprawn2,
    image3: ProductImages.freshprawn3,
  },
  {
    name: "Fresh Otopus",
    desc: "Item description",
    price: "18.00",
    unit: "/ gram",
    category: "Frozen",
    image1: ProductImages.squid1,
    image2: ProductImages.freshprawn2,
    image3: ProductImages.freshprawn3,
  },
  {
    name: "Fresh Crab",
    desc: "Item description",
    price: "18.00",
    unit: "/ unit",
    category: "Fresh",
    image1: ProductImages.crab1,
    image2: ProductImages.crab2,
    image3: ProductImages.crab3,
  },
  {
    name: "Fresh Crab",
    desc: "Item description",
    price: "18.00",
    unit: "/ unit",
    category: "Fresh",
    image1: ProductImages.crab1,
    image2: "",
    image3: "",
  },
  {
    name: "Fresh Prawn",
    desc: "Item description",
    price: "10.00",
    unit: "/ gram",
    category: "Fresh",
    image1: ProductImages.freshprawn1,
    image2: ProductImages.freshprawn2,
    image3: ProductImages.freshprawn3,
  },
  {
    name: "Fresh Otopus",
    desc: "Item description",
    price: "18.00",
    unit: "/ gram",
    category: "Frozen",
    image1: ProductImages.squid1,
    image2: ProductImages.freshprawn2,
    image3: ProductImages.freshprawn3,
  },
  {
    name: "Fresh Crab",
    desc: "Item description",
    price: "18.00",
    unit: "/ unit",
    category: "Fresh",
    image1: ProductImages.crab1,
    image2: ProductImages.crab2,
    image3: ProductImages.crab3,
  },
  {
    name: "Fresh Crab",
    desc: "Item description",
    price: "18.00",
    unit: "/ unit",
    category: "Fresh",
    image1: ProductImages.crab1,
    image2: "",
    image3: "",
  },
];

export const aboutSections = [
  {
    timeline: "Start 1990",
    image: aboutImages.fisherman,
    description: "Lorem ipsum dolor, sit amet consectetur adipisicing elit. ",
  },
  {
    timeline: "During 1991 - 1996",
    image: aboutImages.ship,
    description: "Lorem ipsum dolor, sit amet consectetur adipisicing elit. ",
  },
  {
    timeline: "After 1997 - 2010",
    image: aboutImages.fisharea,
    description: "Lorem ipsum dolor, sit amet consectetur adipisicing elit. ",
  },
  {
    timeline: "2011 - Present",
    image: aboutImages.frozendepartment,
    description: "Lorem ipsum dolor, sit amet consectetur adipisicing elit. ",
  },
];
export const founders = [
  {
    id: "1",
    image: founderList.founder1,
    text: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Maxime omnis pariatur quibusdam explicabo sed facere suscipit eligendi magnam temporibus blanditiis earum laborum quis, tempore cum molestias porro atque, a ipsa?",
  },
  {
    id: "2",
    image: founderList.founder2,
    text: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Maxime omnis pariatur quibusdam explicabo sed facere suscipit eligendi magnam temporibus blanditiis earum laborum quis, tempore cum molestias porro atque, a ipsa?",
  },
  {
    id: "3",
    image: founderList.founder3,
    text: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Maxime omnis pariatur quibusdam explicabo sed facere suscipit eligendi magnam temporibus blanditiis earum laborum quis, tempore cum molestias porro atque, a ipsa?",
  },
];
