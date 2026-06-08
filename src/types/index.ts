import {
  object,
  string,
  number,
  boolean,
  type InferOutput,
  array,
} from "valibot";

export const DraftProductSchema = object({
  name: string(),
  price: number(),
});

export const ProductSchema = object({
  id: number(),
  name: string(),
  price: number(),
  availability: boolean(),
});

export const ProductsSchema = array(ProductSchema);
// "InferOutput" takes the schema and converts it into a type
export type Product = InferOutput<typeof ProductSchema>;
