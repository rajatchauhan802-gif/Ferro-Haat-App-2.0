import { Button } from "@/components/ui/button";
import { FileQuestion } from "lucide-react";
import { Link } from "wouter";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="text-center">
        <FileQuestion className="w-16 h-16 text-muted-foreground mx-auto mb-6" />
        <h1 className="text-4xl font-bold mb-2" data-testid="text-not-found-title">404</h1>
        <p className="text-xl text-muted-foreground mb-6">Page not found</p>
        <Link href="/">
          <Button data-testid="button-go-home">Go Home</Button>
        </Link>
      </div>
    </div>
  );
}
