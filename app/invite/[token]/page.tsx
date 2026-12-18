import Page from "../../page";
import { GET_SHEET } from "../../api/sheet";

type Props = {
  params: Promise<{ token: string }>;
};

export default async function InvitePage({ params }: Props) {
  const { token } = await params;

  try {
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;
    const req = new Request(
      `${baseUrl}/api?token=${encodeURIComponent(token)}`,
    );

    const res = await GET_SHEET(req);

    const data = res.ok ? await res.json() : null;

    return <Page guestName={data?.name ?? "Tamu Undangan"} />;
  } catch (error) {
    console.error("Failed get Data:", error);

    return <Page guestName="Tamu Undangan" />;
  }
}
