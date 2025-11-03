import { useState } from "react";
import { DeleteConfirmDialog } from "../DeleteConfirmDialog";
import { Button } from "@/components/ui/button";
import type { Coach } from "@shared/schema";

const mockCoach: Coach = {
  id: "1",
  name: "Sarah Johnson",
  email: "sarah.j@example.com",
  category: "Fitness",
  rating: 5,
  status: "active",
  createdAt: new Date(),
};

export default function DeleteConfirmDialogExample() {
  const [open, setOpen] = useState(true);

  return (
    <div className="p-4">
      <Button onClick={() => setOpen(true)}>Open Delete Dialog</Button>
      <DeleteConfirmDialog
        open={open}
        onOpenChange={setOpen}
        onConfirm={() => console.log("Delete confirmed")}
        coach={mockCoach}
      />
    </div>
  );
}
