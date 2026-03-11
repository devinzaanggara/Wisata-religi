import { Link } from "react-router-dom";
import { MapPin, Clock, Phone } from "lucide-react";
import { formatPrice } from "@/lib/data";
import type { Package } from "@/lib/data";
import { getPackageInquiryUrl } from "@/lib/whatsapp";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface PackageCardProps {
  package_: Package;
  className?: string;
}

export function PackageCard({ package_, className }: PackageCardProps) {
  return (
    <div
      className={cn(
        "bg-card rounded-xl overflow-hidden shadow-soft card-hover border border-border",
        className
      )}
    >
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={package_.image}
          alt={package_.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute top-4 left-4">
          <Badge
            className={cn(
              "font-medium",
              package_.type === "open"
                ? "bg-primary text-primary-foreground"
                : "bg-secondary text-secondary-foreground"
            )}
          >
            {package_.type === "open" ? "Open Trip" : "Private Trip"}
          </Badge>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="font-display text-lg font-semibold text-foreground mb-2 line-clamp-2">
          {package_.name}
        </h3>

        <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-4">
          <span className="flex items-center gap-1">
            <MapPin className="w-4 h-4" />
            {package_.location}
          </span>
          <span className="flex items-center gap-1">
            <Clock className="w-4 h-4" />
            {package_.duration}
          </span>
        </div>

        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-xs text-muted-foreground">Mulai dari</p>
            <p className="text-lg font-bold text-primary">
              {formatPrice(package_.priceStart)}
            </p>
          </div>
          <div className="flex gap-2">
            <Button asChild variant="outline" size="sm">
              <Link to={`/paket/${package_.slug}`}>Detail</Link>
            </Button>
            <Button asChild size="sm" className="bg-primary hover:bg-primary/90">
              <a
                href={getPackageInquiryUrl(package_.name)}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Phone className="w-4 h-4" />
              </a>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}