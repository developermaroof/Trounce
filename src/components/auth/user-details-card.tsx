import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "../ui/separator";
import { UserData } from "@/store/use-auth-user-store";

export default function UserDetailsCard({ user }: { user: UserData }) {
  const fullName =
    user.firstName || user.lastName
      ? `${user.firstName ?? ""} ${user.lastName ?? ""}`.trim()
      : user.fullName;

  return (
    <Card className="w-full max-w-xl mx-auto shadow-xl rounded-2xl">
      <CardHeader>
        <CardTitle className="text-xl font-bold">User Details</CardTitle>
      </CardHeader>

      <CardContent className="grid gap-4 text-sm text-muted-foreground">
        <div>
          <span className="font-medium text-foreground">Name: </span>
          {fullName}
        </div>

        <div>
          <span className="font-medium text-foreground">Email: </span>
          {user.email}
        </div>

        <div>
          <span className="font-medium text-foreground">User Type: </span>
          <Badge variant="secondary" className="capitalize">
            {user.userType}
          </Badge>
        </div>

        <div>
          <span className="font-medium text-foreground">
            Payment Verified:{" "}
          </span>
          <Badge variant={user.isPaymentVerified ? "default" : "destructive"}>
            {user.isPaymentVerified ? "Yes" : "No"}
          </Badge>
        </div>

        <Separator />

        <div>
          <span className="font-medium text-foreground">Agency: </span>
          {user.agencyName}{" "}
        </div>

        <div>
          <span className="font-medium text-foreground">Workspace: </span>
          {user.workspaceName}{" "}
        </div>
      </CardContent>
    </Card>
  );
}
