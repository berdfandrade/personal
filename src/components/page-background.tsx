
import type { ReactNode } from "react"

interface PageBackgroundProps {
  children: ReactNode
}

export default function PageBackground({ children }: PageBackgroundProps) {
  return (
    <div className="bg-[#080c16] min-h-screen min-w-screen">
      {children}
    </div>
  )
}
