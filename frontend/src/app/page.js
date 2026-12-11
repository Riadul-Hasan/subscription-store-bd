import { HealthStatus } from "@/components/common/health-status";
import { Container } from "@/components/common/container";

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Container className="flex min-h-screen flex-col items-center justify-center text-center">
        <div className="space-y-4">
          <p className="text-sm font-medium text-muted-foreground">Foundation ready</p>
          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
            Subscription Store BD
          </h1>
          <p className="mx-auto max-w-xl text-base text-muted-foreground">
            Next.js, Tailwind CSS, and the Express API foundation are initialized.
          </p>
        </div>
        <HealthStatus />
      </Container>
    </main>
  );
}
