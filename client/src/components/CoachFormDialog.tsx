import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertCoachSchema, type InsertCoach, type Coach } from "@shared/schema";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Star } from "lucide-react";
import { useState, useEffect } from "react";

interface CoachFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (data: InsertCoach) => void;
  coach?: Coach | null;
  isLoading?: boolean;
}

const categories = ["Fitness", "Yoga", "Cricket", "Tennis", "Swimming"];

export function CoachFormDialog({
  open,
  onOpenChange,
  onSubmit,
  coach,
  isLoading = false,
}: CoachFormDialogProps) {
  const [selectedRating, setSelectedRating] = useState<number>(coach?.rating || 5);

  const form = useForm<InsertCoach>({
    resolver: zodResolver(insertCoachSchema),
    defaultValues: {
      name: "",
      email: "",
      category: "",
      rating: 5,
      status: "active",
    },
  });

  useEffect(() => {
    if (open && coach) {
      form.reset({
        name: coach.name,
        email: coach.email,
        category: coach.category,
        rating: coach.rating,
        status: coach.status as "active" | "inactive",
      });
      setSelectedRating(coach.rating);
    } else if (open && !coach) {
      form.reset({
        name: "",
        email: "",
        category: "",
        rating: 5,
        status: "active",
      });
      setSelectedRating(5);
    }
  }, [open, coach, form]);

  const handleSubmit = (data: InsertCoach) => {
    onSubmit(data);
  };

  const handleClose = () => {
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-w-2xl" data-testid="dialog-coach-form">
        <DialogHeader>
          <DialogTitle>{coach ? "Edit Coach" : "Add New Coach"}</DialogTitle>
          <DialogDescription>
            {coach
              ? "Update the coach information below."
              : "Fill in the details to add a new coach to your team."}
          </DialogDescription>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-5">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Name</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="John Doe"
                      {...field}
                      data-testid="input-name"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email</FormLabel>
                  <FormControl>
                    <Input
                      type="email"
                      placeholder="john.doe@example.com"
                      {...field}
                      data-testid="input-email"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="category"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Category</FormLabel>
                  <Select
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                  >
                    <FormControl>
                      <SelectTrigger data-testid="select-category">
                        <SelectValue placeholder="Select a category" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {categories.map((category) => (
                        <SelectItem
                          key={category}
                          value={category}
                          data-testid={`option-category-${category}`}
                        >
                          {category}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="rating"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Rating</FormLabel>
                  <FormControl>
                    <div className="flex items-center gap-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => {
                            setSelectedRating(star);
                            field.onChange(star);
                          }}
                          className="p-1 hover-elevate rounded"
                          data-testid={`button-rating-${star}`}
                        >
                          <Star
                            className={`w-6 h-6 ${
                              star <= (field.value || selectedRating)
                                ? "fill-yellow-400 text-yellow-400"
                                : "fill-gray-200 text-gray-200 dark:fill-gray-700 dark:text-gray-700"
                            }`}
                          />
                        </button>
                      ))}
                      <span className="ml-2 text-sm text-muted-foreground">
                        {field.value || selectedRating} / 5
                      </span>
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="status"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Status</FormLabel>
                  <FormControl>
                    <RadioGroup
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                      className="flex gap-4"
                    >
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem
                          value="active"
                          id="active"
                          data-testid="radio-status-active"
                        />
                        <label
                          htmlFor="active"
                          className="text-sm font-medium leading-none cursor-pointer"
                        >
                          Active
                        </label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem
                          value="inactive"
                          id="inactive"
                          data-testid="radio-status-inactive"
                        />
                        <label
                          htmlFor="inactive"
                          className="text-sm font-medium leading-none cursor-pointer"
                        >
                          Inactive
                        </label>
                      </div>
                    </RadioGroup>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={handleClose}
                disabled={isLoading}
                data-testid="button-cancel"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={isLoading}
                data-testid="button-submit"
              >
                {isLoading ? "Saving..." : coach ? "Update Coach" : "Add Coach"}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
