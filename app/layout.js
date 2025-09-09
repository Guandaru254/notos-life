import "@css/aos.css";
import "@css/bootstrap.min.css";
import "@css/flaticon.min.css";
import "@css/fontawesome-5.14.0.min.css";
import "@css/magnific-popup.min.css";
import "@css/nice-select.min.css";
import "@css/slick.min.css";
import "@css/style.css";
import "./globals.css";
export const metadata = {
  title: "Notos Kitchen Bar",
  description: "Discover our Nairobi restaurant serving delicious meals made with fresh ingredients. Enjoy a warm ambiance, exceptional service, and a true taste of Kenya. Perfect for family dining, casual meetups, and special occasions.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
