"use client";

import { useEffect, useState } from "react";
import { menuCategories, type MenuLanguage } from "./menu-data";

const translations = {
  en: {
    menuTitle: "Our menu",
    intro: "Choose a category and find your favorite.",
    allCategories: "All",
    categoryLabel: "Categories",
    itemCount: "items",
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
}: {
  category: (typeof menuCategories)[number];
  language: MenuLanguage;
  itemCount: string;
}) {
  return (
    <article className="menu-card">
      <div className="menu-card-heading">
        <div>
          <h2>{category.name[language]}</h2>
          <span>{category.items.length} {itemCount}</span>
        </div>
        <span className="menu-card-mark" aria-hidden="true">✳</span>
      </div>
      <ul className="menu-items">
        {category.items.map((menuItem) => (
          <li className="menu-item" key={menuItem.name.en}>
            <span className="menu-item-name">{menuItem.name[language]}</span>
            <span className="menu-item-prices">
              {menuItem.prices.map((option, index) => (
                <span className="price-option" key={`${menuItem.name.en}-${index}`}>
                  {option.label && (
                    <span className="price-option-label">{option.label[language]}</span>
                  )}
                  <span className={option.amount === null ? "price-unavailable" : "price-amount"}>
                    {option.amount === null ? "—" : `₹${option.amount}`}
                  </span>
                </span>
              ))}
            </span>
          </li>
        ))}
      </ul>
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
        <a className="wordmark" href="#menu" aria-label="Tasty Fastfood menu">
          tasty<span className="wordmark-dot">.</span>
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
              key={category.id}
              language={language}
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
