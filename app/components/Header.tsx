"use client";
import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
// import "../styles/header.scss";

const Header = () => {
	const pathname = usePathname();
	const isHomePage = pathname === "/";
	const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
	const menuToggleRef = useRef<HTMLButtonElement>(null);

	const getSectionHref = (hash: string) => {
		if (hash.startsWith("/")) return hash;
		return isHomePage ? hash : `/${hash}`;
	};

	useEffect(() => {
		if (!isMobileMenuOpen) return;

		const previousOverflow = document.body.style.overflow;
		document.body.style.overflow = "hidden";

		const handleKeyDown = (event: KeyboardEvent) => {
			if (event.key === "Escape") {
				setIsMobileMenuOpen(false);
				menuToggleRef.current?.focus();
			}
		};

		window.addEventListener("keydown", handleKeyDown);

		return () => {
			document.body.style.overflow = previousOverflow;
			window.removeEventListener("keydown", handleKeyDown);
		};
	}, [isMobileMenuOpen]);

	const handleNewsletterClick = (
		event: React.MouseEvent<HTMLAnchorElement>
	) => {
		const section = document.getElementById("newsletter");
		if (section) {
			event.preventDefault();
			const prefersReducedMotion = window.matchMedia(
				"(prefers-reduced-motion: reduce)"
			).matches;
			section.scrollIntoView({
				behavior: prefersReducedMotion ? "auto" : "smooth",
				block: "center",
			});
		}
	};

	const closeMobileMenu = () => {
		setIsMobileMenuOpen(false);
		menuToggleRef.current?.focus();
	};

	return (
		<header>
			<div className='py-1 py-lg-2 navigationbar'>
				<Link
					href='/'
					className='mobile-brand'
					onClick={closeMobileMenu}
					aria-label='Kolberta Tattoo – startsida'
				>
					K
				</Link>
				<nav
					id='nav-menu'
					className={`nav-links container mx-auto ${isMobileMenuOpen ? "show" : ""}`}
					aria-label='Huvudmeny'
				>
					<div className='mobile-menu-heading' aria-hidden='true'>
						<h2>Meny</h2>
					</div>
					<Link
						href={getSectionHref("/")}
						className='text-decoration-none m-2 nav-link'
						onClick={closeMobileMenu}
					>
						Start
					</Link>
					<Link
						href={getSectionHref("/about")}
						className='text-decoration-none m-2 nav-link'
						onClick={closeMobileMenu}
					>
						Om mig
					</Link>
					<Link
						href={getSectionHref("#gallery")}
						className='text-decoration-none m-2 nav-link'
						onClick={closeMobileMenu}
					>
						Galleri
					</Link>
					<Link
						href={getSectionHref("#reviews")}
						className='text-decoration-none m-2 nav-link'
						onClick={closeMobileMenu}
					>
						Recensioner
					</Link>
					<Link
						href='/blog'
						className='text-decoration-none m-2 nav-link'
						onClick={closeMobileMenu}
					>
						Blogg
					</Link>
					<Link
						href={getSectionHref("#care")}
						className='text-decoration-none m-2 nav-link'
						onClick={closeMobileMenu}
					>
						Skötselråd
					</Link>
					<Link
						href={getSectionHref("#contact")}
						className='text-decoration-none m-2 nav-link'
						onClick={closeMobileMenu}
					>
						Kontakt
					</Link>
					<Link
						href={getSectionHref("#newsletter")}
						className='text-decoration-none m-2 nav-link'
						onClick={(e) => {
							handleNewsletterClick(e);
							closeMobileMenu();
						}}
					>
						Nyhetsbrev
					</Link>
				</nav>
				<button
					id='menu-toggle'
					className='menu-toggle d-md-none mr-4'
					ref={menuToggleRef}
					aria-label={isMobileMenuOpen ? "Stäng meny" : "Öppna meny"}
					aria-controls='nav-menu'
					aria-expanded={isMobileMenuOpen}
					onClick={() => setIsMobileMenuOpen((v) => !v)}
				>
					<span className='menu-toggle__icon' aria-hidden='true'>
						<span />
						<span />
						<span />
					</span>
				</button>
			</div>
		</header>
	);
};

export default Header;
