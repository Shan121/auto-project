import Image from 'next/image';
import { Product } from '@/types/product';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <Card className="overflow-hidden transition-shadow hover:shadow-lg">
      <div className="relative h-48 w-full bg-gray-100">
        <Image
          src={product.image}
          alt={product.title}
          fill
          className="object-contain p-4"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </div>
      <CardHeader className="pb-2">
        <Badge variant="secondary" className="w-fit mb-2">
          {product.category}
        </Badge>
        <h3 className="font-semibold text-lg line-clamp-2 leading-tight">
          {product.title}
        </h3>
      </CardHeader>
      <CardContent>
        <p className="text-2xl font-bold text-primary">
          ${product.price.toFixed(2)}
        </p>
        <div className="flex items-center mt-2 text-sm text-muted-foreground">
          <span className="text-yellow-500 mr-1">★</span>
          {product.rating.rate} ({product.rating.count} reviews)
        </div>
      </CardContent>
    </Card>
  );
}