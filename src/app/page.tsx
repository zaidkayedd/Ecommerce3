'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { useStore } from '@/lib/store';

export default function Home() {
  const { products } = useStore();
  const featuredProducts = products.filter(p => p.featured);

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-gray-50 via-white to-gray-100 py-20 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto grid max-w-2xl grid-cols-1 gap-x-8 gap-y-16 sm:gap-y-20 lg:mx-0 lg:max-w-none lg:grid-cols-2">
            <div className="lg:pr-8 lg:pt-4">
              <div className="lg:max-w-lg">
                <h2 className="text-base font-semibold leading-7 text-gray-600">
                  Welcome to LuxeStore
                </h2>
                <p className="mt-2 text-5xl font-bold tracking-tight text-gray-900 sm:text-6xl">
                  Discover Premium Products
                </p>
                <p className="mt-6 text-lg leading-8 text-gray-600">
                  Explore our curated collection of exceptional products designed to elevate your lifestyle.
                  From elegant accessories to premium home goods, find everything you need.
                </p>
                <div className="mt-10 flex items-center gap-x-6">
                  <Link href="/products">
                    <Button size="lg" className="bg-gray-900 hover:bg-gray-800">
                      Shop Now
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                  <Link href="/about">
                    <Button size="lg" variant="outline">
                      Learn More
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
            <div className="relative lg:row-start-1 lg:col-start-2">
              <div className="relative -mx-6 lg:mx-0">
                <Image
                  src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&h=800&fit=crop"
                  alt="Luxury shopping experience"
                  width={1200}
                  height={800}
                  className="aspect-[3/2] w-full rounded-2xl object-cover shadow-2xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Why Choose LuxeStore?
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              We're committed to providing exceptional products and an unmatched shopping experience.
            </p>
          </div>
          <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-x-8 gap-y-12 sm:mt-20 lg:mx-0 lg:max-w-none lg:grid-cols-3">
            <div>
              <div className="flex items-center gap-x-3">
                <div className="h-10 w-10 flex items-center justify-center rounded-full bg-gray-900 text-white">
                  <Star className="h-5 w-5" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900">Premium Quality</h3>
              </div>
              <p className="mt-4 text-base leading-7 text-gray-600">
                Every product is carefully selected to ensure the highest quality standards and craftsmanship.
              </p>
            </div>
            <div>
              <div className="flex items-center gap-x-3">
                <div className="h-10 w-10 flex items-center justify-center rounded-full bg-gray-900 text-white">
                  <Star className="h-5 w-5" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900">Fast Delivery</h3>
              </div>
              <p className="mt-4 text-base leading-7 text-gray-600">
                Get your orders delivered quickly and safely with our reliable shipping partners worldwide.
              </p>
            </div>
            <div>
              <div className="flex items-center gap-x-3">
                <div className="h-10 w-10 flex items-center justify-center rounded-full bg-gray-900 text-white">
                  <Star className="h-5 w-5" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900">Excellent Support</h3>
              </div>
              <p className="mt-4 text-base leading-7 text-gray-600">
                Our dedicated team is always ready to assist you with any questions or concerns.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="py-20 bg-gray-50">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Featured Products
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              Discover our handpicked selection of premium items.
            </p>
          </div>
          <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-x-8 gap-y-10 sm:mt-20 lg:mx-0 lg:max-w-none lg:grid-cols-4">
            {featuredProducts.map((product) => (
              <Card key={product.id} className="group overflow-hidden transition-all hover:shadow-lg">
                <CardContent className="p-0">
                  <Link href={`/products/${product.id}`}>
                    <div className="relative aspect-square overflow-hidden bg-gray-100">
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                  </Link>
                </CardContent>
                <CardFooter className="flex flex-col items-start p-4">
                  <Link href={`/products/${product.id}`} className="w-full">
                    <h3 className="font-semibold text-gray-900 group-hover:text-gray-600 transition-colors">
                      {product.name}
                    </h3>
                  </Link>
                  <p className="mt-1 text-sm text-gray-600 line-clamp-2">{product.description}</p>
                  <p className="mt-2 text-lg font-bold text-gray-900">
                    ${product.price.toFixed(2)}
                  </p>
                </CardFooter>
              </Card>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link href="/products">
              <Button size="lg" variant="outline">
                View All Products
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Ready to Experience Luxury?
            </h2>
            <p className="mt-4 text-lg text-gray-300">
              Join thousands of satisfied customers who have made LuxeStore their shopping destination.
            </p>
            <div className="mt-10">
              <Link href="/products">
                <Button size="lg" variant="secondary">
                  Start Shopping
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
