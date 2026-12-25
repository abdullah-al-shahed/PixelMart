import { SellerProfileView } from "@/components/sellers/seller-profile-view";

export default async function SellerPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-10">
      <SellerProfileView id={id} />
    </div>
  );
}