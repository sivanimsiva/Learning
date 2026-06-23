let products = [];

export async function GET() {
  return Response.json(products);
}

export async function POST(request) {
  const body = await request.json();
  products.push(body);

  return Response.json({ message: "Product added", products });
}