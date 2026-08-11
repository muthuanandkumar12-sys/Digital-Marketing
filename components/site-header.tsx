"use client";

import Image from "next/image";
import Link from "next/link";
import { FormEvent, useState } from "react";
import { navigationItems } from "./course-content";

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [query, setQuery] = useState("");

  function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
  }

  return (
    <header className="hero-content relative flex items-center justify-between gap-6 px-6 pb-4 pt-6 sm:px-10 lg:px-[78px] lg:pb-0 lg:pt-[29px]">
      <Link
        href="/"
        className="shrink-0 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--color-hero-cyan)"
        aria-label="Velearn home"
      >
        <Image
          src="/assets/velearn-logo-white.png"
          alt="Velearn"
          width={224}
          height={67}
          priority
          className="h-auto w-[150px] sm:w-[185px] lg:w-[224px]"
        />
      </Link>

      <div className="hidden flex-1 items-center justify-end gap-5 xl:flex">
        <nav aria-label="Primary navigation">
          <ul className="flex items-center gap-8">
            {navigationItems.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className="nav-link inline-flex items-center gap-1.5 whitespace-nowrap rounded-sm text-[14.92px] font-medium text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--color-hero-cyan) hover:text-(--color-hero-cyan)"
                >
                  {item.label}
                  {item.hasMenu ? (
                    <Image src="/assets/nav-chevron.svg" alt="" width={8} height={5} aria-hidden="true" className="h-[5px] w-[8px] invert" />
                  ) : null}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <form
          role="search"
          onSubmit={handleSearch}
          className="search-control ml-3 flex h-[42px] w-[214px] items-center rounded-(--radius-search) border border-white px-3.5 focus-within:border-(--color-hero-cyan)"
        >
          <Image
            src="/assets/search-icon.svg"
            alt=""
            width={15}
            height={15}
            aria-hidden="true"
            className="mr-2 h-[15px] w-[15px] shrink-0 invert"
          />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            aria-label="Search courses"
            placeholder="Search"
            className="min-w-0 flex-1 bg-transparent text-[18.42px] font-medium text-white outline-none placeholder:text-white"
          />
        </form>

        <Link
          href="#login"
          className="action-link inline-flex h-[27px] items-center justify-center rounded-[5px] bg-white px-5 text-[12.03px] font-medium text-(--color-hero-cyan) focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--color-hero-cyan)"
        >
          Login
        </Link>
        <Link
          href="#sign-up"
          className="action-link inline-flex h-[27px] items-center justify-center rounded-[5px] bg-(--color-hero-navy) px-4 text-[12.03px] font-medium text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--color-hero-cyan)"
        >
          Sign Up
        </Link>
      </div>

      <button
        type="button"
        className="menu-toggle inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/70 text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--color-hero-cyan) xl:hidden"
        aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={menuOpen}
        aria-controls="mobile-navigation"
        onClick={() => setMenuOpen((open) => !open)}
      >
        <span className="sr-only">Menu</span>
        <span className="flex w-5 flex-col gap-1.5" aria-hidden="true">
          <span className="h-0.5 w-full bg-current" />
          <span className="h-0.5 w-full bg-current" />
          <span className="h-0.5 w-full bg-current" />
        </span>
      </button>

      {menuOpen ? (
        <div
          id="mobile-navigation"
          className="absolute left-5 right-5 top-full z-20 rounded-2xl border border-white/20 bg-black/95 p-5 shadow-2xl backdrop-blur-md sm:left-10 sm:right-10"
        >
          <nav aria-label="Mobile navigation">
            <ul className="grid gap-4">
              {navigationItems.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="nav-link flex items-center justify-between rounded-sm py-1 text-base text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--color-hero-cyan) hover:text-(--color-hero-cyan)"
                  >
                    {item.label}
                    {item.hasMenu ? <Image src="/assets/nav-chevron.svg" alt="" width={8} height={5} aria-hidden="true" className="h-1.5 w-2.5 invert" /> : null}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <form role="search" onSubmit={handleSearch} className="mt-5 flex h-11 items-center rounded-(--radius-search) border border-white px-3">
            <Image src="/assets/search-icon.svg" alt="" width={15} height={15} aria-hidden="true" className="mr-2 h-4 w-4 invert" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              aria-label="Search courses"
              placeholder="Search"
              className="min-w-0 flex-1 bg-transparent text-sm text-white outline-none placeholder:text-white"
            />
          </form>
          <div className="mt-5 flex gap-3">
            <Link href="#login" onClick={() => setMenuOpen(false)} className="action-link inline-flex h-9 flex-1 items-center justify-center rounded-[5px] bg-white text-xs font-medium text-(--color-hero-cyan)">
              Login
            </Link>
            <Link href="#sign-up" onClick={() => setMenuOpen(false)} className="action-link inline-flex h-9 flex-1 items-center justify-center rounded-[5px] bg-(--color-hero-navy) text-xs font-medium text-white">
              Sign Up
            </Link>
          </div>
        </div>
      ) : null}
    </header>
  );
}
