import fs from 'fs'
import path from 'path'
import { Navigation } from '@/components/navigation'
import { Reveal } from '@/components/reveal'
import { ArrowUpRight } from 'lucide-react'
import { profile } from '@/data/profile'

export const metadata = {
  title: 'Certifications',
  description: 'Certifications and achievements',
}

export default function CertificatesPage() {
  const certificatesDir = path.join(process.cwd(), 'public', 'certificates')
  let files: string[] = []
  
  try {
    if (fs.existsSync(certificatesDir)) {
      files = fs.readdirSync(certificatesDir)
        .filter(file => file !== '.DS_Store' && !file.startsWith('.'))
    }
  } catch (error) {
    console.error('Failed to read certificates directory', error)
  }

  // Sort files so that the order is consistent
  files.sort()

  const images = files.filter(f => f.match(/\.(jpeg|jpg|png|webp)$/i))
  const pdfs = files.filter(f => f.match(/\.pdf$/i))

  return (
    <>
      <Navigation />
      <main id="main" className="grain overflow-hidden bg-bg min-h-screen">
        <section className="relative pt-[140px] pb-[120px] px-6 md:px-12 lg:px-20 min-h-[90vh] flex flex-col bg-bg">
          <div className="mx-auto w-full max-w-[1400px]">
            <Reveal>
              <h1 className="text-display md:text-[80px] lg:text-[96px] text-ink mb-6 font-serif font-extrabold leading-none tracking-tight text-center">
                Certifications
              </h1>
              <div className="flex items-center justify-center gap-4 mb-16">
                <span className="h-[4px] w-28 bg-accent rounded-full" />
                <span className="h-3.5 w-3.5 rounded-full bg-accent" />
                <span className="h-[4px] w-28 bg-accent rounded-full" />
              </div>
            </Reveal>

            {/* Images Grid */}
            {images.length > 0 && (
              <Reveal delay={0.1}>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                  {images.map((file, i) => (
                    <div key={file} className="bg-white border border-border p-4 rounded-card shadow-soft flex flex-col justify-center items-center hover:-translate-y-1 transition-transform duration-300">
                      <a href={`/certificates/${file}`} target="_blank" rel="noreferrer" className="w-full relative rounded-2xl overflow-hidden bg-bg flex items-center justify-center cursor-pointer group">
                        <img 
                          src={`/certificates/${file}`} 
                          alt={`Certificate ${i + 1}`} 
                          className="w-full h-auto object-contain max-h-[400px] transition-transform duration-500 group-hover:scale-[1.03]"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-ink/0 group-hover:bg-ink/5 transition-colors duration-300 flex items-center justify-center">
                           <div className="opacity-0 group-hover:opacity-100 bg-white/90 p-3 rounded-full shadow-soft transition-opacity duration-300 transform group-hover:scale-100 scale-90">
                              <ArrowUpRight size={24} className="text-accent" />
                           </div>
                        </div>
                      </a>
                    </div>
                  ))}
                </div>
              </Reveal>
            )}

            {/* PDFs List */}
            {pdfs.length > 0 && (
              <Reveal delay={0.2}>
                <div className="mt-16">
                  <h3 className="text-h3 font-serif font-bold text-ink mb-6 text-center lg:text-left">Documents</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {pdfs.map(file => (
                      <a 
                        key={file}
                        href={`/certificates/${file}`}
                        target="_blank"
                        rel="noreferrer"
                        className="group flex items-center justify-between p-6 bg-white border border-border rounded-card hover:border-accent hover:shadow-soft transition-all duration-300"
                      >
                        <span className="font-semibold text-ink group-hover:text-accent transition-colors break-all pr-4">
                          {file}
                        </span>
                        <ArrowUpRight size={24} className="text-muted group-hover:text-accent transition-colors shrink-0" />
                      </a>
                    ))}
                  </div>
                </div>
              </Reveal>
            )}

            {files.length === 0 && (
              <div className="text-center text-muted mt-12 font-medium">
                No certificates available at the moment.
              </div>
            )}
            
            <div className="mt-20 flex justify-center">
               <a href="/" className="inline-flex h-[50px] items-center justify-center rounded-[12px] bg-accent px-[30px] text-sm font-semibold text-white transition-all hover:bg-accent-hover hover:scale-[1.02]">
                  Return to Home
               </a>
            </div>
          </div>
        </section>
      </main>
      
      {/* Footer */}
      <footer className="bg-white py-12 text-ink border-t border-border">
        <div className="mx-auto w-full max-w-[1400px] px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6 text-caption font-semibold uppercase tracking-[.15em] text-muted/60">
          <div>
            © {new Date().getFullYear()} {profile.name} — All rights reserved.
          </div>
          <div className="flex gap-6">
            <a href="/#about" className="hover:text-accent transition-colors">About</a>
            <a href="/#experience" className="hover:text-accent transition-colors">Experience</a>
          </div>
        </div>
      </footer>
    </>
  )
}
