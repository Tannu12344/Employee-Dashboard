import { Eye, Mail, MapPin, Phone } from "lucide-react";

import { Avatar } from "@/components/atoms/Avatar";
import { Badge } from "@/components/atoms/Badge";
import { Button } from "@/components/atoms/Button";
import {
  Card,
  CardContent,
  CardFooter,
} from "@/components/atoms/Card";

import type { Employee } from "@/types";

interface EmployeeCardProps {
  employee: Employee;
  onViewDetails: (employee: Employee) => void;
}

function getStatusVariant(
  status: Employee["status"]
): "success" | "warning" | "danger" {
  switch (status) {
    case "active":
      return "success";
    case "on-leave":
      return "warning";
    case "offboarded":
      return "danger";
  }
}

function getAvatarStatus(
  status: Employee["status"]
): "online" | "away" | "offline" {
  switch (status) {
    case "active":
      return "online";
    case "on-leave":
      return "away";
    case "offboarded":
      return "offline";
  }
}

export function EmployeeCard({
  employee,
  onViewDetails,
}: EmployeeCardProps) {
  return (
    <Card className="transition-all duration-200 hover:-translate-y-1 hover:shadow-lg">
      <CardContent className="space-y-4 p-5">
        <div className="flex items-start justify-between">
          <Avatar
            src={employee.avatarUrl}
            name={employee.name}
            size="lg"
            status={getAvatarStatus(employee.status)}
          />

          <Badge variant={getStatusVariant(employee.status)}>
            {employee.status}
          </Badge>
        </div>

        <div>
          <h3 className="text-lg font-semibold">
            {employee.name}
          </h3>

          <p className="text-sm text-muted-foreground">
            {employee.role}
          </p>
        </div>

        <Badge variant="accent">
          {employee.department}
        </Badge>

        <div className="space-y-2 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <Mail size={15} />
            <span className="truncate">
              {employee.email}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <Phone size={15} />
            <span>{employee.phone}</span>
          </div>

          <div className="flex items-center gap-2">
            <MapPin size={15} />
            <span>{employee.location}</span>
          </div>
        </div>
      </CardContent>

      <CardFooter>
        <Button
          className="w-full"
          variant="outline"
          leftIcon={<Eye size={16} />}
          onClick={() => onViewDetails(employee)}
        >
          View Details
        </Button>
      </CardFooter>
    </Card>
  );
}