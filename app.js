/**
 * Ünal Alüminyum Demir Doğrama - Interactive Application Logic
 * Supports Multi-language Switcher (TR/EN), Mobile Nav, Portfolio Filter, and Form Handling.
 */

document.addEventListener("DOMContentLoaded", () => {
    
    // --- Translation Dictionary ---
    const translations = {
        "tr": {
            "top-address": "Gürsel, Özoğul Cd. No:5B, Kağıthane/İstanbul",
            "nav-home": "Anasayfa",
            "nav-services": "Hizmetlerimiz",
            "nav-portfolio": "Projelerimiz",
            "nav-about": "Hakkımızda",
            "nav-contact": "İletişim",
            "header-call-btn": "Hemen Ara",
            "hero-badge": "İstanbul Kağıthane Ustası",
            "hero-title": "Ünal Güvenilir Alüminyum ve Demir Doğrama Ustası",
            "hero-subtitle": "Alüminyum, demir doğrama, çelik kapı imalatı, modern merdiven, balkon ve pencere korkulukları alanında yılların tecrübesiyle sağlam, kaliteli ve özel tasarımlı metal çözümleri üretiyoruz.",
            "hero-cta": "Bizimle İletişime Geçin",
            "hero-secondary-cta": "Hizmetleri İncele",
            "hl-title-1": "Güvenilir Usta İşçiliği",
            "hl-desc-1": "Dayanıklı metal doğramalar ve titiz montaj ile uzun ömürlü kullanım garantisi.",
            "hl-title-2": "Zamanında Teslimat",
            "hl-desc-2": "İşlerinizi anlaştığımız gün ve saatte, eksiksiz olarak teslim ediyoruz.",
            "hl-title-3": "Yüksek Kaliteli Malzeme",
            "hl-desc-3": "Korozyona ve paslanmaya karşı dayanıklı, birinci sınıf alüminyum ve demir profiller.",
            "services-badge": "Çözümlerimiz",
            "services-title": "Profesyonel Hizmetlerimiz",
            "services-desc": "Metal işleme ve doğrama alanındaki tüm ihtiyaçlarınız için uzman işçiliğimizle Kağıthane ve İstanbul genelinde hizmetinizdeyiz.",
            "srv-title-1": "Alüminyum Doğrama",
            "srv-desc-1": "Isı yalıtımlı ve yalıtımsız alüminyum profil sistemleriyle modern bina, ofis ve dükkan vitrin giriş tasarımları.",
            "srv-title-2": "Demir Doğrama",
            "srv-desc-2": "Sağlam, dayanıklı demir profillerle depo kapıları, metal bölmeler, karkas yapılar ve özel demir konstrüksiyon işleri.",
            "srv-title-3": "Çelik Kapı İmalatı",
            "srv-desc-3": "Güvenliği ön planda tutan, darbelere karşı dayanıklı kilit sistemleriyle donatılmış, şık ve modern çelik kapı üretimi.",
            "srv-title-4": "Demir Merdiven ve Korkuluk",
            "srv-desc-4": "Yangın merdivenleri, asma kat demir merdivenleri ve şık tırabzan tasarımlarıyla güvenli basamak geçişleri.",
            "srv-title-5": "Alüminyum Pencere ve Kapı",
            "srv-desc-5": "Hafif, uzun ömürlü, hava sızdırmaz modern alüminyum pencereler ve her mimariye uygun kapı doğramaları.",
            "srv-title-6": "Demir Balkon Korkulukları",
            "srv-desc-6": "Balkon ve pencereleriniz için güvenlik standartlarına uygun, estetik motifli demir korkuluk imalatı.",
            "srv-title-7": "Özel Tasarım Metal İşleri",
            "srv-desc-7": "Mekanınıza özel ölçülerde tasarlanan metal dekorasyon ürünleri, seperatörler, özel raf sistemleri ve butik işler.",
            "why-badge": "Neden Biz?",
            "why-title": "Metal Doğramada Güven ve Kaliteyi Seçin",
            "why-desc-main": "Ünal Alüminyum Demir Doğrama olarak, müşterilerimize dürüst fiyat politikası ve hatasız işçilikle hizmet vermekteyiz. Kağıthane'deki atölyemizde imal ettiğimiz her üründe yüksek standartları benimsiyoruz.",
            "why-li-title-1": "Usta Düzeyinde Tecrübe:",
            "why-li-desc-1": "Metali milimetrik kesim ve sağlam kaynak işçiliği ile sanata ve güvenliğe dönüştürüyoruz.",
            "why-li-title-2": "Kağıthane Bölgesinde Yerel Hizmet:",
            "why-li-desc-2": "Yakın lokasyonumuz sayesinde keşif, ölçü alma ve hızlı montaj süreçlerini hızla tamamlıyoruz.",
            "why-li-title-3": "Birebir Özel Çözümler:",
            "why-li-desc-3": "Katalog sınırlarına bağlı kalmadan, tam istediğiniz ölçü ve tasarımdaki metal işlerinizi hazırlıyoruz.",
            "seal-title": "GÜVENİLİR ATÖLYE",
            "seal-subtitle": "ÜNAL DOĞRAMA",
            "portfolio-badge": "Çalışmalarımız",
            "portfolio-title": "Uygulama Projelerimiz",
            "portfolio-desc": "Atölyemizde ürettiğimiz ve montajını tamamladığımız demir ile alüminyum işlerinden bazı örnekler.",
            "pf-all": "Tümü",
            "pf-doors": "Kapılar",
            "pf-windows": "Pencereler",
            "pf-stairs": "Merdiven & Korkuluk",
            "pf-custom": "Özel Tasarımlar",
            "cat-doors": "Kapı İmalatı",
            "p-title-1": "Modern Metal Kapı",
            "cat-windows": "Pencere Sistemleri",
            "p-title-2": "Isı Yalıtımlı Alüminyum Pencere",
            "cat-stairs": "Merdiven & Korkuluk",
            "p-title-3": "Modern İç Mekan Merdiveni",
            "cat-railings": "Balkon Korkulukları",
            "p-title-4": "Ferforje Balkon Korkuluğu",
            "about-badge": "Hakkımızda",
            "about-title": "Ünal Alüminyum Demir Doğrama Atölyesi",
            "about-lead": "İstanbul Kağıthane'de yer alan yerel bir metal doğrama atölyesi olarak, metal işleme, alüminyum profil ve demir konstrüksiyon alanlarında profesyonel ustalık hizmetleri sunmaktayız.",
            "about-para-1": "Atölyemiz, kurulduğu günden bu yana müşteri memnuniyetini ve dayanıklılığı ön planda tutmaktadır. Gürsel Mahallesi Özoğul Caddesi'ndeki tesisimizde, her türlü alüminyum pencere-kapı sistemleri, yangın ve çelik kapı imalatı, demir balkon/bahçe korkulukları, demir merdiven işleri ile projelerinize özel butik metal tasarımlar yapmaktayız.",
            "about-para-2": "Doğru malzeme seçimi, özenli kesim, pürüzsüz kaynak işçiliği ve zamanında montaj prensiplerimizle Kağıthane ve çevre ilçelerde güvenilir çözüm ortağınız olmaya devam ediyoruz. İhtiyaçlarınızı yerinde analiz ediyor, en pratik ve sağlam çözümleri bütçenizi yormadan üretiyoruz.",
            "about-feat-1": "Dürüst ve Şeffaf Fiyatlandırma",
            "about-feat-2": "Yüksek Standartlarda El İşçiliği",
            "about-feat-3": "Zamanında Teslim ve Hızlı Kurulum",
            "contact-badge": "İletişim",
            "contact-title": "Bizimle İletişime Geçin",
            "contact-desc": "Sorularınız, fiyat teklifleri ve keşif talepleriniz için bizi arayabilir, WhatsApp'tan yazabilir veya atölyemizi ziyaret edebilirsiniz.",
            "contact-info-heading": "İletişim Bilgileri",
            "c-address-lbl": "Adresimiz",
            "c-phone-lbl": "Telefon Numaramız",
            "c-wa-lbl": "WhatsApp Hattı",
            "contact-form-heading": "Teklif veya Bilgi Alın",
            "f-name-lbl": "Adınız Soyadınız *",
            "f-phone-lbl": "Telefon Numaranız *",
            "f-service-lbl": "İlgilendiğiniz Hizmet",
            "f-msg-lbl": "Mesajınız / Talebiniz",
            "f-submit-btn": "Gönder",
            "form-success-msg": "Mesajınız başarıyla gönderildi! Sizinle en kısa sürede iletişime geçeceğiz.",
            "map-heading": "Haritada Yerimiz",
            "footer-desc": "Kağıthane Gürsel Mahallesi'nde alüminyum ve demir doğrama işlerinde güvenilir işçiliğin adresi. Dayanıklı malzeme, zamanında montaj.",
            "footer-col-links": "Hızlı Linkler",
            "footer-col-contact": "İletişim",
            "footer-credit": "Tasarımlarımız sağlam ve uzun ömürlüdür.",
            "opt-1": "Alüminyum Doğrama",
            "opt-2": "Demir Doğrama",
            "opt-3": "Çelik Kapı İmalatı",
            "opt-4": "Demir Merdiven ve Korkuluk",
            "opt-5": "Alüminyum Pencere / Kapı",
            "opt-6": "Demir Balkon Korkulukları",
            "opt-7": "Özel Tasarım Metal İşleri",
            // Placeholders
            "ph-name": "Örn: Ahmet Yılmaz",
            "ph-phone": "Örn: 0555 123 4567",
            "ph-message": "Ölçülerinizi yazabilir veya yaptırmak istediğiniz işi detaylandırabilirsiniz..."
        },
        "en": {
            "top-address": "Gursel, Ozogul St. No:5B, Kagithane/Istanbul",
            "nav-home": "Home",
            "nav-services": "Services",
            "nav-portfolio": "Portfolio",
            "nav-about": "About Us",
            "nav-contact": "Contact",
            "header-call-btn": "Call Now",
            "hero-badge": "Istanbul Kagithane Workshop",
            "hero-title": "Unal Trusted Aluminum and Iron Joinery Master",
            "hero-subtitle": "With years of experience, we manufacture durable, high-quality, and custom-designed metal solutions in aluminum, iron joinery, steel door manufacturing, modern stairs, balcony, and window railings.",
            "hero-cta": "Contact Us Today",
            "hero-secondary-cta": "Explore Services",
            "hl-title-1": "Reliable Craftsmanship",
            "hl-desc-1": "Guaranteed long-lasting use with durable metal structures and precise installation.",
            "hl-title-2": "On-Time Delivery",
            "hl-desc-2": "We deliver your projects on the exact day and time agreed, complete and robust.",
            "hl-title-3": "Premium Quality Materials",
            "hl-desc-3": "First-class aluminum and iron profiles resistant to harsh weather and corrosion.",
            "services-badge": "Our Solutions",
            "services-title": "Our Professional Services",
            "services-desc": "We are at your service for all your aluminum and iron fabrication needs with expert craftsmanship across Kagithane and Istanbul.",
            "srv-title-1": "Aluminum Joinery",
            "srv-desc-1": "Modern building, office, and storefront designs using thermally insulated and uninsulated profile systems.",
            "srv-title-2": "Iron Joinery",
            "srv-desc-2": "Durable iron profiles for warehouse doors, security partitions, structural frames, and custom work.",
            "srv-title-3": "Steel Door Production",
            "srv-desc-3": "Security-focused, impact-resistant premium steel entrance doors styled for modern residences.",
            "srv-title-4": "Iron Stairs & Railings",
            "srv-desc-4": "Robust fire escapes, mezzanine iron stairs, and elegant banisters for safe transitions.",
            "srv-title-5": "Aluminum Windows & Doors",
            "srv-desc-5": "Lightweight, airtight, and weather-sealed modern windows and door joinery for any facade.",
            "srv-title-6": "Iron Balcony Railings",
            "srv-desc-6": "Aesthetic, secure iron railings fabricated to high safety standards for balconies and windows.",
            "srv-title-7": "Custom Metal Works",
            "srv-desc-7": "Tailored metal furniture, decorative steel partition screens, shelving, and boutique design projects.",
            "why-badge": "Why Us?",
            "why-title": "Choose Quality and Reliability in Metal Fabrication",
            "why-desc-main": "As Unal Aluminum Iron Joinery, we offer our customers fair pricing and precise craftsmanship. We commit to the highest quality for all products built in our local workshop.",
            "why-li-title-1": "Master-Level Craftsmanship:",
            "why-li-desc-1": "We transform raw metal into secure structures using precise cuts and solid welds.",
            "why-li-title-2": "Local Kağıthane Workshop:",
            "why-li-desc-2": "Our close location allows us to handle measurement, site analysis, and installation rapidly.",
            "why-li-title-3": "Fully Tailored Solutions:",
            "why-li-desc-3": "We build custom metal works based on your precise measurements and ideas, not limited by catalogs.",
            "seal-title": "RELIABLE SHOP",
            "seal-subtitle": "UNAL METAL WORK",
            "portfolio-badge": "Our Work",
            "portfolio-title": "Our Executed Projects",
            "portfolio-desc": "Selected examples of aluminum frames, iron railings, and steel doors fabricated in our shop.",
            "pf-all": "All",
            "pf-doors": "Doors",
            "pf-windows": "Windows",
            "pf-stairs": "Stairs & Railings",
            "pf-custom": "Custom Designs",
            "cat-doors": "Door Production",
            "p-title-1": "Modern Metal Entrance Door",
            "cat-windows": "Window Systems",
            "p-title-2": "Insulated Aluminum Window Frame",
            "cat-stairs": "Stairs & Railings",
            "p-title-3": "Modern Indoor Steel Staircase",
            "cat-railings": "Balcony Railings",
            "p-title-4": "Wrought Iron Balcony Railing",
            "about-badge": "About Us",
            "about-title": "Unal Aluminum Iron Joinery Workshop",
            "about-lead": "Located in Kagithane, Istanbul, we are a local metal workshop providing professional services in custom metalworking, aluminum profiles, and steel structures.",
            "about-para-1": "Since our founding, customer satisfaction and durability have been our core priorities. In our facility on Gursel Neighborhood Ozogul Street, we fabricate all kinds of aluminum window-door profiles, custom steel gates, security balcony railings, and iron staircase designs.",
            "about-para-2": "With careful material choice, precise cuts, smooth welding, and on-time installation, we serve as a trusted local contractor. We analyze your requirements on site, proposing the most practical and solid engineering design for your budget.",
            "about-feat-1": "Honest and Transparent Pricing",
            "about-feat-2": "High-Quality Handcrafted Welds",
            "about-feat-3": "Prompt Delivery and Meticulous Fit",
            "contact-badge": "Contact Us",
            "contact-title": "Get in Touch",
            "contact-desc": "For your questions, free price quotes, and site assessment requests, give us a call, write on WhatsApp, or visit our local workshop.",
            "contact-info-heading": "Contact Details",
            "c-address-lbl": "Address",
            "c-phone-lbl": "Phone Number",
            "c-wa-lbl": "WhatsApp Support",
            "contact-form-heading": "Get a Free Estimate",
            "f-name-lbl": "Full Name *",
            "f-phone-lbl": "Phone Number *",
            "f-service-lbl": "Service of Interest",
            "f-msg-lbl": "Your Message / Details",
            "f-submit-btn": "Send Message",
            "form-success-msg": "Your message has been sent successfully! We will get back to you shortly.",
            "map-heading": "Our Location on Google Maps",
            "footer-desc": "The local standard of durable aluminum profiles and heavy iron joinery in Kagithane, Gursel Neighborhood. Solid materials, punctual build.",
            "footer-col-links": "Quick Links",
            "footer-col-contact": "Contact Info",
            "footer-credit": "Engineered for security and lifetime longevity.",
            "opt-1": "Aluminum Joinery",
            "opt-2": "Iron Joinery",
            "opt-3": "Steel Door Manufacturing",
            "opt-4": "Iron Stairs & Railings",
            "opt-5": "Aluminum Window / Door",
            "opt-6": "Iron Balcony Railings",
            "opt-7": "Custom Metal Works",
            // Placeholders
            "ph-name": "e.g., John Doe",
            "ph-phone": "e.g., +90 555 123 4567",
            "ph-message": "Please include dimensions or specific design details..."
        }
    };

    let currentLanguage = "tr";

    const updateLanguageDOM = (lang) => {
        currentLanguage = lang;
        document.documentElement.setAttribute("lang", lang);

        // Update standard texts
        const translateElements = document.querySelectorAll("[data-translate]");
        translateElements.forEach((el) => {
            const key = el.getAttribute("data-translate");
            if (translations[lang][key]) {
                el.textContent = translations[lang][key];
            }
        });

        // Update form input placeholders
        const nameInput = document.getElementById("form-name");
        const phoneInput = document.getElementById("form-phone");
        const messageInput = document.getElementById("form-message");

        if (nameInput) nameInput.placeholder = translations[lang]["ph-name"];
        if (phoneInput) phoneInput.placeholder = translations[lang]["ph-phone"];
        if (messageInput) messageInput.placeholder = translations[lang]["ph-message"];
    };

    // Language Toggle Listeners
    const btnTr = document.getElementById("lang-tr");
    const btnEn = document.getElementById("lang-en");

    if (btnTr && btnEn) {
        btnTr.addEventListener("click", () => {
            if (currentLanguage !== "tr") {
                btnTr.classList.add("active");
                btnEn.classList.remove("active");
                updateLanguageDOM("tr");
            }
        });

        btnEn.addEventListener("click", () => {
            if (currentLanguage !== "en") {
                btnEn.classList.add("active");
                btnTr.classList.remove("active");
                updateLanguageDOM("en");
            }
        });
    }


    // --- Mobile Navigation Menu Drawer ---
    const mobileToggle = document.getElementById("mobile-toggle");
    const navMenu = document.getElementById("nav-menu");
    const navLinks = document.querySelectorAll(".nav-link");

    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener("click", () => {
            mobileToggle.classList.toggle("active");
            navMenu.classList.toggle("active");
        });

        // Close drawer when clicking a link
        navLinks.forEach((link) => {
            link.addEventListener("click", () => {
                mobileToggle.classList.remove("active");
                navMenu.classList.remove("active");
                
                // Update active link styling
                navLinks.forEach((l) => l.classList.remove("active"));
                link.classList.add("active");
            });
        });
    }

    // Dynamic Navigation Scroll Spy
    window.addEventListener("scroll", () => {
        let currentSectionId = "";
        const sections = document.querySelectorAll("section[id]");
        const scrollPosition = window.scrollY + 100;

        sections.forEach((section) => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute("id");
            }
        });

        if (currentSectionId) {
            navLinks.forEach((link) => {
                link.classList.remove("active");
                if (link.getAttribute("href") === `#${currentSectionId}`) {
                    link.classList.add("active");
                }
            });
        }
    });


    // --- Portfolio Category Filtering ---
    const filterButtons = document.querySelectorAll(".filter-btn");
    const portfolioItems = document.querySelectorAll(".portfolio-item");

    filterButtons.forEach((button) => {
        button.addEventListener("click", () => {
            // Remove active classes
            filterButtons.forEach((btn) => btn.classList.remove("active"));
            // Add active class to clicked button
            button.classList.add("active");

            const filterValue = button.getAttribute("data-filter");

            portfolioItems.forEach((item) => {
                const category = item.getAttribute("data-category");
                
                // Reset item state for animations
                item.style.opacity = "0";
                item.style.transform = "scale(0.8)";
                
                setTimeout(() => {
                    if (filterValue === "all" || category === filterValue) {
                        item.style.display = "block";
                        setTimeout(() => {
                            item.style.opacity = "1";
                            item.style.transform = "scale(1)";
                        }, 50);
                    } else {
                        item.style.display = "none";
                    }
                }, 200);
            });
        });
    });

    // Add inline transition styles dynamically to portfolio items to enable clean filter transitions
    portfolioItems.forEach((item) => {
        item.style.transition = "opacity 0.3s ease, transform 0.3s ease";
    });


    // --- Contact Form Submission Handling ---
    const contactForm = document.getElementById("contact-form");
    const successAlert = document.getElementById("form-success-alert");

    if (contactForm && successAlert) {
        contactForm.addEventListener("submit", (e) => {
            e.preventDefault();
            
            // Simulating API submit call with 1s delay
            const submitBtn = contactForm.querySelector("button[type='submit']");
            const originalBtnText = submitBtn.innerHTML;
            
            submitBtn.disabled = true;
            submitBtn.textContent = currentLanguage === "tr" ? "Gönderiliyor..." : "Sending...";
            
            setTimeout(() => {
                // Show success message
                successAlert.style.display = "flex";
                contactForm.reset();
                
                // Restore button
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalBtnText;

                // Hide success message after 5 seconds
                setTimeout(() => {
                    successAlert.style.opacity = "0";
                    setTimeout(() => {
                        successAlert.style.display = "none";
                        successAlert.style.opacity = "1";
                    }, 500);
                }, 5000);
            }, 1000);
        });
    }

});
