'use client'

import Link from 'next/link'
import { useTransition } from 'react'
import { toggleDemoEncargos } from '@/app/actions/toggleDemo'

export function DemoSwitch({ encargosActivo }: { encargosActivo: boolean }) {
  const [pending, startTransition] = useTransition()

  return (
    <div className="demo-switch">
      <Link href="/propuesta" className="demo-switch-link">
        Propuesta comercial
      </Link>
      <button
        type="button"
        onClick={() => startTransition(() => toggleDemoEncargos(!encargosActivo))}
        disabled={pending}
        className={`demo-switch-toggle ${encargosActivo ? 'is-on' : ''}`}
        aria-pressed={encargosActivo}
      >
        <span className="demo-dot" aria-hidden="true" />
        {pending ? 'Actualizando…' : encargosActivo ? 'Encargos ON' : 'Encargos OFF'}
      </button>
    </div>
  )
}
