import { Quote } from "lucide-react";
import type { Testimonial } from "@/lib/data";
import { cn } from "@/lib/utils";

interface TestimonialCardProps {
  testimonial: Testimonial;
  className?: string;
}

export function TestimonialCard({ testimonial, className }: TestimonialCardProps) {
  return (
    <div
      className={cn(
        "bg-card rounded-xl p-6 shadow-soft border border-border",
        className
      )}
    >
      <Quote className="w-8 h-8 text-primary/20 mb-4" />
      
      <p className="text-foreground mb-4 italic">
        "{testimonial.message}"
      </p>

      <div className="flex items-center gap-3">
        {testimonial.image ? (
          <img
            src={testimonial.image}
            alt={testimonial.name}
            className="w-12 h-12 rounded-full object-cover"
          />
        ) : (
          <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
            <span className="text-primary font-semibold">
              {testimonial.name.charAt(0)}
            </span>
          </div>
        )}
        <div>
          <p className="font-semibold text-foreground">{testimonial.name}</p>
          {testimonial.packageName && (
            <p className="text-sm text-muted-foreground">{testimonial.packageName}</p>
          )}
        </div>
      </div>
    </div>
  );
}
