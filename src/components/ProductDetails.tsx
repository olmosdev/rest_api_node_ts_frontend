import {
  /*Link,*/ Form,
  useNavigate,
  redirect,
  type ActionFunctionArgs,
  useFetcher,
} from "react-router-dom";
import type { Product } from "../types";
import { formatCurrency } from "../utils";
import { deleteProduct } from "../services/ProductService";

type ProductDetailsProps = {
  product: Product;
};

// eslint-disable-next-line react-refresh/only-export-components
export async function action({ params }: ActionFunctionArgs) {
  if (params.id !== undefined) {
    await deleteProduct(+params.id);
    return redirect("/");
  }
}

/*
"Link" can only be used within "return()", in the presentation. 
Unlike "Link", "useNavigate()" can be used in or before "return()" and even in functions. For example: after a user has logged out
*/

export default function ProductDetails({ product }: ProductDetailsProps) {
  // useFetcher() from react-router-dom is useful to not redirect the user on the same page
  const fetcher = useFetcher();

  const navigate = useNavigate();

  // TODO: Update data using react-router-dom and not useMemo()
  const isAvailable = product.availability;
  return (
    <tr className="border-b ">
      <td className="p-3 text-lg text-gray-800">{product.name}</td>
      <td className="p-3 text-lg text-gray-800">
        {formatCurrency(product.price)}
      </td>
      <td className="p-3 text-lg text-gray-800">
        <fetcher.Form method="POST">
          <button
            type="submit"
            name="id"
            value={product.id}
            className={`${isAvailable ? "text-black" : "text-red-600"} rounded-lg p-2 text-xs uppercase font-bold w-full border border-black-100 hover:cursor-pointer`}
          >
            {isAvailable ? "Available" : "Not Available"}
          </button>
          {/* <input type="hidden" name="id" value={product.id} /> */}
        </fetcher.Form>
      </td>
      <td className="p-3 text-lg text-gray-800 ">
        <div className="flex gap-2 items-center">
          {/* <Link
            to={`/products/${product.id}/edit`}
            className="bg-indigo-600 text-white rounded-lg w-full p-2 uppercase font-bold text-xs text-center"
          >
            Edit
          </Link> */}
          <button
            onClick={
              () =>
                // navigate(`/products/${product.id}/edit`, {
                //   state: {
                //     // product: product
                //     product, // Since the key and value have the same nave, we can do this
                //   },
                // })
                navigate(`/products/${product.id}/edit`) // Another approach: Enabling editing from the URL
            }
            className="bg-indigo-600 text-white rounded-lg w-full p-2 uppercase font-bold text-xs text-center"
          >
            Edit
          </button>

          <Form
            className="w-full"
            method="POST"
            // To add actions in components, the url of the "action" of the form must correspond to what you define in the path dek router.tsx
            action={`products/${product.id}/delete`}
            onSubmit={(e) => {
              if (!confirm("Delete product?")) {
                e.preventDefault();
              }
            }}
          >
            <input
              type="submit"
              value="Delete"
              className="bg-red-600 text-white rounded-lg w-full p-2 uppercase font-bold text-xs text-center"
            />
          </Form>
        </div>
      </td>
    </tr>
  );
}
