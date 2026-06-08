import type { Product } from "../types";

type ProductFormProps = {
  product?: Product; // There may or may not be a product
};

export default function ProductForm({ product }: ProductFormProps) {
  return (
    <>
      <div className="mb-4">
        <label className="text-gray-800" htmlFor="name">
          Product Name:
        </label>
        <input
          id="name"
          type="text"
          className="mt-2 block w-full p-3 bg-gray-50"
          placeholder="New product name"
          name="name"
          // defaultValue={state.product.name}
          defaultValue={product?.name} // Optional Chaining
        />
      </div>

      <div className="mb-4">
        <label className="text-gray-800" htmlFor="price">
          Price:
        </label>
        <input
          id="price"
          type="number"
          className="mt-2 block w-full p-3 bg-gray-50"
          placeholder="Product Price. e.g. 200, 300"
          name="price"
          // defaultValue={state.product.price}
          defaultValue={product?.price}
        />
      </div>
    </>
  );
}
