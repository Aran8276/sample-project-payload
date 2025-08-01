import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import configPromise from '@payload-config'
import Link from 'next/link'
import { getPayload } from 'payload'
import { cache } from 'react'

export async function generateStaticParams() {
  const payload = await getPayload({ config: configPromise })
  const cars = await payload.find({
    collection: 'car',
    draft: false,
    limit: 1000,
    overrideAccess: false,
    pagination: false,
    select: {
      slug: true,
    },
  })

  const params = cars.docs.map(({ slug }) => {
    return { slug }
  })

  return params
}

type Args = {
  params: Promise<{
    slug?: string
  }>
}

export default async function Car({ params: paramsPromise }: Args) {
  const { slug = '' } = await paramsPromise
  const car = await queryCarBySlug({ slug })

  if (!car) {
    return (
      <div className="flex flex-col space-y-2 p-8">
        <div className="">Car not found</div>
      </div>
    )
  }

  return (
    <section className="p-8">
      <Card className="">
        <div className="flex flex-col space-y-3 px-12 py-8">
          <h2 className="font-bold text-xl">Brand: {car.brand}</h2>
          <p>Model: {car.model}</p>
          <Link href="/car" className="w-fit">
            <Button>Return to car list</Button>
          </Link>
        </div>
      </Card>
    </section>
  )
}

const queryCarBySlug = cache(async ({ slug }: { slug: string }) => {
  const payload = await getPayload({ config: configPromise })

  const result = await payload.find({
    collection: 'car',
    limit: 1,
    pagination: false,
    where: {
      slug: {
        equals: slug,
      },
    },
  })

  return result.docs?.[0] || null
})
