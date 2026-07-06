import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { X, Mail, Phone, MapPin, Calendar } from "lucide-react";

import { Avatar } from "@/components/atoms/Avatar";
import { Badge } from "@/components/atoms/Badge";
import { Button } from "@/components/atoms/Button";
import { Card } from "@/components/atoms/Card";

import type { Employee } from "@/types";

interface EmployeeDetailsModalProps {
  employee: Employee | null;
  open: boolean;
  onClose: () => void;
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

export function EmployeeDetailsModal({
  employee,
  open,
  onClose,
}: EmployeeDetailsModalProps) {
  if (!open || !employee) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
      <Card className="flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden bg-surface">

        {/* Header */}

        <div className="flex items-center justify-between border-b border-border p-5">
          <h2 className="text-lg font-semibold">
            Employee Details
          </h2>

          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
          >
            <X size={18} />
          </Button>
        </div>

        {/* Scrollable Content */}

        <div className="flex-1 space-y-6 overflow-y-auto p-6">

          <div className="flex items-center gap-4">
            <Avatar
              src={employee.avatarUrl}
              name={employee.name}
              size="lg"
            />

            <div>
              <h3 className="text-xl font-semibold">
                {employee.name}
              </h3>

              <p className="text-muted-foreground">
                {employee.role}
              </p>

              <div className="mt-2 flex flex-wrap gap-2">
                <Badge variant="accent">
                  {employee.department}
                </Badge>

                <Badge
                  variant={getStatusVariant(employee.status)}
                >
                  {employee.status}
                </Badge>
              </div>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">

            <InfoRow
              icon={<Mail size={16} />}
              label="Email"
              value={employee.email}
            />

            <InfoRow
              icon={<Phone size={16} />}
              label="Phone"
              value={employee.phone}
            />

            <InfoRow
              icon={<MapPin size={16} />}
              label="Location"
              value={employee.location}
            />

            <InfoRow
              icon={<Calendar size={16} />}
              label="Joined"
              value={new Date(
                employee.hireDate
              ).toLocaleDateString()}
            />

            <InfoRow
              label="Employee ID"
              value={employee.id}
            />

            <InfoRow
              label="Employment"
              value={employee.employmentType}
            />

          </div>

          <div className="grid gap-4 md:grid-cols-2">

            <Card className="p-4">
              <p className="text-sm text-muted-foreground">
                Attendance
              </p>

              <p className="mt-2 text-2xl font-bold">
                96%
              </p>
            </Card>

            <Card className="p-4">
              <p className="text-sm text-muted-foreground">
                Leave Balance
              </p>

              <p className="mt-2 text-2xl font-bold">
                12 Days
              </p>
            </Card>

          </div>

          <div>
            <h4 className="mb-2 font-medium">
              Bio
            </h4>

            <p className="text-sm leading-7 text-muted-foreground">
              Experienced {employee.role} in the{" "}
              {employee.department} department,
              contributing to strategic initiatives,
              cross-functional collaboration,
              mentoring teammates, and delivering
              high-quality business outcomes.
            </p>
          </div>

        </div>

        {/* Fixed Footer */}

        <div className="flex justify-end gap-3 border-t border-border p-5">

          <Button
            variant="outline"
            onClick={onClose}
          >
            Close
          </Button>

          <Link
            to={`/employees/${employee.id}`}
            onClick={onClose}
          >
            <Button>
              View Full Profile
            </Button>
          </Link>

        </div>

      </Card>
    </div>
  );
}

interface InfoRowProps {
  label: string;
  value: string;
  icon?: ReactNode;
}

function InfoRow({
  label,
  value,
  icon,
}: InfoRowProps) {
  return (
    <div className="flex items-start gap-3 rounded-md border border-border p-3">

      {icon && (
        <div className="mt-0.5 text-muted-foreground">
          {icon}
        </div>
      )}

      <div>
        <p className="text-xs text-muted-foreground">
          {label}
        </p>

        <p className="text-sm font-medium break-words">
          {value}
        </p>
      </div>

    </div>
  );
}