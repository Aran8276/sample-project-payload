import { getPayload } from 'payload'
import React from 'react'
import configPromise from '@payload-config'
import { headers as getHeaders } from 'next/headers.js'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

export default async function Page() {
  const headers = await getHeaders()
  const payload = await getPayload({ config: configPromise })
  const { user } = await payload.auth({ headers })

  const cars = await payload.find({
    collection: 'car',
    depth: 1,
    limit: 12,
    overrideAccess: false,
    select: {
      brand: true,
      model: true,
      slug: true,
      createdAt: true,
    },
  })

  console.log(cars)

  return (
    <section className="flex flex-col space-y-3 p-8">
      <div className="flex space-x-3">
        <Link className="w-fit" href={'/'}>
          <Button>Home</Button>
        </Link>
        {user && (
          <Link className="w-fit" href={'/admin/collections/car'}>
            <Button>Add car</Button>
          </Link>
        )}
      </div>
      <div className="grid grid-cols-3 gap-12">
        {cars.docs.map((item, index) => (
          <Card key={index}>
            <div className="flex flex-col space-y-3 px-12 py-8">
              <h2 className="font-bold text-xl">{item.brand}</h2>
              <p>{item.model}</p>
              <Link href={`/car/${item.slug}`} className="w-fit">
                <Button>Go</Button>
              </Link>
            </div>
          </Card>
        ))}
      </div>
    </section>
  )
}
