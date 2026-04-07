import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function NotFound() {
  return (
    <div className="flex flex-1 items-center justify-center py-16">
      <Card className="max-w-xl rounded-[32px]">
        <CardHeader>
          <CardTitle>That route drifted off the dock.</CardTitle>
          <CardDescription>
            The bot or page you asked for doesn’t exist in this build.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button asChild>
            <Link href="/bots">Back to bots</Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
