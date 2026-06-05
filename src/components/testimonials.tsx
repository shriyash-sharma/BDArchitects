import { testimonials } from "@/data/content";
import { Card, CardContent } from "@/components/ui/card";

export function Testimonials() {
  return (
    <div className="grid gap-5 md:grid-cols-3">
      {testimonials.map((testimonial) => (
        <Card key={testimonial.name}>
          <CardContent className="p-6">
            <p className="text-lg leading-8 text-neutral-800 dark:text-neutral-200">“{testimonial.quote}”</p>
            <div className="mt-6 border-t border-neutral-200 pt-5 dark:border-neutral-800">
              <p className="font-semibold">{testimonial.name}</p>
              <p className="text-sm text-neutral-500">{testimonial.role} · {testimonial.project}</p>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
