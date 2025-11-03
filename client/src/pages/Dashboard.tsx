import { useState, useMemo } from "react";
import { CoachTable } from "@/components/CoachTable";
import { CoachFormDialog } from "@/components/CoachFormDialog";
import { DeleteConfirmDialog } from "@/components/DeleteConfirmDialog";
import { SearchAndFilter } from "@/components/SearchAndFilter";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Users } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import type { Coach, InsertCoach } from "@shared/schema";

// todo: remove mock functionality
const initialMockCoaches: Coach[] = [
  {
    id: "1",
    name: "Sarah Johnson",
    email: "sarah.j@example.com",
    category: "Fitness",
    rating: 5,
    status: "active",
    createdAt: new Date("2024-01-15"),
  },
  {
    id: "2",
    name: "Michael Chen",
    email: "m.chen@example.com",
    category: "Yoga",
    rating: 4,
    status: "active",
    createdAt: new Date("2024-02-10"),
  },
  {
    id: "3",
    name: "Priya Sharma",
    email: "priya.s@example.com",
    category: "Cricket",
    rating: 5,
    status: "inactive",
    createdAt: new Date("2024-01-20"),
  },
  {
    id: "4",
    name: "James Wilson",
    email: "james.w@example.com",
    category: "Tennis",
    rating: 4,
    status: "active",
    createdAt: new Date("2024-03-05"),
  },
  {
    id: "5",
    name: "Emma Davis",
    email: "emma.d@example.com",
    category: "Swimming",
    rating: 5,
    status: "active",
    createdAt: new Date("2024-02-28"),
  },
];

export default function Dashboard() {
  const { toast } = useToast();
  const [coaches, setCoaches] = useState<Coach[]>(initialMockCoaches);
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [selectedCoach, setSelectedCoach] = useState<Coach | null>(null);

  const filteredCoaches = useMemo(() => {
    return coaches.filter((coach) => {
      const matchesSearch =
        coach.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        coach.email.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory =
        categoryFilter === "All" || coach.category === categoryFilter;
      return matchesSearch && matchesCategory;
    });
  }, [coaches, searchQuery, categoryFilter]);

  const handleAddCoach = (data: InsertCoach) => {
    // todo: remove mock functionality
    const newCoach: Coach = {
      ...data,
      id: String(Date.now()),
      createdAt: new Date(),
    };
    setCoaches([...coaches, newCoach]);
    setIsFormOpen(false);
    toast({
      title: "Success",
      description: "Coach added successfully",
    });
  };

  const handleEditCoach = (data: InsertCoach) => {
    // todo: remove mock functionality
    if (!selectedCoach) return;
    setCoaches(
      coaches.map((coach) =>
        coach.id === selectedCoach.id ? { ...coach, ...data } : coach
      )
    );
    setIsFormOpen(false);
    setSelectedCoach(null);
    toast({
      title: "Success",
      description: "Coach updated successfully",
    });
  };

  const handleDeleteCoach = () => {
    // todo: remove mock functionality
    if (!selectedCoach) return;
    setCoaches(coaches.filter((coach) => coach.id !== selectedCoach.id));
    setIsDeleteOpen(false);
    setSelectedCoach(null);
    toast({
      title: "Success",
      description: "Coach deleted successfully",
    });
  };

  const handleToggleStatus = (id: string, status: "active" | "inactive") => {
    // todo: remove mock functionality
    setCoaches(
      coaches.map((coach) => (coach.id === id ? { ...coach, status } : coach))
    );
    toast({
      title: "Status Updated",
      description: `Coach status changed to ${status}`,
    });
  };

  const openEditDialog = (coach: Coach) => {
    setSelectedCoach(coach);
    setIsFormOpen(true);
  };

  const openDeleteDialog = (coach: Coach) => {
    setSelectedCoach(coach);
    setIsDeleteOpen(true);
  };

  const openAddDialog = () => {
    setSelectedCoach(null);
    setIsFormOpen(true);
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary rounded-md flex items-center justify-center">
                <Users className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-2xl font-semibold">Coach Admin Panel</h1>
                <p className="text-sm text-muted-foreground">
                  Manage your coaching team
                </p>
              </div>
            </div>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6">
          <SearchAndFilter
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            categoryFilter={categoryFilter}
            onCategoryChange={setCategoryFilter}
            onAddClick={openAddDialog}
          />
        </div>

        <CoachTable
          coaches={filteredCoaches}
          onEdit={openEditDialog}
          onDelete={openDeleteDialog}
          onToggleStatus={handleToggleStatus}
        />
      </main>

      <CoachFormDialog
        open={isFormOpen}
        onOpenChange={setIsFormOpen}
        onSubmit={selectedCoach ? handleEditCoach : handleAddCoach}
        coach={selectedCoach}
      />

      <DeleteConfirmDialog
        open={isDeleteOpen}
        onOpenChange={setIsDeleteOpen}
        onConfirm={handleDeleteCoach}
        coach={selectedCoach}
      />
    </div>
  );
}
