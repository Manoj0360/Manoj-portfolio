import { Card, CardContent } from "@/components/ui/card";
import { Mail, Linkedin } from "lucide-react";

export default function Portfolio() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 p-6 md:p-12">
      <div className="max-w-5xl mx-auto space-y-10">

        {/* Header */}
        <section className="space-y-2">
          <h1 className="text-4xl font-bold">Manoj Salunke</h1>
          <p className="text-lg text-gray-600">
            Operations & Business Excellence Professional
          </p>
          <p className="text-sm text-gray-500">
            MBA (Operations Management & International Business) | Lean | TPM | Kaizen | JLPT N3
          </p>
        </section>

        {/* About */}
        <Card className="rounded-2xl shadow-sm">
          <CardContent className="p-6 space-y-3">
            <h2 className="text-xl font-semibold">About Me</h2>
            <p>
              Operations and Business Excellence professional with 8+ years of experience
              in manufacturing environments. Strong expertise in Lean manufacturing,
              TPM, Kaizen, SMED, and productivity improvement. Experienced in process
              standardization, SOP creation, time studies, and team training.
              Currently pursuing an MBA in Operations Management & International Business
              with Japanese language proficiency (JLPT N3) for global operations exposure.
            </p>
          </CardContent>
        </Card>

        {/* Experience */}
        <Card className="rounded-2xl shadow-sm">
          <CardContent className="p-6 space-y-4">
            <h2 className="text-xl font-semibold">Professional Experience</h2>

            <div>
              <h3 className="font-semibold">Operations Executive</h3>
              <p className="text-sm text-gray-600">DesignTech Precision Engineering Solutions | Dec 2021 – Present</p>
              <ul className="list-disc ml-5 mt-2 space-y-1">
                <li>Implemented TPM initiatives reducing machine breakdowns.</li>
                <li>Conducted time & motion studies to standardize operations.</li>
                <li>Deployed Kaizen culture and 5S audits across production areas.</li>
                <li>Trained junior staff on TPM, 5S, and daily problem-solving routines.</li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold">Production Engineer</h3>
              <p className="text-sm text-gray-600">Bunts Tools Pvt. Ltd. | Jul 2019 – Dec 2021</p>
              <ul className="list-disc ml-5 mt-2 space-y-1">
                <li>Led SMED projects reducing CNC changeover time by 30%.</li>
                <li>Introduced FIFO systems and lean layouts to improve flow.</li>
                <li>Performed RCA using 4M methodology and SPC tools.</li>
              </ul>
            </div>
          </CardContent>
        </Card>

        {/* Skills */}
        <Card className="rounded-2xl shadow-sm">
          <CardContent className="p-6 space-y-3">
            <h2 className="text-xl font-semibold">Key Skills</h2>
            <p>
              Operations Management · Lean Manufacturing · TPM · Kaizen · 5S · SMED ·
              Time & Motion Study · OEE · RCA · PDCA · Vendor Management · Procurement ·
              SAP · Mastercam · AutoCAD · Japanese Language (JLPT N3)
            </p>
          </CardContent>
        </Card>

        {/* Education */}
        <Card className="rounded-2xl shadow-sm">
          <CardContent className="p-6 space-y-3">
            <h2 className="text-xl font-semibold">Education</h2>
            <ul className="list-disc ml-5 space-y-1">
              <li>MBA – Operations Management & International Business, Lovely Professional University (Ongoing)</li>
              <li>B.A. – Arts, YCMOU</li>
              <li>Japanese Language Certification – JLPT N3</li>
            </ul>
          </CardContent>
        </Card>

        {/* Contact */}
        <Card className="rounded-2xl shadow-sm">
          <CardContent className="p-6 space-y-3">
            <h2 className="text-xl font-semibold">Contact</h2>
            <div className="flex flex-col space-y-2">
              <span className="flex items-center gap-2"><Mail size={18} /> manoj.salunke360@gmail.com</span>
              <span className="flex items-center gap-2"><Linkedin size={18} /> linkedin.com/in/manoj-salunke-0360mjalways</span>
              <span className="text-sm text-gray-500">Nashik, Maharashtra, India</span>
            </div>
          </CardContent>
        </Card>

      </div>
    </div>
  );
}
