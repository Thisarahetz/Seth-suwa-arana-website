import type { Metadata, Viewport } from "next";
import { Abhaya_Libre, Noto_Sans_Sinhala } from "next/font/google";
import { Providers } from "@/components/Providers";
import "./globals.css";

const abhaya = Abhaya_Libre({
  variable: "--font-abhaya",
  subsets: ["sinhala", "latin"],
  weight: ["500", "700", "800"],
  display: "swap",
});

const noto = Noto_Sans_Sinhala({
  variable: "--font-noto-sinhala",
  subsets: ["sinhala", "latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "සෙත්සුව වෙද මැදුර | ආයුර්වේද බෙහෙත් ශාලාව · ගනේමුල්ල, ගම්පහ",
  description:
    "පරපුරෙන් ආ දේශීය වෙදකමේ ප්‍රඥාව, උපාධිධාරී ආයුර්වේද වෛද්‍යවරියකගේ සැලකිල්ල සමඟ. කඨී වස්ති, ශිරෝධාරා, අග්නි කර්ම සහ වාත, සන්ධි, චර්ම රෝග සඳහා ප්‍රතිකාර.",
  openGraph: {
    title: "සෙත්සුව වෙද මැදුර",
    description: "ගනේමුල්ල, ගම්පහ · ලියාපදිංචි ආයුර්වේද බෙහෙත් ශාලාව",
    locale: "si_LK",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#1e140c",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="si" className={`${abhaya.variable} ${noto.variable}`}>
      <body className="font-sans">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
