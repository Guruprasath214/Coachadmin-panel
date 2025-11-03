import { useState } from "react";
import { Star, MoreVertical, Pencil, Trash2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Switch } from "@/components/ui/switch";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import type { Coach } from "@shared/schema";

interface CoachTableProps {
  coaches: Coach[];
  onEdit: (coach: Coach) => void;
  onDelete: (coach: Coach) => void;
  onToggleStatus: (id: string, status: "active" | "inactive") => void;
}

export function CoachTable({ coaches, onEdit, onDelete, onToggleStatus }: CoachTableProps) {
  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      Fitness: "bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300",
      Yoga: "bg-purple-100 text-purple-700 dark:bg-purple-950 dark:text-purple-300",
      Cricket: "bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-300",
      Tennis: "bg-orange-100 text-orange-700 dark:bg-orange-950 dark:text-orange-300",
      Swimming: "bg-cyan-100 text-cyan-700 dark:bg-cyan-950 dark:text-cyan-300",
    };
    return colors[category] || "bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300";
  };

  const renderStars = (rating: number) => {
    return (
      <div className="flex items-center gap-0.5">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`w-4 h-4 ${
              star <= rating
                ? "fill-yellow-400 text-yellow-400"
                : "fill-gray-200 text-gray-200 dark:fill-gray-700 dark:text-gray-700"
            }`}
          />
        ))}
        <span className="ml-1.5 text-sm text-muted-foreground">{rating}.0</span>
      </div>
    );
  };

  if (coaches.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <div className="w-16 h-16 mb-4 rounded-full bg-muted flex items-center justify-center">
          <Star className="w-8 h-8 text-muted-foreground" />
        </div>
        <h3 className="text-lg font-semibold mb-1">No coaches found</h3>
        <p className="text-sm text-muted-foreground mb-4">
          Get started by adding your first coach
        </p>
      </div>
    );
  }

  return (
    <div className="border rounded-md">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-[300px]">Coach</TableHead>
            <TableHead>Category</TableHead>
            <TableHead>Rating</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {coaches.map((coach) => (
            <TableRow key={coach.id} data-testid={`row-coach-${coach.id}`}>
              <TableCell>
                <div className="flex items-center gap-3">
                  <Avatar className="h-10 w-10">
                    <AvatarFallback className="bg-primary text-primary-foreground text-sm font-medium">
                      {getInitials(coach.name)}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="font-medium" data-testid={`text-name-${coach.id}`}>
                      {coach.name}
                    </div>
                    <div className="text-sm text-muted-foreground" data-testid={`text-email-${coach.id}`}>
                      {coach.email}
                    </div>
                  </div>
                </div>
              </TableCell>
              <TableCell>
                <Badge
                  variant="secondary"
                  className={getCategoryColor(coach.category)}
                  data-testid={`badge-category-${coach.id}`}
                >
                  {coach.category}
                </Badge>
              </TableCell>
              <TableCell data-testid={`text-rating-${coach.id}`}>
                {renderStars(coach.rating)}
              </TableCell>
              <TableCell>
                <div className="flex items-center gap-2">
                  <Switch
                    checked={coach.status === "active"}
                    onCheckedChange={(checked) =>
                      onToggleStatus(coach.id, checked ? "active" : "inactive")
                    }
                    data-testid={`switch-status-${coach.id}`}
                  />
                  <Badge
                    variant={coach.status === "active" ? "default" : "secondary"}
                    className={
                      coach.status === "active"
                        ? "bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-300"
                        : ""
                    }
                    data-testid={`status-badge-${coach.id}`}
                  >
                    <span
                      className={`w-1.5 h-1.5 rounded-full mr-1.5 ${
                        coach.status === "active"
                          ? "bg-green-500"
                          : "bg-gray-400"
                      }`}
                    />
                    {coach.status}
                  </Badge>
                </div>
              </TableCell>
              <TableCell className="text-right">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="ghost"
                      size="icon"
                      data-testid={`button-menu-${coach.id}`}
                    >
                      <MoreVertical className="w-4 h-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem
                      onClick={() => onEdit(coach)}
                      data-testid={`button-edit-${coach.id}`}
                    >
                      <Pencil className="w-4 h-4 mr-2" />
                      Edit
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem
                      onClick={() => onDelete(coach)}
                      className="text-destructive"
                      data-testid={`button-delete-${coach.id}`}
                    >
                      <Trash2 className="w-4 h-4 mr-2" />
                      Delete
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
