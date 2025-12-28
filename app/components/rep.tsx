import Image from "next/image";
import { cn } from "@/lib/utils";
import { RepInfo } from "../types/rep";

type RepProps = {
  member: RepInfo["content"][0]["members"][0];
  className?: string;
};

export default function Rep({ member, className }: RepProps) {
  const latestTerm = member.terms.item[member.terms.item.length - 1];
  const chamberLabel = latestTerm.chamber === "house" ? "House" : "Senate";
  const districtLabel = member.district !== null ? `District ${member.district}` : null;
  const termYears = latestTerm.endYear 
    ? `${latestTerm.startYear}-${latestTerm.endYear}`
    : `${latestTerm.startYear}-Present`;

  return (
    <div
      className={cn(
        "flex items-center gap-4 p-4 border border-border rounded-lg bg-card",
        className
      )}
    >
      {member.depiction?.imageUrl && (
        <Image
          src={member.depiction.imageUrl}
          alt={member.name}
          width={64}
          height={64}
          className="w-16 h-16 rounded-full object-cover flex-shrink-0"
        />
      )}
      <div className="flex-1 min-w-0">
        <h3 className="font-semibold text-foreground truncate">{member.name}</h3>
        <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
          <span>{member.partyName}</span>
          <span>•</span>
          <span>{member.state}</span>
          {districtLabel && (
            <>
              <span>•</span>
              <span>{districtLabel}</span>
            </>
          )}
        </div>
        <div className="text-xs text-muted-foreground mt-1">
          {chamberLabel} • {termYears}
        </div>
      </div>
    </div>
  );
}

