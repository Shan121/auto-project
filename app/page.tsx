"use client";

import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { AppDispatch, RootState } from "@/redux/store";
import {
  fetchProducts,
  setSearchQuery,
  setSortOption,
} from "@/redux/features/products/productSlice";
import { ProductCard } from "@/components/product/ProductCard";
import { SearchFilter } from "@/components/product/SearchFilter";
import { SortSelect } from "@/components/product/SortSelect";
import { Button } from "@/components/ui/button";
import { Loader2, AlertCircle } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";

export default function Home() {
  const dispatch = useDispatch<AppDispatch>();
  const { filteredItems, loading, error, searchQuery, sortOption } =
    useSelector((state: RootState) => state.products);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  if (loading) {
    return (
      <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center p-4">
        <Alert variant="destructive" className="max-w-md">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>{error}</AlertDescription>
          <Button
            onClick={() => dispatch(fetchProducts())}
            variant="outline"
            className="mt-4"
          >
            Try Again
          </Button>
        </Alert>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-2">
        <p className="text-muted-foreground">
          Browse and filter products
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 mb-8 items-start sm:items-center justify-between">
        <SearchFilter
          value={searchQuery}
          onChange={(value) => dispatch(setSearchQuery(value))}
        />
        <SortSelect
          value={sortOption}
          onChange={(value) => dispatch(setSortOption(value))}
        />
      </div>

      <p className="text-muted-foreground mb-6">
        Showing {filteredItems.length} products
      </p>

      {filteredItems.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-muted-foreground text-lg">No products found</p>
          <Button
            variant="outline"
            className="mt-4"
            onClick={() => {
              dispatch(setSearchQuery(""));
              dispatch(setSortOption("name-asc"));
            }}
          >
            Clear Filters
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredItems.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
