/* =====================================================
   NEXERA SOLUTIONS – Website Functionality & Configuration
   Edit the configuration objects below to update content.
   ===================================================== */

/* ---------- BRAND CONFIGURATION ---------- */
const brandConfig = {
    companyName: "Nexera Solutions",
    tagline: "Business Consulting Agency",
    logo: "./assets/images/logo.webp",
    whatsappNumber: "94706347515",
    primaryColor: "#003B67",
    secondaryColor: "#FF7015",
    websiteUrl: "https://www.nexerasolutions.lk/", // Update when your real domain is connected
    socialLinks: {
        facebook: "",     // Add your real profile URL to display the icon
        instagram: "",
        linkedin: "",
        tiktok: "",
        youtube: ""
    }
};

/* ---------- VIDEO CONFIGURATION ---------- */
const videoConfig = {
    source: "./assets/videos/nexera-promo.mp4",
    poster: null,        // Optional future poster image path, e.g. "./assets/images/video-poster.webp"
    subtitles: null,     // Optional future subtitle file path, e.g. "./assets/videos/nexera-promo.vtt"
    autoplay: false,
    controls: true,
    preload: "metadata",
    aspectRatio: "auto"  // "auto" | "16:9" | "9:16" – "auto" reads dimensions from the video metadata
};

/* ---------- WHATSAPP HELPERS ---------- */
function waUrl(message) {
    return "https://wa.me/" + brandConfig.whatsappNumber + "?text=" + encodeURIComponent(message);
}
function bindWhatsAppLinks(root) {
    (root || document).querySelectorAll(".wa-link").forEach(function (link) {
        link.setAttribute("href", waUrl(link.dataset.waMessage || ("Hello " + brandConfig.companyName + ", I would like to know more about your business services.")));
        link.setAttribute("target", "_blank");
        link.setAttribute("rel", "noopener");
    });
}

/* ---------- SERVICES DATA ---------- */
const serviceCategories = {
    branding: "Branding & Creative Design",
    digital: "Digital Presence",
    marketing: "Digital Marketing",
    development: "Business Development"
};

const servicesData = [
    // Category A – Branding & Creative Design
    { cat: "branding", icon: "pen-tool", title: "Professional Logo Design", desc: "Create a distinctive and recognizable visual identity that reflects your business." },
    { cat: "branding", icon: "image", title: "Facebook Cover Photo Design", desc: "Create professional cover photos aligned with your brand identity." },
    { cat: "branding", icon: "layout-template", title: "Social Media Post Design", desc: "Design attractive promotional, educational, and business awareness content." },
    { cat: "branding", icon: "credit-card", title: "Professional Business Card Design", desc: "Create premium business cards that communicate professionalism." },
    { cat: "branding", icon: "book-open", title: "Professional Business Profile Design", desc: "Develop professionally designed business profiles that introduce your company, services, and capabilities." },
    // Category B – Digital Presence
    { cat: "digital", icon: "thumbs-up", title: "Facebook Business Page Setup", desc: "Create and configure a professionally branded Facebook Business Page." },
    { cat: "digital", icon: "message-circle", title: "WhatsApp Business Setup", desc: "Establish a professional WhatsApp Business profile for customer communication." },
    { cat: "digital", icon: "list", title: "WhatsApp Business Catalogue Setup", desc: "Organize business products and services into an attractive digital catalogue." },
    { cat: "digital", icon: "map-pin", title: "Google Business Location Setup", desc: "Help eligible businesses establish their presence on Google Search and Google Maps." },
    { cat: "digital", icon: "camera", title: "Instagram Business Account Setup", desc: "Create and optimize a professional Instagram business account." },
    // Category C – Digital Marketing
    { cat: "marketing", icon: "megaphone", title: "Facebook Advertising Setup", desc: "Configure Facebook advertising based on agreed business requirements." },
    { cat: "marketing", icon: "trending-up", title: "Facebook & Instagram Performance Marketing", desc: "Develop and monitor advertising campaigns according to agreed objectives and budgets." },
    { cat: "marketing", icon: "messages-square", title: "Facebook Post Engagement Support", desc: "Support authentic customer interactions and meaningful engagement." },
    { cat: "marketing", icon: "star", title: "Facebook Page Review Support", desc: "Help businesses request and manage genuine customer feedback." },
    { cat: "marketing", icon: "badge-check", title: "Google Review Support", desc: "Help businesses encourage and manage authentic Google customer reviews." },
    // Category D – Business Development
    { cat: "development", icon: "search-check", title: "Competitor Analysis", desc: "Analyze relevant competitors, market positioning, business strengths, weaknesses, and potential opportunities." },
    { cat: "development", icon: "globe", title: "Premium Website Design & Development", desc: "Create professional, responsive, modern websites tailored to business requirements." },
    { cat: "development", icon: "video", title: "Promotional Video Production", desc: "Create professional promotional videos, presenter-led advertisements, and social media video content." },
    { cat: "development", icon: "briefcase", title: "Business Consulting", desc: "Provide practical guidance based on individual business requirements." },
    { cat: "development", icon: "map-pin-check", title: "On-site Business Consultation", desc: "Visit business locations as part of the Standard and Premium packages, subject to agreed arrangements." }
];

function serviceEnquiryMessage(title) {
    return "Hello " + brandConfig.companyName + ", I would like to know more about your " + title + " service.";
}

/* ---------- PACKAGES DATA ---------- */
const packagesData = [
    {
        key: "basic", name: "Basic Package", cls: "pricing-card--basic", price: "LKR 10,000/=",
        priceShort: "Rs. 10,000", tagline: "Build Your Digital Foundation.",
        suitable: "Suitable for startups and small businesses looking to establish a professional online presence.",
        badge: null, onsite: false,
        services: [
            "Professional Logo Design", "Facebook Cover Photo Design", "Facebook Business Page Setup",
            "Facebook Post Designs – 5", "Facebook Post Comments Support – 20", "Facebook Page Review Support – 10",
            "Facebook Advertising Setup", "WhatsApp Business Setup", "Google Business Location Setup"
        ],
        waMessage: "Hello Nexera Solutions, I am interested in your Basic Package priced at Rs. 10,000. Could you please provide more details?",
        cta: "Enquire About Basic Package"
    },
    {
        key: "standard", name: "Standard Package", cls: "pricing-card--standard", price: "LKR 50,000/=",
        priceShort: "Rs. 50,000", tagline: "Strengthen Your Brand & Expand Your Reach.",
        suitable: "Suitable for growing businesses looking to strengthen their brand identity and expand their digital presence.",
        badge: "Growth Package", onsite: true,
        services: [
            "Professional Logo Design", "Facebook Cover Photo Design", "Facebook Business Page Setup",
            "Facebook Post Designs – 10", "Facebook Post Comments Support – 40", "Facebook Page Review Support – 20",
            "Facebook Advertising Setup", "WhatsApp Business Setup", "Google Business Location Setup",
            "Professional Business Profile", "Google Review Support – 30", "WhatsApp Business Catalogue Setup",
            "Professional Business Card Design", "Instagram Business Account Setup", "Competitor Analysis",
            "On-site Business Consultation"
        ],
        waMessage: "Hello Nexera Solutions, I am interested in your Standard Package priced at Rs. 50,000. I would like to discuss the included services and on-site business consultation.",
        cta: "Enquire About Standard Package"
    },
    {
        key: "premium", name: "Premium Package", cls: "pricing-card--premium", price: "LKR 100,000/=",
        priceShort: "Rs. 100,000", tagline: "Transform Your Business & Accelerate Growth.",
        suitable: "Suitable for businesses requiring comprehensive branding, website development, digital marketing, and strategic business development solutions.",
        badge: "Complete Business Solution", onsite: true,
        services: [
            "Premium Professional Website Design & Development", "Competitor Analysis", "Professional Logo Design",
            "Facebook Cover Photo Design", "Facebook Business Page Setup",
            "Facebook Post Designs – 20", "Facebook Post Comments Support – 60", "Facebook Page Review Support – 40",
            "Facebook Advertising Setup", "WhatsApp Business Setup", "Google Business Location Setup",
            "Professional Business Profile", "Google Review Support – 60", "WhatsApp Business Catalogue Setup",
            "Professional Business Card Design", "Instagram Business Account Setup",
            "Facebook & Instagram Performance Marketing", "On-site Business Consultation"
        ],
        waMessage: "Hello Nexera Solutions, I am interested in your Premium Package priced at Rs. 100,000. I would like to discuss my business requirements, website development, and digital marketing services.",
        cta: "Enquire About Premium Package"
    }
];

/* ---------- COMPARISON TABLE DATA ---------- */
const comparisonData = {
    rows: [
        ["Price", "Rs. 10,000", "Rs. 50,000", "Rs. 100,000"],
        ["Logo Design", true, true, true],
        ["Cover Photo Design", true, true, true],
        ["Facebook Page Setup", true, true, true],
        ["Facebook Posts", "5", "10", "20"],
        ["FB Comments Support", "20", "40", "60"],
        ["FB Reviews Support", "10", "20", "40"],
        ["Facebook Advertising Setup", true, true, true],
        ["WhatsApp Business Setup", true, true, true],
        ["Google Location", true, true, true],
        ["Business Profile", false, true, true],
        ["Google Review Support", false, "30", "60"],
        ["WhatsApp Catalogue", false, true, true],
        ["Business Card Design", false, true, true],
        ["Instagram Setup", false, true, true],
        ["Competitor Analysis", false, true, true],
        ["On-site Business Visit", false, true, true],
        ["Premium Website", false, false, true],
        ["Performance Marketing", false, false, true]
    ]
};

/* ---------- PORTFOLIO DATA ---------- */
/* To add real images later: set "image" to a relative path such as
   "./assets/images/portfolio/logos/logo-design-01.webp" and the tile
   will render an <img> with lazy loading instead of the concept tile. */
const portfolioData = [{"cat": "logos", "title": "Richeva Collection", "industry": "Illustrative concept", "desc": "Sample design for inspiration, not a claim of commissioned client work.", "g": ["#003B67", "#155A83"], "image": "./assets/images/samples/logos-1.webp"}, {"cat": "logos", "title": "HappyMart", "industry": "Illustrative concept", "desc": "Sample design for inspiration, not a claim of commissioned client work.", "g": ["#003B67", "#155A83"], "image": "./assets/images/samples/logos-2.webp"}, {"cat": "logos", "title": "EcoVera", "industry": "Illustrative concept", "desc": "Sample design for inspiration, not a claim of commissioned client work.", "g": ["#003B67", "#155A83"], "image": "./assets/images/samples/logos-3.webp"}, {"cat": "logos", "title": "Digitrix Solutions", "industry": "Illustrative concept", "desc": "Sample design for inspiration, not a claim of commissioned client work.", "g": ["#003B67", "#155A83"], "image": "./assets/images/samples/logos-4.webp"}, {"cat": "covers", "title": "Brew & Bean", "industry": "Illustrative concept", "desc": "Sample design for inspiration, not a claim of commissioned client work.", "g": ["#003B67", "#155A83"], "image": "./assets/images/samples/covers-1.webp"}, {"cat": "covers", "title": "Ceylon Escape Tours", "industry": "Illustrative concept", "desc": "Sample design for inspiration, not a claim of commissioned client work.", "g": ["#003B67", "#155A83"], "image": "./assets/images/samples/covers-2.webp"}, {"cat": "covers", "title": "Titan Fitness Club", "industry": "Illustrative concept", "desc": "Sample design for inspiration, not a claim of commissioned client work.", "g": ["#003B67", "#155A83"], "image": "./assets/images/samples/covers-3.webp"}, {"cat": "posts", "title": "Ceylon Trails", "industry": "Illustrative concept", "desc": "Sample design for inspiration, not a claim of commissioned client work.", "g": ["#003B67", "#155A83"], "image": "./assets/images/samples/posts-1.webp"}, {"cat": "posts", "title": "Homely Interiors", "industry": "Illustrative concept", "desc": "Sample design for inspiration, not a claim of commissioned client work.", "g": ["#003B67", "#155A83"], "image": "./assets/images/samples/posts-2.webp"}, {"cat": "posts", "title": "SweetCrust Bakery", "industry": "Illustrative concept", "desc": "Sample design for inspiration, not a claim of commissioned client work.", "g": ["#003B67", "#155A83"], "image": "./assets/images/samples/posts-3.webp"}, {"cat": "cards", "title": "Business card concept", "industry": "Illustrative concept", "desc": "Sample design for inspiration, not a claim of commissioned client work.", "g": ["#003B67", "#155A83"], "image": "./assets/images/services/cards.webp"}, {"cat": "websites", "title": "Responsive website concept", "industry": "Illustrative concept", "desc": "Sample design for inspiration, not a claim of commissioned client work.", "g": ["#003B67", "#155A83"], "image": "./assets/images/services/website.webp"}, {"cat": "profiles", "title": "Company profile concept", "industry": "Illustrative concept", "desc": "Sample design for inspiration, not a claim of commissioned client work.", "g": ["#003B67", "#155A83"], "image": "./assets/images/services/profile.webp"}];

const portfolioCategories = {
    all: "All Projects", logos: "Logo Designs", covers: "Cover Photos",
    posts: "Facebook Posts", cards: "Business Cards", websites: "Websites", profiles: "Business Profiles"
};

/* ---------- CATALOGUE DATA ---------- */
const catalogueData = [
    { icon: "pen-tool", title: "Logo Design", desc: "Colourful logo concepts across different industries.", g: ["#003B67", "#FF7015"] },
    { icon: "image", title: "Facebook Cover Photos", desc: "Full-colour cover photo designs aligned with your brand.", g: ["#00695c", "#26a69a"] },
    { icon: "thumbs-up", title: "Facebook Page Setup", desc: "Professionally branded Facebook Business Page examples.", g: ["#0a3d91", "#00c2ff"] },
    { icon: "layout-template", title: "Facebook Post Design", desc: "Promotional posts for different industries and styles.", g: ["#7a2ea0", "#e2548a"] },
    { icon: "messages-square", title: "Post Engagement Support", desc: "Authentic engagement and comment management workflows.", g: ["#8d4e6b", "#e8a0bf"] },
    { icon: "star", title: "Page Review Support", desc: "Genuine customer feedback management examples.", g: ["#b03a5b", "#ffd3e0"] },
    { icon: "megaphone", title: "Facebook Advertising", desc: "Advertising interface and campaign setup illustrations.", g: ["#26323f", "#f7a600"] },
    { icon: "message-circle", title: "WhatsApp Business", desc: "Business profile, messaging and catalogue examples.", g: ["#075e54", "#25d366"] },
    { icon: "map-pin", title: "Google Business Location", desc: "Google Business Profile and Maps listing examples.", g: ["#013a63", "#2ec4b6"] },
    { icon: "star", title: "Google Review Support", desc: "Genuine review request and management processes.", g: ["#3d1d0c", "#e76f51"] },
    { icon: "camera", title: "Instagram Business Setup", desc: "Professional Instagram business profile examples.", g: ["#833ab4", "#fd1d1d"] },
    { icon: "book-open", title: "Business Profile Design", desc: "Premium company profile covers and interior pages.", g: ["#22303c", "#ff9f1c"] },
    { icon: "credit-card", title: "Business Card Design", desc: "Realistic, colourful business card mockups.", g: ["#1c2733", "#00e5ff"] },
    { icon: "globe", title: "Website Development", desc: "Premium desktop and mobile website previews.", g: ["#0a3d91", "#00c2ff"] },
    { icon: "search-check", title: "Competitor Analysis", desc: "Sample competitor analysis report layouts.", g: ["#004d40", "#26a69a"] },
    { icon: "video", title: "Promotional Video Production", desc: "See our original presenter-led promotional video.", g: ["#00233E", "#FF7015"], anchor: "#video-intro" }
];

/* ---------- FAQ DATA ---------- */
const faqData = [
    ["What is Nexera Solutions?", "Nexera Solutions is a business consulting agency providing branding, digital marketing, website development, creative design, promotional video production, and business development solutions."],
    ["How much does a business package cost?", "Our Basic Package is Rs. 10,000, Standard Package is Rs. 50,000, and Premium Package is Rs. 100,000."],
    ["Which package is suitable for a new business?", "Our Basic Package is designed for startups and small businesses looking to establish a professional digital presence."],
    ["Can you improve my existing Facebook Page?", "Yes. We can discuss your existing Facebook Page and recommend suitable branding, content, and marketing improvements."],
    ["Do you visit our business location?", "On-site business visits are included in our Standard and Premium packages. Contact our team through WhatsApp to confirm your location and visit arrangements."],
    ["Do you provide website development?", "Yes. Premium website development is included in our Premium Package. Individual website requirements can also be discussed with our team."],
    ["Do you create promotional videos?", "Yes. Nexera Solutions provides promotional video production services, including business introduction videos and presenter-led promotional content."],
    ["Can I customize my business package?", "Contact our team through WhatsApp to discuss your specific requirements and available customized service options."],
    ["What is competitor analysis?", "Competitor analysis involves reviewing relevant competitors, their market positioning, branding, digital presence, and potential opportunities for your business."],
    ["Are advertising budgets included in the package prices?", "Please contact our team to confirm advertising budgets, campaign requirements, and applicable charges."],
    ["Are website domain and hosting charges included?", "Domain registration, hosting, maintenance, and related website requirements should be confirmed before starting the project."],
    ["How do customer review and comment services work?", "These services support authentic customer engagement and genuine customer feedback. We do not provide fabricated reviews or guarantee specific customer response counts."],
    ["Can I purchase a package directly through the website?", "No. Our website allows you to explore services and compare packages. Contact us through WhatsApp to discuss your requirements and confirm your preferred package."],
    ["How can I get started?", "Contact Nexera Solutions through WhatsApp at 070-634-7515 to discuss your business requirements and select a suitable package."]
];

/* =====================================================
   RENDERING
   ===================================================== */
const servicePreviews = ["logos.webp", "covers.webp", "posts.webp", "cards.webp", "profile.webp", "facebook.svg", "whatsapp.svg", "catalogue.svg", "maps.svg", "instagram.svg", "ads.svg", "performance.webp", "engagement.svg", "reviews.svg", "google-reviews.webp", "analysis.webp", "website.webp", "video.webp", "consulting.webp", "onsite.webp"];
const sampleGroups = {"logos": ["./assets/images/samples/logos-1.webp", "./assets/images/samples/logos-2.webp", "./assets/images/samples/logos-3.webp", "./assets/images/samples/logos-4.webp"], "covers": ["./assets/images/samples/covers-1.webp", "./assets/images/samples/covers-2.webp", "./assets/images/samples/covers-3.webp"], "facebook": ["./assets/images/samples/facebook-1.webp", "./assets/images/samples/facebook-2.webp", "./assets/images/samples/facebook-3.webp"], "posts": ["./assets/images/samples/posts-1.webp", "./assets/images/samples/posts-2.webp", "./assets/images/samples/posts-3.webp"], "engagement": ["./assets/images/samples/engagement-1.webp", "./assets/images/samples/engagement-2.webp"], "reviews": ["./assets/images/samples/reviews-1.webp", "./assets/images/samples/reviews-2.webp", "./assets/images/samples/reviews-3.webp"], "ads": ["./assets/images/samples/ads-1.webp"], "whatsapp": ["./assets/images/samples/whatsapp-1.webp"], "maps": ["./assets/images/samples/maps-1.webp"]};
catalogueData.push({title:"WhatsApp Business Catalogue",desc:"Illustrative product catalogue layout."});
catalogueData.push({title:"Facebook & Instagram Performance Marketing",desc:"Illustrative campaign dashboard, not actual results."},{title:"Business Consulting",desc:"Illustrative strategy consultation."},{title:"On-site Business Consultation",desc:"Illustrative business visit."});
const cataloguePreviews = ["logos.webp", "covers.webp", "facebook.svg", "posts.webp", "engagement.svg", "reviews.svg", "ads.svg", "whatsapp.svg", "maps.svg", "google-reviews.webp", "instagram.svg", "profile.webp", "cards.webp", "website.webp", "analysis.webp", "video.webp", "catalogue.svg", "performance.webp", "consulting.webp", "onsite.webp"];
const serviceKeys = ['logos','covers','posts','cards','profile','facebook','whatsapp','catalogue','maps','instagram','ads','performance','engagement','reviews','google-reviews','analysis','website','video','consulting','onsite'];
const catalogueKeys = ['logos','covers','facebook','posts','engagement','reviews','ads','whatsapp','maps','google-reviews','instagram','profile','cards','website','analysis','video','catalogue','performance','consulting','onsite'];
function sampleImages(key, fallback) {return sampleGroups[key] || ['./assets/images/services/'+fallback];}
function carouselMarkup(key, fallback, title) {
 if(key==='video') return '<div class="video-teaser"><a href="#video-intro" aria-label="Watch full promotional video"><video muted loop playsinline preload="none" poster="./assets/images/services/video-preview.webp" data-src="./assets/videos/promo-preview.mp4" aria-hidden="true"></video><span class="teaser-watch">▶ Watch full video</span></a><button type="button" class="teaser-toggle" aria-label="Pause preview">Pause</button><span class="sample-label">Original Nexera promotional video · silent preview</span></div>';
 const images=sampleImages(key,fallback), multi=images.length>1;
 return '<div class="sample-carousel" data-key="'+key+'" data-title="'+title+'" data-fallback="'+fallback+'"><button type="button" class="sample-open" aria-label="Enlarge '+title+' sample"><img loading="lazy" src="'+images[0]+'" alt="Illustrative '+title+' sample"></button><span class="sample-label">' + (['engagement','reviews','google-reviews','ads','performance'].includes(key) ? 'Service Preview · Demonstration' : 'Service Preview') + '</span>'+(multi?'<div class="sample-controls"><button type="button" data-step="-1" aria-label="Previous image">‹</button><span class="sample-dots">'+images.map((_,i)=>'<button type="button" data-dot="'+i+'" aria-label="Image '+(i+1)+'" '+(i===0?'aria-current="true"':'')+'></button>').join('')+'</span><button type="button" data-step="1" aria-label="Next image">›</button><button type="button" class="sample-pause" aria-label="Pause slideshow">Ⅱ</button></div>':'')+'</div>';
}
function renderServices() {
    const grid = document.getElementById("servicesGrid");
    grid.innerHTML = servicesData.map(function (s, idx) {
        return '<article class="service-card reveal visible" data-cat="' + s.cat + '">' +
            carouselMarkup(serviceKeys[idx],servicePreviews[idx],s.title) +
            '<span class="service-cat">' + serviceCategories[s.cat] + '</span>' +
            '<h3>' + s.title + '</h3>' +
            '<p>' + s.desc + '</p>' +
            '<a href="#" class="btn btn-outline wa-link" data-wa-message="' + serviceEnquiryMessage(s.title) + '"><i data-lucide="message-circle"></i> Enquire Now</a>' +
            '</article>';
    }).join("");
    bindWhatsAppLinks(grid);
}

function renderPricing() {
    const grid = document.getElementById("pricingGrid");
    grid.innerHTML = packagesData.map(function (pkg) {
        const badge = pkg.badge ? '<span class="package-badge">' + pkg.badge + '</span>' : "";
        const onsite = pkg.onsite ? '<span class="onsite-flag"><i data-lucide="map-pin"></i> ON-SITE BUSINESS VISIT INCLUDED</span>' : "";
        const items = pkg.services.map(function (s, i) {
            const extra = (pkg.key !== "basic" && i >= 6) ? ' class="extra-item"' : "";
            return '<li' + extra + '><i data-lucide="check-circle-2"></i>' + s + '</li>';
        }).join("");
        const toggle = pkg.key !== "basic"
            ? '<button class="package-toggle" aria-expanded="false"><span class="toggle-label">View all ' + pkg.services.length + ' services</span><i data-lucide="chevron-down"></i></button>'
            : "";
        const listCls = pkg.key !== "basic" ? "package-services collapsed" : "package-services";
        return '<article class="pricing-card ' + pkg.cls + ' reveal visible">' + badge +
            '<h3>' + pkg.name + '</h3>' +
            '<p class="package-tagline">' + pkg.tagline + '</p>' +
            '<div class="package-price">' + pkg.price + '</div>' +
            '<p class="package-price-note">Informational pricing — all arrangements confirmed via WhatsApp.</p>' +
            '<p style="font-size:0.86rem;opacity:0.8;margin-bottom:1.2rem;">' + pkg.suitable + '</p>' +
            onsite + toggle +
            '<ul class="' + listCls + '">' + items + '</ul>' +
            '<a href="#" class="btn btn-whatsapp wa-link" data-wa-message="' + pkg.waMessage + '"><i data-lucide="message-circle"></i> ' + pkg.cta + '</a>' +
            '</article>';
    }).join("");
    bindWhatsAppLinks(grid);

    grid.querySelectorAll(".package-toggle").forEach(function (btn) {
        btn.addEventListener("click", function () {
            const list = btn.nextElementSibling;
            const expanded = btn.getAttribute("aria-expanded") === "true";
            btn.setAttribute("aria-expanded", String(!expanded));
            list.classList.toggle("collapsed");
            const label = btn.querySelector(".toggle-label");
            const pkg = packagesData.find(function (p) { return p.key !== "basic" && btn.closest(".pricing-card").classList.contains("pricing-card--" + p.key); });
            label.textContent = expanded ? "View all " + pkg.services.length + " services" : "Show fewer services";
        });
    });
}

function renderComparison() {
    const table = document.getElementById("comparisonTable");
    let html = '<thead><tr><th>Service</th><th>Basic</th><th>Standard</th><th>Premium</th></tr></thead><tbody>';
    comparisonData.rows.forEach(function (row) {
        html += "<tr><td>" + row[0] + "</td>";
        for (let i = 1; i <= 3; i++) {
            const cell = row[i];
            if (cell === true) {
                html += '<td><i data-lucide="check" class="icon-yes"></i></td>';
            } else if (cell === false) {
                html += '<td><i data-lucide="minus" class="icon-no"></i></td>';
            } else {
                html += '<td class="comparison-price">' + cell + '</td>';
            }
        }
        html += "</tr>";
    });
    html += '<tr class="col-cta"><td></td>';
    packagesData.forEach(function (pkg) {
        html += '<td><a href="#" class="btn btn-whatsapp wa-link" data-wa-message="' + pkg.waMessage + '" style="font-size:0.76rem;padding:0.5rem 0.9rem;"><i data-lucide="message-circle"></i> Enquire</a></td>';
    });
    html += "</tr></tbody>";
    table.innerHTML = html;
    bindWhatsAppLinks(table);
}

function renderCatalogue() {
 const grid=document.getElementById('catalogueGrid');
 grid.innerHTML=catalogueData.map((c,idx)=>'<article class="catalogue-card reveal visible">'+carouselMarkup(catalogueKeys[idx],cataloguePreviews[idx],c.title)+'<div class="catalogue-body"><h3>'+c.title+'</h3><p>'+c.desc+'</p>'+(c.anchor?'<a href="'+c.anchor+'">Watch our video →</a>':'')+'</div></article>').join('');
}
let currentFilter = "all";
function renderPortfolio() {
    const grid = document.getElementById("portfolioGrid");
    grid.innerHTML = portfolioData.map(function (item, idx) {
        const grad = "linear-gradient(135deg," + item.g[0] + "," + item.g[1] + ")";
        const img = item.image
            ? '<img src="' + item.image + '" alt="' + item.title + ' – ' + item.industry + '" loading="lazy">'
            : '<i data-lucide="' + item.icon + '"></i>';
        return '<article class="portfolio-item reveal visible" data-cat="' + item.cat + '" data-index="' + idx + '" tabindex="0" role="button" aria-label="Preview ' + item.title + '" style="background:' + grad + ';">' +
            '<span class="concept-badge" style="position:absolute;top:10px;right:10px;">Concept Design</span>' +
            img +
            '<h3>' + item.title + '</h3>' +
            '<span class="industry">' + item.industry + '</span><span class="portfolio-view">View design →</span>' +
            '<div class="portfolio-overlay">' +
            '<a href="#" class="btn btn-primary wa-link" data-wa-message="Hello Nexera Solutions, I viewed your portfolio project \'' + item.title + '\' and would like to discuss a similar design for my business."><i data-lucide="message-circle"></i> I Need Something Like This</a>' +
            '</div></article>';
    }).join("");
    bindWhatsAppLinks(grid);

    grid.querySelectorAll(".portfolio-item").forEach(function (item) {
        function open(e) {
            if (e.target.closest(".wa-link")) return;
            openLightbox(parseInt(item.dataset.index, 10));
        }
        item.addEventListener("click", open);
        item.addEventListener("keydown", function (e) {
            if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(e); }
        });
    });
    applyPortfolioFilter(currentFilter);
}

function applyPortfolioFilter(filter) {
    currentFilter = filter;
    document.querySelectorAll("#portfolioGrid .portfolio-item").forEach(function (item) {
        item.classList.toggle("hidden-card", filter !== "all" && item.dataset.cat !== filter);
    });
}

function applyServiceFilter(filter) {
    document.querySelectorAll("#servicesGrid .service-card").forEach(function (card) {
        card.classList.toggle("hidden-card", filter !== "all" && card.dataset.cat !== filter);
    });
}

/* ---------- Lightbox ---------- */
const lightbox = document.getElementById("lightbox");
const lightboxContent = document.getElementById("lightboxContent");
let lightboxIndex = 0;

function visiblePortfolioItems() {
    return portfolioData.filter(function (it) { return currentFilter === "all" || it.cat === currentFilter; });
}

function openLightbox(index) {
    const items = visiblePortfolioItems();
    const idxInFiltered = items.indexOf(portfolioData[index]);
    lightboxIndex = idxInFiltered >= 0 ? idxInFiltered : 0;
    renderLightbox(items);
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    document.getElementById("lightboxClose").focus();
}

function renderLightbox(items) {
    const item = items[lightboxIndex];
    const grad = "linear-gradient(135deg," + item.g[0] + "," + item.g[1] + ")";
    lightboxContent.innerHTML =
        '<div class="lightbox-hero" style="background:' + grad + ';">' +
        '<span class="concept-badge" style="position:static;">Concept Design</span>' +
        (item.image ? '<img src="' + item.image + '" alt="' + item.title + '" style="max-height:65vh;width:100%;object-fit:contain;border-radius:12px;">' : '<i data-lucide="' + item.icon + '"></i>') +
        '<h3>' + item.title + '</h3>' +
        '<p style="color:rgba(255,255,255,0.85);font-size:0.85rem;">' + portfolioCategories[item.cat] + '</p></div>' +
        '<div class="lightbox-body">' +
        '<span class="industry">' + item.industry + '</span>' +
        '<p>' + item.desc + '</p>' +
        '<a href="#" class="btn btn-whatsapp wa-link" data-wa-message="Hello Nexera Solutions, I viewed your portfolio project \'' + item.title + '\' and would like to discuss a similar design for my business."><i data-lucide="message-circle"></i> I Need Something Like This</a>' +
        '</div>';
    bindWhatsAppLinks(lightboxContent);
    refreshIcons();
}

function closeLightbox() {
    lightbox.hidden = true;
    document.body.style.overflow = "";
}
function stepLightbox(dir) {
    const items = visiblePortfolioItems();
    lightboxIndex = (lightboxIndex + dir + items.length) % items.length;
    renderLightbox(items);
}

document.getElementById("lightboxClose").addEventListener("click", closeLightbox);
document.getElementById("lightboxPrev").addEventListener("click", function () { stepLightbox(-1); });
document.getElementById("lightboxNext").addEventListener("click", function () { stepLightbox(1); });
lightbox.addEventListener("click", function (e) { if (e.target === lightbox) closeLightbox(); });
document.addEventListener("keydown", function (e) {
    if (lightbox.hidden) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") stepLightbox(-1);
    if (e.key === "ArrowRight") stepLightbox(1);
});

/* ---------- FAQ ---------- */
function renderFaq() {
    const list = document.getElementById("faqList");
    list.innerHTML = faqData.map(function (item, i) {
        return '<div class="faq-item">' +
            '<button class="faq-q" aria-expanded="false" aria-controls="faq-a-' + i + '">' +
            '<span>' + item[0] + '</span><i data-lucide="chevron-down"></i></button>' +
            '<div class="faq-a" id="faq-a-' + i + '" role="region"><p>' + item[1] + '</p></div></div>';
    }).join("");

    list.querySelectorAll(".faq-q").forEach(function (btn) {
        btn.addEventListener("click", function () {
            const item = btn.parentElement;
            const answer = item.querySelector(".faq-a");
            const isOpen = item.classList.contains("open");
            list.querySelectorAll(".faq-item.open").forEach(function (other) {
                other.classList.remove("open");
                other.querySelector(".faq-a").style.maxHeight = "0";
                other.querySelector(".faq-q").setAttribute("aria-expanded", "false");
            });
            if (!isOpen) {
                item.classList.add("open");
                answer.style.maxHeight = answer.scrollHeight + "px";
                btn.setAttribute("aria-expanded", "true");
            }
        });
    });
}

/* ---------- Contact form ---------- */
function populateFormOptions() {
    const pkgSelect = document.getElementById("fPackage");
    packagesData.forEach(function (pkg) {
        const opt = document.createElement("option");
        opt.value = pkg.name + " – " + pkg.priceShort;
        opt.textContent = pkg.name + " – " + pkg.priceShort;
        pkgSelect.appendChild(opt);
    });
    ["Individual Service", "Customized Business Solution", "Not Sure Yet"].forEach(function (v) {
        const opt = document.createElement("option");
        opt.value = v; opt.textContent = v;
        pkgSelect.appendChild(opt);
    });

    const svcSelect = document.getElementById("fServices");
    servicesData.forEach(function (s) {
        const opt = document.createElement("option");
        opt.value = s.title; opt.textContent = s.title;
        svcSelect.appendChild(opt);
    });
    const other = document.createElement("option");
    other.value = "Other"; other.textContent = "Other";
    svcSelect.appendChild(other);
}

function initEnquiryForm() {
    const form = document.getElementById("enquiryForm");
    const error = document.getElementById("formError");

    form.addEventListener("submit", function (e) {
        e.preventDefault();
        const fields = {
            name: document.getElementById("fName"),
            business: document.getElementById("fBusiness"),
            phone: document.getElementById("fPhone"),
            category: document.getElementById("fCategory"),
            location: document.getElementById("fLocation"),
            package: document.getElementById("fPackage"),
            services: document.getElementById("fServices"),
            message: document.getElementById("fMessage")
        };
        let valid = true;
        ["name", "business", "phone", "category", "package", "services"].forEach(function (key) {
            const f = fields[key];
            const ok = f.value.trim() !== "";
            f.classList.toggle("invalid", !ok);
            if (!ok) valid = false;
        });
        if (!valid) { error.hidden = false; return; }
        error.hidden = true;

        const lines = [
            "Hello Nexera Solutions,",
            "",
            "I would like to enquire about your business services.",
            "",
            "Name: " + fields.name.value.trim(),
            "Business Name: " + fields.business.value.trim(),
            "Contact Number: " + fields.phone.value.trim(),
            "Business Category: " + fields.category.value.trim(),
            "Business Location: " + (fields.location.value.trim() || "Not provided"),
            "Preferred Package: " + fields.package.value,
            "Required Services: " + fields.services.value,
            "Additional Message: " + (fields.message.value.trim() || "None"),
            "",
            "Thank you."
        ];
        window.open(waUrl(lines.join("\n")), "_blank", "noopener");
        form.reset();
    });
}

/* ---------- Video handling ---------- */
function initVideo() {
    const video = document.getElementById("nexeraPromoVideo");
    const fallback = document.getElementById("videoFallback");
    const playOverlay = document.getElementById("videoPlayOverlay");
    const loading = document.getElementById("videoLoading");
    const shell = document.getElementById("videoShell");

    // Apply video configuration
    video.querySelector("source").src = videoConfig.source;
    video.preload = videoConfig.preload;
    video.controls = videoConfig.controls;
    video.autoplay = videoConfig.autoplay;
    if (videoConfig.poster) video.poster = videoConfig.poster;
    if (videoConfig.subtitles) {
        const track = document.createElement("track");
        track.kind = "subtitles"; track.label = "English"; track.srclang = "en";
        track.src = videoConfig.subtitles; track.default = true;
        video.appendChild(track);
    }
    let videoAvailable = false;

    function showFallback() {
        loading.hidden = true;
        fallback.hidden = false;
        playOverlay.hidden = true;
        video.style.display = "none";
    }

    video.addEventListener("loadedmetadata", function () {
        videoAvailable = true;
        fallback.hidden = true;
        video.style.display = "block";
        loading.hidden = true;
        if (videoConfig.aspectRatio === "auto") {
            const w = video.videoWidth, h = video.videoHeight;
            if (w && h) {
                // Portrait videos get an elegant portrait container
                shell.style.aspectRatio = h >= w ? "9 / 16" : "16 / 9";
                shell.style.maxWidth = h >= w ? "380px" : "none";
                shell.style.margin = h >= w ? "0 auto" : "";
            }
        } else if (videoConfig.aspectRatio === "9:16") {
            shell.style.aspectRatio = "9 / 16";
            shell.style.maxWidth = "380px";
            shell.style.margin = "0 auto";
        }
        // Show the play overlay only if the browser did not render a first frame
        if (video.readyState < 2) {
            playOverlay.hidden = false;
        }
    });

    video.addEventListener("error", showFallback);
    video.querySelector("source").addEventListener("error", showFallback);

    video.addEventListener("waiting", function () { if (videoAvailable && !video.paused) loading.hidden = false; });
    video.addEventListener("canplay", function () { loading.hidden = true; });
    video.addEventListener("loadeddata", function () { loading.hidden = true; playOverlay.hidden = true; });
    video.addEventListener("playing", function () {
        loading.hidden = true;
        playOverlay.hidden = true;
    });
    video.addEventListener("pause", function () {
        if (videoAvailable && !video.ended && video.currentTime === 0) playOverlay.hidden = false;
    });

    playOverlay.addEventListener("click", function () {
        video.play().then(function () { playOverlay.hidden = true; }).catch(function () { loading.hidden = true; playOverlay.hidden = true; });
    });

    // Register all media listeners before starting the load.
    video.load();
}

/* ---------- Catalogue PDF check ---------- */
function initPdfButton() {}

/* ---------- Navigation / UI ---------- */
function initHeader() {
    const header = document.getElementById("siteHeader");
    const hamburger = document.getElementById("hamburger");
    const mobileMenu = document.getElementById("mobileMenu");
    const mobileClose = document.getElementById("mobileClose");

    function closeMobileMenu() {
        mobileMenu.classList.remove("open");
        mobileMenu.setAttribute("aria-hidden", "true");
        hamburger.setAttribute("aria-expanded", "false");
        document.body.style.overflow = "";
    }
    hamburger.addEventListener("click", function () {
        mobileMenu.classList.add("open");
        mobileMenu.setAttribute("aria-hidden", "false");
        hamburger.setAttribute("aria-expanded", "true");
        document.body.style.overflow = "hidden";
    });
    mobileClose.addEventListener("click", closeMobileMenu);
    mobileMenu.querySelectorAll(".nav-link, .brand-lockup, .mobile-cta, #mobileMenu a[href^='#']").forEach(function (link) {
        link.addEventListener("click", closeMobileMenu);
    });

    // Active section indicator
    const sections = document.querySelectorAll("main section[id]");
    const navLinks = document.querySelectorAll(".nav-list .nav-link");
    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                navLinks.forEach(function (l) {
                    l.classList.toggle("active", l.getAttribute("href") === "#" + entry.target.id);
                });
            }
        });
    }, { rootMargin: "-45% 0px -50% 0px" });
    sections.forEach(function (s) { observer.observe(s); });

    // Scroll effects
    const progress = document.getElementById("scrollProgress");
    const backToTop = document.getElementById("backToTop");
    window.addEventListener("scroll", function () {
        const y = window.scrollY;
        header.classList.toggle("scrolled", y > 10);
        const max = document.documentElement.scrollHeight - window.innerHeight;
        progress.style.width = (max > 0 ? (y / max) * 100 : 0) + "%";
        backToTop.classList.toggle("show", y > 600);
    }, { passive: true });

    backToTop.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
}

function initFilters() {
    document.querySelectorAll("[data-service-filter]").forEach(function (btn) {
        btn.addEventListener("click", function () {
            document.querySelectorAll("[data-service-filter]").forEach(function (b) { b.classList.remove("active"); });
            btn.classList.add("active");
            applyServiceFilter(btn.dataset.serviceFilter);
        });
    });
    document.querySelectorAll("[data-portfolio-filter]").forEach(function (btn) {
        btn.addEventListener("click", function () {
            document.querySelectorAll("[data-portfolio-filter]").forEach(function (b) { b.classList.remove("active"); });
            btn.classList.add("active");
            applyPortfolioFilter(btn.dataset.portfolioFilter);
        });
    });
}

function initReveal() {
    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });
    document.querySelectorAll(".reveal:not(.visible)").forEach(function (el) { observer.observe(el); });
}

function refreshIcons() {
    if (window.lucide) lucide.createIcons();
}

function initSocialLinks() {
    const map = { facebook: "socialFacebook", instagram: "socialInstagram", linkedin: "socialLinkedIn", tiktok: "socialTikTok", youtube: "socialYouTube" };
    let anyVisible = false;
    Object.keys(map).forEach(function (key) {
        const url = brandConfig.socialLinks[key];
        const el = document.getElementById(map[key]);
        if (url && el) { el.href = url; el.removeAttribute("hidden"); anyVisible = true; }
    });
    if (anyVisible) document.getElementById("socialLinks").hidden = false;
}

/* ---------- Boot ---------- */
document.addEventListener("DOMContentLoaded", function () {
    document.getElementById("copyrightYear").textContent = new Date().getFullYear();
    renderServices();
    renderPricing();
    renderComparison();
    renderCatalogue();
    renderPortfolio();
    initSampleCarousels();
    initVideoTeasers();
    renderFaq();
    populateFormOptions();
    initEnquiryForm();
    initVideo();
    initPdfButton();
    initHeader();
    initFilters();
    initSocialLinks();
    bindWhatsAppLinks(document);
    refreshIcons();
    initReveal();
});
function initSampleCarousels(){
 const dialog=document.createElement('dialog');dialog.className='sample-dialog';dialog.innerHTML='<button class="sample-close" aria-label="Close preview">×</button><h3></h3><p>Illustrative sample — not verified customer feedback or results.</p><img alt="Illustrative sample"><div class="dialog-controls"><button data-dir="-1" aria-label="Previous image">‹</button><span></span><button data-dir="1" aria-label="Next image">›</button></div>';document.body.append(dialog);
 let active=[],at=0,origin=null;const show=()=>{dialog.querySelector('img').src=active[at];dialog.querySelector('.dialog-controls span').textContent=(at+1)+' / '+active.length;dialog.querySelectorAll('[data-dir]').forEach(b=>b.hidden=active.length<2);};const move=d=>{at=(at+d+active.length)%active.length;show();};dialog.querySelector('.sample-close').onclick=()=>dialog.close();dialog.querySelectorAll('[data-dir]').forEach(b=>b.onclick=()=>move(+b.dataset.dir));dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});dialog.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')move(-1);if(e.key==='ArrowRight')move(1);});dialog.addEventListener('close',()=>origin?.focus());let touch=0;dialog.addEventListener('touchstart',e=>touch=e.changedTouches[0].clientX,{passive:true});dialog.addEventListener('touchend',e=>{let d=e.changedTouches[0].clientX-touch;if(Math.abs(d)>45)move(d<0?1:-1);},{passive:true});
 document.querySelectorAll('.sample-carousel').forEach((el,n)=>{const images=sampleImages(el.dataset.key,el.dataset.fallback);let i=0,paused=matchMedia('(prefers-reduced-motion: reduce)').matches,hover=false,visible=false;const img=el.querySelector('img'),open=el.querySelector('.sample-open');const update=k=>{i=(k+images.length)%images.length;img.src=images[i];img.animate([{opacity:.3,transform:'translateX(7px)'},{opacity:1,transform:'translateX(0)'}],{duration:matchMedia('(prefers-reduced-motion: reduce)').matches?0:600});el.querySelectorAll('[data-dot]').forEach((b,j)=>b.setAttribute('aria-current',String(j===i)));};open.onclick=()=>{active=images;at=i;origin=open;dialog.querySelector('h3').textContent=el.dataset.title;show();dialog.showModal();};if(images.length<2)return;const pause=el.querySelector('.sample-pause');const sync=()=>{pause.textContent=paused?'▶':'Ⅱ';pause.setAttribute('aria-label',paused?'Play slideshow':'Pause slideshow');};sync();pause.onclick=()=>{paused=!paused;sync();};el.querySelectorAll('[data-step]').forEach(b=>b.onclick=()=>update(i+ +b.dataset.step));el.querySelectorAll('[data-dot]').forEach(b=>b.onclick=()=>update(+b.dataset.dot));el.addEventListener('mouseenter',()=>hover=true);el.addEventListener('mouseleave',()=>hover=false);let x=0;el.addEventListener('touchstart',e=>x=e.changedTouches[0].clientX,{passive:true});el.addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-x;if(Math.abs(d)>45)update(i+(d<0?1:-1));},{passive:true});new IntersectionObserver(entries=>visible=entries[0].isIntersecting,{threshold:.15}).observe(el);setTimeout(()=>setInterval(()=>{if(visible&&!paused&&!hover&&!el.contains(document.activeElement)&&!dialog.open&&!document.hidden)update(i+1);},3000),n*137%1800);});
}

function initVideoTeasers(){document.querySelectorAll('.video-teaser').forEach(el=>{const v=el.querySelector('video'),b=el.querySelector('button');let paused=matchMedia('(prefers-reduced-motion: reduce)').matches,visible=false;function sync(){b.textContent=paused?'Play':'Pause';b.setAttribute('aria-label',paused?'Play preview':'Pause preview');if(visible&&!paused&&!document.hidden){if(!v.getAttribute('src'))v.src=v.dataset.src;v.muted=true;v.play().catch(()=>{});}else v.pause();}b.onclick=()=>{paused=!paused;sync();};new IntersectionObserver(e=>{visible=e[0].isIntersecting;sync();},{threshold:.2}).observe(el);document.addEventListener('visibilitychange',sync);sync();});}
