"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { menuCategories, type MenuLanguage } from "./menu-data";

const translations = {
  en: {
    menuTitle: "Our menu",
    intro: "Choose a category and find your favorite.",
    allCategories: "All",
    categoryLabel: "Categories",
    itemCount: "items",
    itemLabel: "Item",
    priceLabel: "Price",
    priceNote: "Prices in Indian rupees (₹)",
    unavailableNote: "— No price listed",
    uncertainItemNote: "* Item name is unclear in the source menu photo.",
    languageLabel: "Choose language",
  },
  gu: {
    menuTitle: "અમારું મેનૂ",
    intro: "વિભાગ પસંદ કરો અને તમારી મનપસંદ વાનગી શોધો.",
    allCategories: "બધું",
    categoryLabel: "વિભાગો",
    itemCount: "વાનગીઓ",
    itemLabel: "વાનગી",
    priceLabel: "કિંમત",
    priceNote: "કિંમત ભારતીય રૂપિયામાં (₹)",
    unavailableNote: "— કિંમત આપેલી નથી",
    uncertainItemNote: "* મૂળ મેનૂના ફોટામાં આ વાનગીનું નામ સ્પષ્ટ નથી.",
    languageLabel: "ભાષા પસંદ કરો",
  },
} as const;

const languages: { code: MenuLanguage; label: string }[] = [
  { code: "en", label: "EN" },
  { code: "gu", label: "ગુજ" },
];

function MenuCard({
  category,
  language,
  itemCount,
  itemLabel,
  priceLabel,
}: {
  category: (typeof menuCategories)[number];
  language: MenuLanguage;
  itemCount: string;
  itemLabel: string;
  priceLabel: string;
}) {
  const priceHeaders =
    category.items[0]?.prices.map((option) => option.label?.[language] ?? priceLabel) ?? [];

  return (
    <article className="menu-card">
      <div className="menu-card-heading">
        <div>
          <h2>{category.name[language]}</h2>
          <span>{category.items.length} {itemCount}</span>
        </div>
        {category.image && (
          <Image
            className="menu-card-photo"
            src={category.image.src}
            alt={category.image.alt[language]}
            width={240}
            height={160}
            sizes="(max-width: 700px) 96px, 120px"
          />
        )}
      </div>
      <div className="menu-table-wrap">
        <table className="menu-table" aria-label={category.name[language]}>
          <thead>
            <tr>
              <th scope="col">{itemLabel}</th>
              {priceHeaders.map((header, index) => (
                <th scope="col" key={`${header}-${index}`}>{header}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {category.items.map((menuItem) => (
              <tr key={menuItem.name.en}>
                <th scope="row">{menuItem.name[language]}</th>
                {priceHeaders.map((_, index) => {
                  const amount = menuItem.prices[index]?.amount ?? null;
                  return (
                    <td
                      className={amount === null ? "price-unavailable" : undefined}
                      key={`${menuItem.name.en}-${index}`}
                    >
                      {amount === null ? "—" : `₹${amount}`}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </article>
  );
}

export default function Home() {
  const [language, setLanguage] = useState<MenuLanguage>("en");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const copy = translations[language];
  const visibleCategories =
    selectedCategory === "all"
      ? menuCategories
      : menuCategories.filter((category) => category.id === selectedCategory);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  return (
    <main className="menu-app">
      <header className="menu-header">
        <a className="brand-link" href="#menu" aria-label="Tasty Fastfood menu">
          <Image
            className="brand-logo"
            src="/logo.svg"
            alt="Tasty Fastfood"
            width={214}
            height={50}
            priority
          />
        </a>
        <div className="header-controls">
          <span className="header-caption">FAST FOOD MENU</span>
          <div className="language-switcher" role="group" aria-label={copy.languageLabel}>
            {languages.map((option) => (
              <button
                key={option.code}
                type="button"
                lang={option.code}
                aria-pressed={language === option.code}
                onClick={() => setLanguage(option.code)}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
      </header>

      <section className="menu-section" id="menu" aria-labelledby="menu-title">
        <div className="menu-intro">
          <div>
            <p className="eyebrow"><span className="eyebrow-dot" />Tasty Fastfood</p>
            <h1 id="menu-title">{copy.menuTitle}</h1>
            <p className="menu-intro-text">{copy.intro}</p>
          </div>
          <p className="currency-note">{copy.priceNote}</p>
        </div>

        <div className="category-toolbar">
          <span className="category-label">{copy.categoryLabel}</span>
          <div className="category-filters" aria-label={copy.categoryLabel}>
            <button
              type="button"
              className={`category-filter${selectedCategory === "all" ? " is-active" : ""}`}
              aria-pressed={selectedCategory === "all"}
              onClick={() => setSelectedCategory("all")}
            >
              {copy.allCategories}
            </button>
            {menuCategories.map((category) => (
              <button
                type="button"
                className={`category-filter${selectedCategory === category.id ? " is-active" : ""}`}
                aria-pressed={selectedCategory === category.id}
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
              >
                {category.name[language]}
              </button>
            ))}
          </div>
        </div>

        <div className="menu-grid">
          {visibleCategories.map((category) => (
            <MenuCard
              category={category}
              itemCount={copy.itemCount}
              itemLabel={copy.itemLabel}
              key={category.id}
              language={language}
              priceLabel={copy.priceLabel}
            />
          ))}
        </div>
        <p className="menu-footnote">
          <span>{copy.unavailableNote}</span>
          <span>{copy.uncertainItemNote}</span>
        </p>
      </section>
    </main>
  );
}
