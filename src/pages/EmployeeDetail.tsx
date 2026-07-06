import { ArrowLeft, Calendar, Mail, MapPin, Phone, Briefcase } from "lucide-react";
import { Link, useParams } from "react-router-dom";

import { Avatar } from "@/components/atoms/Avatar";
import { Badge } from "@/components/atoms/Badge";
import { Button } from "@/components/atoms/Button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/atoms/Card";

import { useEmployee } from "@/hooks/useEmployees";

export function EmployeeDetail() {
  const { employeeId } = useParams<{ employeeId: string }>();

  const { data: employee, isLoading } = useEmployee(employeeId);

  if (isLoading) {
    return (
      <div className="py-16 text-center text-muted-foreground">
        Loading employee...
      </div>
    );
  }

  if (!employee) {
    return (
      <div className="py-16 text-center">
        <h2 className="text-xl font-semibold">
          Employee not found
        </h2>

        <Link to="/employees">
          <Button className="mt-6">
            Back to Employees
          </Button>
        </Link>
      </div>
    );
  }

  const attendance = "96%";
  const leaveBalance = "12 Days";
  const activeProjects = 8;

  const skills =
    employee.department === "Engineering"
      ? ["React", "TypeScript", "Node.js", "AWS"]
      : employee.department === "Human Resources"
      ? ["Recruitment", "Communication", "Payroll"]
      : employee.department === "Finance"
      ? ["Excel", "Budgeting", "Reporting"]
      : ["Leadership", "Communication"];

  return (
    <div className="space-y-6">

      <Link to="/employees">
        <Button
          variant="ghost"
          leftIcon={<ArrowLeft size={16} />}
        >
          Back
        </Button>
      </Link>

      {/* Profile */}

      <Card>
        <CardContent className="flex flex-col items-center gap-4 p-8 md:flex-row">

          <Avatar
            name={employee.name}
            src={employee.avatarUrl}
            size="lg"
          />

          <div className="flex-1">

            <h1 className="text-3xl font-bold">
              {employee.name}
            </h1>

            <p className="mt-1 text-muted-foreground">
              {employee.role}
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              <Badge variant="accent">
                {employee.department}
              </Badge>

              <Badge
                variant={
                  employee.status === "active"
                    ? "success"
                    : employee.status === "on-leave"
                    ? "warning"
                    : "danger"
                }
              >
                {employee.status}
              </Badge>
            </div>

          </div>

        </CardContent>
      </Card>

      <div className="grid gap-6 lg:grid-cols-3">

        {/* Employee Information */}

        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>
              Employee Information
            </CardTitle>
          </CardHeader>

          <CardContent className="grid gap-5 md:grid-cols-2">

            <div className="flex items-center gap-3">
              <Mail size={18} />
              <span>{employee.email}</span>
            </div>

            <div className="flex items-center gap-3">
              <Phone size={18} />
              <span>{employee.phone}</span>
            </div>

            <div className="flex items-center gap-3">
              <MapPin size={18} />
              <span>{employee.location}</span>
            </div>

            <div className="flex items-center gap-3">
              <Briefcase size={18} />
              <span>{employee.employmentType}</span>
            </div>

            <div className="flex items-center gap-3">
              <Calendar size={18} />
              <span>{employee.hireDate}</span>
            </div>

            <div>
              <strong>ID:</strong> {employee.id}
            </div>

          </CardContent>
        </Card>

        {/* Quick Stats */}

        <Card>
          <CardHeader>
            <CardTitle>
              Quick Stats
            </CardTitle>
          </CardHeader>

          <CardContent className="space-y-5">

            <div>
              <p className="text-sm text-muted-foreground">
                Attendance
              </p>

              <p className="text-2xl font-bold">
                {attendance}
              </p>
            </div>

            <div>
              <p className="text-sm text-muted-foreground">
                Leave Balance
              </p>

              <p className="text-2xl font-bold">
                {leaveBalance}
              </p>
            </div>

            <div>
              <p className="text-sm text-muted-foreground">
                Active Projects
              </p>

              <p className="text-2xl font-bold">
                {activeProjects}
              </p>
            </div>

          </CardContent>
        </Card>

      </div>

      {/* Skills */}

      <Card>

        <CardHeader>
          <CardTitle>
            Skills
          </CardTitle>
        </CardHeader>

        <CardContent className="flex flex-wrap gap-3">

          {skills.map((skill) => (
            <Badge
              key={skill}
              variant="outline"
            >
              {skill}
            </Badge>
          ))}

        </CardContent>

      </Card>

      {/* Bio */}

      <Card>

        <CardHeader>
          <CardTitle>
            Bio
          </CardTitle>
        </CardHeader>

        <CardContent>

          <p className="leading-7 text-muted-foreground">
            {employee.name} is an experienced{" "}
            {employee.role} working in the{" "}
            {employee.department} department. They
            contribute to delivering high-quality
            projects while collaborating effectively
            with cross-functional teams.
          </p>

        </CardContent>

      </Card>

    </div>
  );
}