import { useEffect, useState } from "react";
import { useCenterPoint } from "../lib/use-centerpoint";
import { getRepresentativeInfo } from "../lib/data-sources/representative";
import { cn } from "@/lib/utils";
import { RepInfo } from "../types/rep";
import Rep from "./rep";


export default function Lookup() {
    const { center } = useCenterPoint();
    const [repInfo, setRepInfo] = useState<RepInfo | null>(null);

    useEffect(() => {
        if (center) {
            getRepresentativeInfo(center.lat, center.lng).then(
                (info: [RepInfo]) => {
                    setRepInfo(info[0]);
                }
            );
        }
    }, [center]);

    const crosshair = cn(
        "absolute",
        "left-1/2",
        "top-1/2",
        "-translate-x-1/2",
        "-translate-y-1/2",
        "w-3",
        "h-3",
        "border-3",
        "border-black",
        "rounded-full",
        "bg-transparent",
        "z-100"
    );

    const infos =
        center &&
        repInfo?.content[0].members.map((member, ind) => (
            <div
                key={ind}
                className={cn("mb-5")}
            >
                <Rep member={member} />
            </div>
        ));

    return (
        <div>
            <div className={crosshair}></div>
            <div className={cn("absolute top-10 right-10 z-100 text-lg")}>
                {infos}
            </div>
        </div>
    );
}
