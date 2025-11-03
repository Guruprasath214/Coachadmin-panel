import { useState } from "react";
import { CoachFormDialog } from "../CoachFormDialog";
import { Button } from "@/components/ui/button";

export default function CoachFormDialogExample() {
  const [open, setOpen] = useState(true);

  return (
    <div className="p-4">
      <Button onClick={() => setOpen(true)}>Open Form</Button>
      <CoachFormDialog
        open={open}
        onOpenChange={setOpen}
        onSubmit={(data) => console.log("Form submitted:", data)}
      />
    </div>
  );
}
