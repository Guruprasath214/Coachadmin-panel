import { CoachTable } from "../CoachTable";
import type { Coach } from "@shared/schema";

const mockCoaches: Coach[] = [
  {
    id: "1",
    name: "Sarah Johnson",
    email: "sarah.j@example.com",
    category: "Fitness",
    rating: 5,
    status: "active",
    createdAt: new Date(),
  },
  {
    id: "2",
    name: "Michael Chen",
    email: "m.chen@example.com",
    category: "Yoga",
    rating: 4,
    status: "active",
    createdAt: new Date(),
  },
  {
    id: "3",
    name: "Priya Sharma",
    email: "priya.s@example.com",
    category: "Cricket",
    rating: 5,
    status: "inactive",
    createdAt: new Date(),
  },
];

export default function CoachTableExample() {
  return (
    <CoachTable
      coaches={mockCoaches}
      onEdit={(coach) => console.log("Edit coach:", coach)}
      onDelete={(coach) => console.log("Delete coach:", coach)}
      onToggleStatus={(id, status) => console.log("Toggle status:", id, status)}
    />
  );
}
