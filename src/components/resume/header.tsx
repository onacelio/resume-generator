import { Download } from "lucide-react";
import { Button } from "../ui/button";

export function FormHeader() {
  return (
    <div className="flex items-center justify-between border-b border-gray-400/60 bg-gray-900 px-6 py-4">
      <div className="flex items-center">
        <h1 className="text-2xl font-bold tracking-tight">
          <span className="text-primary-foreground">Resume</span>
          <span className="text-primary">Flow</span>
        </h1>
      </div>
      <Button
        size="sm"
        className="gap-2 bg-primary font-medium text-primary-foreground hover:bg-primary/90"
      >
        <Download className="h-4 w-4" />
        <span className="hidden sm:inline">Exportar PDF</span>
      </Button>
    </div>
  );
}
