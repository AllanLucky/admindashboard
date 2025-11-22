import { Link } from "react-router-dom";

const PopularProductsData = [
  {
    id: "4356",
    product_name: "HP",
    product_thumbnail: "/images/Products/Headphones.webp",
    product_price: "$24,500",
    product_stock: 342,
  },
  {
    id: "4357",
    product_name: "Surface 10 Pro",
    product_thumbnail: "/images/Products/Headphones2.webp",
    product_price: "$1,200",
    product_stock: 150,
  },
  {
    id: "4358",
    product_name: "Samsung Galaxy S24",
    product_thumbnail: "/images/Products/S24-ultral.jpg",
    product_price: "$1,050",
    product_stock: 180,
  },
  {
    id: "4359",
    product_name: "Apple Watch Series 9",
    product_thumbnail: "/images/Products/deli-15.webp",
    product_price: "$450",
    product_stock: 90,
  },
  {
    id: "4360",
    product_name: "Samsung fold-7",
    product_thumbnail: "/images/Products/Z-fold-7.jpg",
    product_price: "$350",
    product_stock: 120,
  },
  {
    id: "4361",
    product_name: "Dell XPS 13",
    product_thumbnail: "/images/Products/infinix-INBOOK-X2-GEN11.jpg",
    product_price: "$1,400",
    product_stock: 75,
  },
  {
    id: "4362",
    product_name: "Surface 10 Pro",
    product_thumbnail: "/images/Products/Microsoft.jpg",
    product_price: "$100",
    product_stock: 200,
  },
  {
    id: "4567",
    product_name: "Sony Camera 3",
    product_thumbnail: "/images/Products/Sony Alpha A72.jpg",
    product_price: "$100",
    product_stock: 110,
  },
  {
    id: "4568",
    product_name: "Samsung Tab-S9",
    product_thumbnail: "/images/Products/Tab-s9.jpg",
    product_price: "$100",
    product_stock: 240,
  },
  {
    id: "4569",
    product_name: "Iphone 17 Pro",
    product_thumbnail: "/images/Products/iphone-17.jpg",
    product_price: "$100",
    product_stock: 240,
  },
];

const PopularProducts = () => {
  return (
    <div className="bg-white px-4 pt-3 rounded-sm border border-gray-200 w-full md:w-[20rem]">
      <strong className="text-gray-700 font-medium">Popular Products</strong>
      <div className="mt-4 flex flex-col gap-3">
        {PopularProductsData.map((product) => (
          <Link
            key={product.id}
            to={`/product/${product.id}`}
            className="flex items-center justify-between no-underline hover:no-underline"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gray-200 rounded-sm overflow-hidden flex-shrink-0">
                <img
                  className="w-full h-full object-cover"
                  src={product.product_thumbnail}
                  alt={product.product_name}
                />
              </div>
              <div className="flex flex-col">
                <p className="text-sm text-gray-800">{product.product_name}</p>
                <span
                  className={`text-sm font-medium ${product.product_stock === 0
                      ? "text-orange-500"
                      : "text-green-500"
                    }`}
                >
                  {product.product_stock === 0
                    ? "Out of stock"
                    : `${product.product_stock} In stock`}
                </span>
              </div>
            </div>
            <div className="text-sm text-gray-400 flex-shrink-0">
              {product.product_price}
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default PopularProducts;
