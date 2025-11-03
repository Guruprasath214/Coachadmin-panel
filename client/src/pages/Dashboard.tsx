import { useState, useMemo } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { CoachTable } from "@/components/CoachTable";
import { CoachFormDialog } from "@/components/CoachFormDialog";
import { DeleteConfirmDialog } from "@/components/DeleteConfirmDialog";
import { SearchAndFilter } from "@/components/SearchAndFilter";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Button } from "@/components/ui/button";
import { Users } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { queryClient, apiRequest } from "@/lib/queryClient";
import type { Coach, InsertCoach } from "@shared/schema";

export default function Dashboard() {
  const { toast } = useToast();
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [selectedCoach, setSelectedCoach] = useState<Coach | null>(null);

  const { data: coaches = [], isLoading, isError, error } = useQuery<Coach[]>({
    queryKey: ["/api/coaches"],
  });

  const createMutation = useMutation({
    mutationFn: async (data: InsertCoach) => {
      return await apiRequest("POST", "/api/coaches", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/coaches"] });
      setIsFormOpen(false);
      toast({
        title: "Success",
        description: "Coach added successfully",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message || "Failed to add coach",
        variant: "destructive",
      });
    },
  });

  const updateMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: InsertCoach }) => {
      return await apiRequest("PUT", `/api/coaches/${id}`, data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/coaches"] });
      setIsFormOpen(false);
      setSelectedCoach(null);
      toast({
        title: "Success",
        description: "Coach updated successfully",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message || "Failed to update coach",
        variant: "destructive",
      });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      return await apiRequest("DELETE", `/api/coaches/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/coaches"] });
      setIsDeleteOpen(false);
      setSelectedCoach(null);
      toast({
        title: "Success",
        description: "Coach deleted successfully",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message || "Failed to delete coach",
        variant: "destructive",
      });
    },
  });

  const statusMutation = useMutation({
    mutationFn: async ({ id, coach }: { id: string; coach: Coach }) => {
      const { id: _id, createdAt, ...updateData } = coach;
      return await apiRequest("PUT", `/api/coaches/${id}`, updateData);
    },
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({ queryKey: ["/api/coaches"] });
      toast({
        title: "Status Updated",
        description: `Coach status changed to ${variables.coach.status}`,
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message || "Failed to update status",
        variant: "destructive",
      });
    },
  });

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
    createMutation.mutate(data);
  };

  const handleEditCoach = (data: InsertCoach) => {
    if (!selectedCoach) return;
    updateMutation.mutate({ id: selectedCoach.id, data });
  };

  const handleDeleteCoach = () => {
    if (!selectedCoach) return;
    deleteMutation.mutate(selectedCoach.id);
  };

  const handleToggleStatus = (id: string, status: "active" | "inactive") => {
    const coach = coaches.find((c) => c.id === id);
    if (!coach) return;
    
    statusMutation.mutate({
      id,
      coach: { ...coach, status },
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

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading coaches...</p>
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center max-w-md">
          <div className="w-16 h-16 bg-destructive/10 rounded-full flex items-center justify-center mx-auto mb-4">
            <Users className="w-8 h-8 text-destructive" />
          </div>
          <h2 className="text-xl font-semibold mb-2">Failed to Load Coaches</h2>
          <p className="text-muted-foreground mb-4">
            {error?.message || "An error occurred while fetching the coaches data."}
          </p>
          <Button
            onClick={() => window.location.reload()}
            data-testid="button-retry"
          >
            Retry
          </Button>
        </div>
      </div>
    );
  }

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
        isLoading={createMutation.isPending || updateMutation.isPending}
      />

      <DeleteConfirmDialog
        open={isDeleteOpen}
        onOpenChange={setIsDeleteOpen}
        onConfirm={handleDeleteCoach}
        coach={selectedCoach}
        isLoading={deleteMutation.isPending}
      />
    </div>
  );
}
