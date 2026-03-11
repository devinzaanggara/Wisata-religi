import { Link } from "react-router-dom";
import { ArrowRight, Phone } from "lucide-react";
import type { Destination } from "@/lib/data";
import { getDestinationInquiryUrl } from "@/lib/whatsapp";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface DestinationCardProps {
  destination: Destination;
  className?: string;
}

export function DestinationCard({ destination, className }: DestinationCardProps) {
  return (
    <div
      className={cn(
        "group bg-card rounded-xl overflow-hidden shadow-soft card-hover border border-border",
        className
      )}
    >
      {/* Image */}
      <div className="relative aspect-[16/10] overflow-hidden">
        <img
          src={destination.image}
          alt={destination.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent" />
        <div className="absolute bottom-4 left-4 right-4">
          <h3 className="font-display text-xl font-semibold text-card mb-1">
            {destination.name}
          </h3>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <p className="text-sm text-muted-foreground mb-4 line-clamp-3">
          {destination.description}
        </p>

        <div className="flex gap-2">
          <Button asChild variant="outline" size="sm" className="flex-1">
            <Link to={`/destinasi/${destination.slug}`}>
              Lihat Paket
              <ArrowRight className="w-4 h-4 ml-1" />
            </Link>
          </Button>
          <Button asChild size="sm" className="bg-primary hover:bg-primary/90">
            <a
              href={getDestinationInquiryUrl(destination.name)}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Phone className="w-4 h-4" />
            </a>
          </Button>
        </div>
      </div>
    </div>
  );
}
