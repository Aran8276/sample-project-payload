import React from 'react'
import { headers as getHeaders } from 'next/headers.js'
import config from '@/payload.config'
import { getPayload } from 'payload'
import './styles.css'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default async function HomePage() {
  const headers = await getHeaders()
  const payloadConfig = await config
  const payload = await getPayload({ config: payloadConfig })
  const { user } = await payload.auth({ headers })

  return (
    <section className="flex flex-col space-y-3 p-8">
      {user ? (
        <p>Hello {user?.email}</p>
      ) : (
        <p>
          You are not logged in. <Link href={'/admin/login'}>Login</Link>
        </p>
      )}
      <Link href={'/car'} className="w-fit">
        <Button>View car list</Button>
      </Link>
    </section>
  )
}
