// app/products/[slug]/loading.tsx
import { Suspense } from 'react';
import Navbar from "../../../components/Navbar";

// Image Section Skeleton
function ImageSkeleton() {
  return (
    <div className="flex justify-center lg:justify-start">
      <div className="w-full max-w-lg">
        <div className="bg-gray-50 rounded-2xl p-12 border border-gray-100">
          <div className="w-full h-96 bg-gray-200 rounded-lg animate-pulse" />
        </div>
      </div>
    </div>
  );
}

// Details Section Skeleton
function DetailsSkeleton() {
  return (
    <div className="space-y-8">
      {/* Category Skeleton */}
      <div>
        <div className="h-3 w-24 bg-gray-200 rounded animate-pulse" />
      </div>

      {/* Title Skeleton */}
      <div className="space-y-3">
        <div className="h-10 w-full bg-gray-200 rounded animate-pulse" />
        <div className="h-10 w-3/4 bg-gray-200 rounded animate-pulse" />
      </div>

      {/* Price Skeleton */}
      <div className="pt-4 border-t border-gray-100">
        <div className="flex items-baseline gap-3">
          <div className="h-12 w-32 bg-gray-200 rounded animate-pulse" />
          <div className="h-6 w-20 bg-gray-200 rounded-full animate-pulse" />
        </div>
      </div>

      {/* Description Skeleton */}
      <div className="pt-4">
        <div className="h-6 w-32 bg-gray-200 rounded animate-pulse mb-3" />
        <div className="space-y-2">
          <div className="h-4 w-full bg-gray-200 rounded animate-pulse" />
          <div className="h-4 w-full bg-gray-200 rounded animate-pulse" />
          <div className="h-4 w-full bg-gray-200 rounded animate-pulse" />
          <div className="h-4 w-2/3 bg-gray-200 rounded animate-pulse" />
        </div>
      </div>
    </div>
  );
}

// Review Form Skeleton
function ReviewFormSkeleton() {
  return (
    <div className="mt-20 pt-12 border-t border-gray-100">
      <div className="max-w-2xl">
        <div className="h-8 w-48 bg-gray-200 rounded animate-pulse mb-8" />
        
        <div className="space-y-6">
          {/* Name Input Skeleton */}
          <div>
            <div className="h-4 w-16 bg-gray-200 rounded animate-pulse mb-2" />
            <div className="h-12 w-full bg-gray-200 rounded-xl animate-pulse" />
          </div>

          {/* Comment Textarea Skeleton */}
          <div>
            <div className="h-4 w-20 bg-gray-200 rounded animate-pulse mb-2" />
            <div className="h-32 w-full bg-gray-200 rounded-xl animate-pulse" />
          </div>

          {/* Submit Button Skeleton */}
          <div className="h-12 w-40 bg-gray-200 rounded-xl animate-pulse" />
        </div>
      </div>
    </div>
  );
}

export default function Loading() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Breadcrumb Skeleton */}
        <nav className="flex items-center gap-2 mb-12">
          <div className="h-4 w-16 bg-gray-200 rounded animate-pulse" />
          <div className="w-4 h-4 bg-gray-200 rounded animate-pulse" />
          <div className="h-4 w-20 bg-gray-200 rounded animate-pulse" />
          <div className="w-4 h-4 bg-gray-200 rounded animate-pulse" />
          <div className="h-4 w-32 bg-gray-200 rounded animate-pulse" />
        </nav>

        {/* Product Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-20">
          <Suspense fallback={<div className="h-96 bg-gray-100 rounded-2xl animate-pulse" />}>
            <ImageSkeleton />
          </Suspense>
          
          <Suspense fallback={<div className="h-96 bg-gray-100 rounded animate-pulse" />}>
            <DetailsSkeleton />
          </Suspense>
        </div>

        {/* Review Form */}
        <Suspense fallback={<div className="h-64 bg-gray-100 rounded animate-pulse" />}>
          <ReviewFormSkeleton />
        </Suspense>
      </div>
    </div>
  );
}