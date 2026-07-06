export function Login() {
  return (
    <div className="w-full max-w-sm space-y-6">
      <div>
        <h1 className="text-xl font-semibold tracking-tight">Sign in</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Auth form (React Hook Form + Zod) is built in a later phase. This
          page exists now so the auth layout has a route to render.
        </p>
      </div>

      <div className="space-y-3">
        <div className="h-10 rounded-md border border-dashed border-border" />
        <div className="h-10 rounded-md border border-dashed border-border" />
        <div className="h-10 rounded-md bg-muted" />
      </div>
    </div>
  );
}
