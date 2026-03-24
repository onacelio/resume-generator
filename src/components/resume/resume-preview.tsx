import { Globe, Link, Mail, MapPin, Phone } from "lucide-react";
import { useResumeStore } from "../../context";

export function ResumePreview() {
  const { data } = useResumeStore();

  return (
    <div
      id="resume-to-export"
      className="mx-auto w-full max-w-[210mm] overflow-hidden rounded-lg border border-slate-500 bg-[#fafafa] shadow-2xl shadow-black/30"
    >
      <div className="bg-slate-800 p-8">
        <h1 className="text-3xl font-bold tracking-tight text-white font-serif ">
          {data.name}
        </h1>
        <p className="text-lg font-medium text-primary mt-5">{data.position}</p>
        <div className="flex mt-4 flex-wrap gap-y-2 gap-x-5">
          <p className="text-sm flex gap-2 items-center">
            <Mail className="h-3.5 w-3.5 text-primary" />
            {data.email}
          </p>

          <p className="text-sm items-center flex gap-2">
            <Phone className="h-3.5 w-3.5 text-primary" />
            {data.phone}
          </p>

          <p className="text-sm items-center flex gap-2">
            <MapPin className="h-3.5 w-3.5 text-primary" />
            {data.address}
          </p>

          <p className="text-sm items-center flex gap-2">
            <Link className="h-3.5 w-3.5 text-primary" />
            {data.linkedin}
          </p>

          <p className="text-sm flex items-center gap-2">
            <Globe className="h-3.5 w-3.5 text-primary" />
            {data.portfolio}
          </p>
        </div>
      </div>
    </div>
  );
}
