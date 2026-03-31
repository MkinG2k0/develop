import type { Metadata } from "next";
import { LandingPage } from "@/widgets/landing";

export const metadata: Metadata = {
  title: "Разработка сайтов под заказ",
  description:
    "Закажите разработку сайта под ключ: лендинг, многостраничный сайт или веб-приложение. Работа по этапам, прозрачные сроки и стоимость.",
  keywords: [
    "разработка под заказ",
    "разработка сайтов под заказ",
    "заказать сайт",
    "разработка лендинга",
    "создание сайта под ключ",
    "веб разработка на заказ",
  ],
  alternates: {
    canonical: "/",
  },
};

const HomePage = () => {
  return <LandingPage />;
};

export default HomePage;
