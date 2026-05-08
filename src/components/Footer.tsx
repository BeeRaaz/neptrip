import { Container } from "./Container";

export function Footer() {
  return (
    <footer className="border-t border-border bg-muted py-10">
      <Container>
        <div className="flex flex-col gap-2">
          <p className="font-heading text-2xl text-foreground">
            Built by a local, for every traveller.
          </p>
          <p className="text-sm leading-relaxed text-muted-foreground">
            NepTrip helps first-time visitors plan Nepal with confidence and
            context.
          </p>  
        </div>
      </Container>
    </footer>
  );
}
