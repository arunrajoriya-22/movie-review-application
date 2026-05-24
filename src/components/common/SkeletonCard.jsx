import React from 'react'

const SkeletonCard = () => (
  <div className="glass rounded-2xl overflow-hidden">
    {/* Poster */}
    <div className="skeleton h-64 w-full" />
    {/* Content */}
    <div className="p-4 space-y-3">
      <div className="skeleton h-4 w-3/4" />
      <div className="skeleton h-3 w-1/2" />
      <div className="flex gap-2">
        <div className="skeleton h-6 w-16 rounded-full" />
        <div className="skeleton h-6 w-12 rounded-full" />
      </div>
      <div className="skeleton h-3 w-full" />
      <div className="skeleton h-3 w-5/6" />
    </div>
  </div>
)

export const SkeletonGrid = ({ count = 8 }) => (
  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
    {Array.from({ length: count }).map((_, i) => (
      <SkeletonCard key={i} />
    ))}
  </div>
)

export const SkeletonReview = () => (
  <div className="glass rounded-2xl p-5 space-y-3">
    <div className="flex items-center gap-3">
      <div className="skeleton w-10 h-10 rounded-full" />
      <div className="space-y-2 flex-1">
        <div className="skeleton h-3 w-32" />
        <div className="skeleton h-3 w-24" />
      </div>
    </div>
    <div className="skeleton h-4 w-full" />
    <div className="skeleton h-4 w-full" />
    <div className="skeleton h-4 w-3/4" />
  </div>
)

export default SkeletonCard
