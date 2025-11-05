// app/products/[slug]/page.tsx
import React from "react";
import { Product } from "../../../components/FilterProvider";
import Navbar from "../../../components/Navbar";
import Link from "next/link";
import { submitReview }  from "@/actions/submitReview";

// Function to get a single product by ID
async function getProduct(productId: string): Promise<Product | null> {
  try {
    const id = parseInt(productId);
    const response = await fetch(`https://fakestoreapi.com/products/${id}`);

    if (!response.ok) {
      return null;
    }

    const product = await response.json();
    return product;
  } catch (error) {
    console.error("Error fetching product:", error);
    return null;
  }
}

// This function tells Next.js which product pages to pre-build
export async function generateStaticParams() {
  try {
    const response = await fetch("https://fakestoreapi.com/products");
    const products: Product[] = await response.json();
    return products.map((product) => ({
      slug: product.id.toString(),
    }));
  } catch (error) {
    return [];
  }
}

// Review Form Component (Client-side)
function ReviewForm({ productId }: { productId: number }) {
  return (
    <div className="mt-20 pt-12 border-t border-gray-100">
      <div className="max-w-2xl">
        <h2 className="text-2xl font-light text-gray-900 mb-8 tracking-tight">
          Share Your Thoughts
        </h2>

        <form action={submitReview} className="space-y-6">                 
          <input type="hidden" name="productId" value={productId} />

          <div>
            <label
              htmlFor="name"
              className="block text-sm font-light text-gray-600 mb-2"
            >
              Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              required
              className="w-full px-4 py-3 bg-gray-100 border border-gray-600 rounded-xl focus:outline-none focus:border-blue-300 focus:bg-white transition-all font-light text-gray-900"
              placeholder="Your name"
            />
          </div>

          <div>
            <label
              htmlFor="comment"
              className="block text-sm font-light text-gray-600 mb-2"
            >
              Review
            </label>
            <textarea
              id="comment"
              name="comment"
              required
              rows={5}
              className="w-full px-4 py-1 bg-gray-100 border border-gray-600 rounded-xl focus:outline-none focus:border-blue-300 focus:bg-white transition-all resize-none font-light text-gray-900"
              placeholder="Share your experience with this product..."
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="text-blue-500 px-8 py-3 rounded-xl hover:bg-blue-50 transition-all font-light border border-blue-100 flex items-center gap-2"
          >
            Submit Review
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>
        </form>
      </div>
    </div>
  );
}

// Main component that displays the product page
interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

const ProductPage: React.FC<ProductPageProps> = async ({ params }) => {
  const { slug } = await params;
  const product = await getProduct(slug);

  // If product doesn't exist, show error message
  if (!product) {
    return (
      <div className="min-h-screen bg-white">
        <Navbar />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="min-h-[60vh] flex items-center justify-center">
            <div className="text-center max-w-md">
              <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gray-50 flex items-center justify-center">
                <svg
                  className="w-10 h-10 text-gray-300"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </div>
              <h1 className="text-3xl font-light text-gray-900 mb-3 tracking-tight">
                Product Not Found
              </h1>
              <p className="text-gray-400 mb-8 font-light">
                The product you're looking for doesn't exist or has been
                removed.
              </p>
              <Link
                href="/products"
                className="inline-flex items-center gap-2 text-blue-500 px-6 py-3 rounded-xl hover:bg-blue-50 transition-all font-light border border-blue-100"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M10 19l-7-7m0 0l7-7m-7 7h18"
                  />
                </svg>
                Back to Products
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // If product exists, display product details
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Breadcrumb navigation */}
        <nav className="flex items-center gap-2 mb-12 text-sm font-light">
          <Link
            href="/"
            className="text-gray-400 hover:text-gray-900 transition-colors"
          >
            Home
          </Link>
          <svg
            className="w-4 h-4 text-gray-300"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 5l7 7-7 7"
            />
          </svg>
          <Link
            href="/products"
            className="text-gray-400 hover:text-gray-900 transition-colors"
          >
            Products
          </Link>
          <svg
            className="w-4 h-4 text-gray-300"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 5l7 7-7 7"
            />
          </svg>
          <span className="text-gray-900">{product.title}</span>
        </nav>

        {/* Product layout - image on left, details on right */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-20">
        
          {/* Product Image Section */}
          <div className="flex justify-center lg:justify-start">
            <div className="w-full max-w-lg">
              <div className="bg-gray-50 rounded-2xl p-12 border border-gray-100">
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-96 object-contain"
                />
              </div>
            </div>
          </div>

          {/* Product Details Section */}
          <div className="space-y-8">
            {/* Category */}
            <div>
              <span className="text-xs text-gray-400 font-light uppercase tracking-widest">
                {product.category}
              </span>
            </div>

            {/* Product Title */}
            <div>
              <h1 className="text-4xl lg:text-5xl font-light text-gray-900 leading-tight tracking-tight mb-4">
                {product.title}
              </h1>
            </div>

            {/* Price */}
            <div className="pt-4 border-t border-gray-100">
              <div className="flex items-baseline gap-3">
                <p className="text-5xl font-light text-gray-900">
                  ${product.price.toFixed(2)}
                </p>
                <span className="text-sm text-green-600 font-light bg-green-50 px-3 py-1 rounded-full">
                  In Stock
                </span>
              </div>
            </div>

            {/* Product Description */}
            <div className="pt-4">
              <h2 className="text-lg font-light text-gray-900 mb-3 tracking-tight">
                Description
              </h2>
              <p className="text-gray-700 leading-relaxed font-light">
                {product.description}
              </p>
            </div>
          </div>
        </div>

        {/* Review Form */}
        <ReviewForm productId={product.id} />
      </div>
    </div>
  );
};

export default ProductPage;
