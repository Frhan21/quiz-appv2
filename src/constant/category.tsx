export type CategoryIcon = "brain" | "cpu" | "globe" | "calculator" | "palette" | "ghost";

export type Category = {
  id: number;
  name: string;
  icon: CategoryIcon; 
  iconClass: string;
  color: string;
};



export const CATEGORIES: Category[] = [
  {
    id: 9,
    name: "Pengetahuan Umum",
    icon: "brain", 
    iconClass: "text-purple-500",
    color: "bg-purple-50 border-purple-100",
  },
  {
    id: 18,
    name: "Komputer & Teknologi",
    icon: "cpu", 
    iconClass: "text-blue-500", 
    color: "bg-blue-50 border-blue-100",
  },
  {
    id: 22,
    name: "Geografi",
    icon: "globe",
    iconClass: "text-green-500",
    color: "bg-green-50 border-green-100",
  },
  {
    id: 19,
    name: "Matematika",
    icon: "calculator",
    iconClass: "text-red-500",
    color: "bg-red-50 border-red-100",
  },
  {
    id: 25,
    name: "Seni & Art",
    icon: "palette",
    iconClass: "text-pink-500",
    color: "bg-pink-50 border-pink-100",
  },
  {
    id: 20,
    name: "Mitologi",
    icon: "ghost",
    iconClass: "text-orange-500",
    color: "bg-orange-50 border-orange-100",
  },
];
