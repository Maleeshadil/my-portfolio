import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { Section, SectionHeader } from "../ui/Section";
import { Card } from "../ui/Card";
import { Button } from "../ui/Button";
import { certifications } from "../../data/portfolio";
import { Certification } from "../../types";
import { ExternalLink, ZoomIn, X } from "lucide-react";

export const Certifications = () => {
  const [selectedCert, setSelectedCert] = useState<Certification | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (selectedCert && !dialog.open) {
      dialog.showModal();
    } else if (!selectedCert && dialog.open) {
      dialog.close();
    }
  }, [selectedCert]);

  const handleBackdropClick = (e: React.MouseEvent<HTMLDialogElement>) => {
    if (e.target === dialogRef.current) {
      setSelectedCert(null);
    }
  };

  return (
    <Section id="certifications">
      <SectionHeader
        eyebrow="Credentials"
        title="Verified"
        accent="Certifications"
        subtitle="Professional certifications validating my continuous learning across software engineering and modern web stacks."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
        {certifications.map((cert, index) => (
          <motion.div
            key={cert.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: Math.min(index * 0.05, 0.25) }}
            viewport={{ once: true, margin: "-40px" }}
            className="h-full"
          >
            <Card className="h-full flex flex-col p-0 overflow-hidden group">
              {cert.imageUrl && (
                <button
                  type="button"
                  onClick={() => setSelectedCert(cert)}
                  aria-label={`Preview ${cert.title} certificate`}
                  className="relative aspect-[4/3] w-full bg-slate-950/80 border-b border-slate-800/80 overflow-hidden cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                >
                  <img
                    src={cert.imageUrl}
                    alt={cert.title}
                    loading="lazy"
                    className="w-full h-full object-contain p-2 transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium bg-slate-950/80 text-slate-200 border border-white/15 backdrop-blur-md opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
                    <ZoomIn size={13} />
                    Preview
                  </span>
                </button>
              )}

              <div className="p-5 sm:p-6 flex flex-col flex-1 text-center">
                <span className="inline-block mx-auto text-xs font-mono text-blue-300 bg-blue-500/10 border border-blue-500/20 px-2.5 py-0.5 rounded-full mb-2.5">
                  {cert.year}
                </span>

                <h3 className="text-base sm:text-lg font-bold text-white mb-1.5 leading-snug">
                  {cert.title}
                </h3>

                <p className="text-sm text-blue-400 font-medium mb-4">
                  {cert.issuer}
                </p>

                {cert.credentialID && (
                  <div className="mb-4">
                    <p className="text-[11px] font-mono text-slate-500 uppercase tracking-wider mb-1">
                      Credential ID
                    </p>
                    <p className="text-xs text-slate-300 font-mono bg-slate-950/80 border border-slate-800 px-2.5 py-1.5 rounded-lg inline-block max-w-full truncate">
                      {cert.credentialID}
                    </p>
                  </div>
                )}

                {cert.verificationUrl && (
                  <div className="mt-auto pt-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => window.open(cert.verificationUrl, "_blank")}
                      className="w-full"
                    >
                      <ExternalLink size={15} />
                      Verify Credential
                    </Button>
                  </div>
                )}
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Certificate Lightbox Modal */}
      <dialog
        ref={dialogRef}
        aria-labelledby="cert-modal-title"
        onClose={() => setSelectedCert(null)}
        onClick={handleBackdropClick}
        className="app-dialog m-auto w-[min(94vw,48rem)] max-h-[90dvh] rounded-2xl bg-[#0b1120] text-slate-100 border border-slate-800 p-0 shadow-2xl overflow-y-auto"
      >
        {selectedCert && (
          <div>
            <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-slate-800">
              <div className="min-w-0">
                <h1
                  id="cert-modal-title"
                  className="text-base sm:text-lg font-bold text-white truncate"
                >
                  {selectedCert.title}
                </h1>
                <p className="text-xs sm:text-sm text-blue-400">
                  {selectedCert.issuer} · {selectedCert.year}
                </p>
              </div>
              <button
                type="button"
                autofocus
                onClick={() => setSelectedCert(null)}
                aria-label="Close certificate preview"
                className="min-w-[40px] min-h-[40px] inline-flex items-center justify-center rounded-xl bg-slate-800 text-slate-300 hover:text-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                <X size={18} />
              </button>
            </div>

            {selectedCert.imageUrl && (
              <div className="p-4 sm:p-6 bg-slate-950/60 flex justify-center">
                <img
                  src={selectedCert.imageUrl}
                  alt={selectedCert.title}
                  className="max-h-[65dvh] w-auto rounded-lg object-contain"
                />
              </div>
            )}

            {selectedCert.verificationUrl && (
              <div className="px-5 py-4 border-t border-slate-800 flex justify-end">
                <Button
                  size="sm"
                  onClick={() =>
                    window.open(selectedCert.verificationUrl, "_blank")
                  }
                >
                  <ExternalLink size={15} />
                  Open Official Verification
                </Button>
              </div>
            )}
          </div>
        )}
      </dialog>
    </Section>
  );
};
