window.PORTFOLIO_DATA = {
  projects: {
    "minimart": {
      id: "minimart",
      num: "PROJECT 01",
      type: "Full-Stack & UI/UX",
      title: "MiniMart – Online Shopping Website",
      tagline: "A complete e-commerce web application designed in Figma and engineered with HTML, CSS, Python Flask, and SQLite.",
      overview:
        "MiniMart is an end-to-end online shopping platform built to deliver a clean, intuitive shopping experience from product discovery to cart management. The interface was first wireframed and prototyped in Figma with attention to visual hierarchy, card spacing, and clear call-to-action buttons before being implemented in code.",
      approach: [
        "Designed user-friendly e-commerce screens in Figma covering product listing grids, individual product detail views, and shopping cart flows.",
        "Implemented a responsive frontend using semantic HTML5 and modern CSS3 with clean card layouts and accessible typography.",
        "Built backend routes, product queries, and cart operations using Python Flask connected to a lightweight SQLite database.",
        "Managed source code and version history using VS Code and GitHub."
      ],
      tools: ["Figma", "HTML5", "CSS3", "Python", "Flask", "SQLite", "VS Code", "GitHub"],
      highlights: [
        { label: "UI Design", value: "Figma Wireframes & Prototype" },
        { label: "Frontend", value: "HTML5 & CSS3" },
        { label: "Backend", value: "Python Flask + SQLite" }
      ],
      accent: "#ff4d2e"
    },
    "groundnut-ai": {
      id: "groundnut-ai",
      num: "PROJECT 02",
      type: "Computer Vision & AI",
      title: "AI-Powered Groundnut Leaf Disease Detection System",
      tagline: "Deep learning image classification system using Convolutional Neural Networks (CNN) for early plant disease identification.",
      overview:
        "Agricultural crop diseases can severely impact yield if not detected early. This AI-powered system uses computer vision and a Convolutional Neural Network (CNN) to automatically classify groundnut leaf images and identify disease patterns, supporting faster and more accurate diagnosis.",
      approach: [
        "Prepared and preprocessed groundnut leaf image datasets for training and validation.",
        "Designed, trained, and evaluated a Convolutional Neural Network (CNN) architecture to extract visual leaf features such as spots, discoloration, and texture.",
        "Evaluated model accuracy and classification performance to ensure reliable early identification of plant diseases."
      ],
      tools: ["Python", "Machine Learning", "Deep Learning", "CNN"],
      highlights: [
        { label: "Domain", value: "Computer Vision & Agri-AI" },
        { label: "Model", value: "Convolutional Neural Network (CNN)" },
        { label: "Goal", value: "Early Plant Disease Detection" }
      ],
      accent: "#c8ff2e"
    },
    "techpulse-posters": {
      id: "techpulse-posters",
      num: "PROJECT 03",
      type: "Graphic Design Posters",
      title: "College Event & Tech Fest Poster Series",
      tagline: "High-impact promotional flyers and print/digital posters designed with bold typography, colour contrast, and geometric motion.",
      overview:
        "Created as part of College Creative & Design Work, this promotional poster series was designed to grab student attention across campus noticeboards and social feeds. Each poster balances expressive display typography with clear event metadata (date, venue, highlights) using Adobe Photoshop and Illustrator.",
      approach: [
        "Established strong visual hierarchy so the event title, theme, and key callouts are readable at a glance.",
        "Applied bold complementary colour combinations (vermilion, electric violet, and lime) against dark studio backgrounds for maximum contrast.",
        "Crafted custom geometric vector accents and wave motifs in Adobe Illustrator, then composited lighting and textures in Adobe Photoshop.",
        "Adapted layouts for both print flyers and digital Instagram/WhatsApp announcement formats."
      ],
      tools: ["Adobe Photoshop", "Adobe Illustrator", "Typography", "Colour Theory", "Print & Digital Layout"],
      highlights: [
        { label: "Deliverables", value: "Print Flyers & Digital Posters" },
        { label: "Primary Tools", value: "Photoshop & Illustrator" },
        { label: "Focus", value: "Hierarchy, Contrast & Visual Impact" }
      ],
      accent: "#7c5cff"
    },
    "social-carousel-posters": {
      id: "social-carousel-posters",
      num: "PROJECT 04",
      type: "Graphic Design Posters",
      title: "Social Media Carousel & Brand Poster Pack",
      tagline: "Cohesive multi-slide carousel posters and visual communication templates built for college activities and announcements.",
      overview:
        "Social media carousels require seamless visual continuity from slide to slide while keeping each frame self-contained and engaging. This poster pack combines structured grid systems, curated typography pairings, and consistent colour tokens across multi-slide decks.",
      approach: [
        "Designed a unified 60-30-10 colour system and modular grid in Adobe InDesign and Illustrator for consistent slide-to-slide rhythm.",
        "Created visual storytelling slides covering event highlights, speaker/activity spotlights, and call-to-action end cards.",
        "Refined image placement, margins, and alignment to ensure crisp readability on mobile screens."
      ],
      tools: ["Adobe InDesign", "Adobe Photoshop", "Adobe Illustrator", "Carousel Design", "Alignment & Layout"],
      highlights: [
        { label: "Format", value: "Multi-Slide Carousel Posters" },
        { label: "Primary Tools", value: "InDesign, Photoshop & Illustrator" },
        { label: "Focus", value: "Visual Rhythm & Mobile Readability" }
      ],
      accent: "#00d2ff"
    }
  },

  tools: {
    "photoshop": {
      id: "photoshop",
      badge: "Ps",
      category: "Adobe Creative Suite",
      name: "Adobe Photoshop",
      tagline: "Image editing, photo manipulation, retouching, and high-impact poster compositing.",
      description:
        "Adobe Photoshop is my primary raster graphics tool for transforming raw photographs and textures into polished promotional posters and social media creatives. I use non-destructive workflows so every colour grade, mask, and lighting effect can be iterated cleanly.",
      capabilities: [
        "Photo Manipulation & Compositing: Blending subjects, backgrounds, gradients, and lighting effects for event posters.",
        "Colour Grading & Retouching: Adjusting curves, hue/saturation, contrast, and tonal balance to match campaign moods.",
        "Layer Masks & Selections: Clean subject cutouts and typography-behind-subject depth effects.",
        "Poster & Social Media Export: Preparing crisp RGB assets for Instagram/WhatsApp and high-DPI files for print flyers."
      ],
      usedIn: ["College Event & Tech Fest Poster Series", "Social Media Carousel & Brand Poster Pack"],
      accent: "#31a8ff"
    },
    "illustrator": {
      id: "illustrator",
      badge: "Ai",
      category: "Adobe Creative Suite",
      name: "Adobe Illustrator",
      tagline: "Scalable vector graphics, custom illustrations, geometric shapes, and creative branding elements.",
      description:
        "Adobe Illustrator powers all my resolution-independent vector artwork. From custom geometric icons and abstract poster shapes to crisp typographic lockups, Illustrator ensures every line and curve scales cleanly from a mobile icon to a large campus banner.",
      capabilities: [
        "Vector Pen & Bezier Mastery: Crafting custom shapes, emblems, waves, and clean geometric illustrations.",
        "Typography & Wordmarks: Customizing letterforms, outlines, and badge layouts for event titles.",
        "Colour Swatches & Gradients: Building harmonious colour palettes and vector mesh gradients.",
        "Exporting SVGs & Print Vectors: Delivering crisp SVG assets for the web and scalable vector artwork for print."
      ],
      usedIn: ["College Event & Tech Fest Poster Series", "Social Media Carousel & Brand Poster Pack"],
      accent: "#ff9a00"
    },
    "indesign": {
      id: "indesign",
      badge: "Id",
      category: "Adobe Creative Suite",
      name: "Adobe InDesign",
      tagline: "Multi-page layouts, editorial typography, grid systems, and print-ready publication design.",
      description:
        "Adobe InDesign is my go-to tool for structured layout design where typography, margins, and multi-page consistency matter most. I use it to organize editorial spreads, brochures, and multi-slide carousel templates with precision.",
      capabilities: [
        "Grid & Column Systems: Setting up balanced margins, gutters, and baselines for effortless reading.",
        "Editorial Typography: Controlling kerning, leading, paragraph styles, and typographic hierarchy.",
        "Master Pages & Templates: Maintaining consistent headers, folios, and visual rhythm across multi-page documents.",
        "Print & PDF Packaging: Preparing bleed, crop marks, and CMYK-ready layouts for physical printing."
      ],
      usedIn: ["Social Media Carousel & Brand Poster Pack", "Editorial Layout & Vector Art"],
      accent: "#ff3366"
    },
    "graphic-design": {
      id: "graphic-design",
      badge: "GD",
      category: "Visual Communication",
      name: "Graphic Design & Posters",
      tagline: "Flyer design, social media carousels, promotional creatives, and cohesive visual composition.",
      description:
        "Graphic design is about communicating an idea clearly and memorably within seconds. Through college-based creative work, I have designed promotional flyers, event posters, and social media carousels tailored to specific audiences and event goals.",
      capabilities: [
        "Event Flyers & Posters: Turning event briefs into eye-catching visual compositions with clear call-to-actions.",
        "Social Media Carousels: Designing multi-slide visual stories that encourage swiping and engagement.",
        "Visual Composition: Balancing focal points, negative space, and imagery so designs never feel cluttered.",
        "Campaign Consistency: Keeping fonts, colours, and motifs unified across all promotional materials."
      ],
      usedIn: ["College Event & Tech Fest Poster Series", "Social Media Carousel & Brand Poster Pack"],
      accent: "#ff4d2e"
    },
    "design-fundamentals": {
      id: "design-fundamentals",
      badge: "UI",
      category: "Core Principles",
      name: "Design Fundamentals",
      tagline: "Colour theory, typography, alignment, contrast, and visual hierarchy.",
      description:
        "Strong tools only shine when backed by solid design fundamentals. Every poster, carousel, and web interface I create starts with deliberate choices in colour harmony, type pairing, alignment, and visual hierarchy.",
      capabilities: [
        "Colour Theory: Applying 60-30-10 ratios, complementary contrast, and accessible text legibility.",
        "Typography Pairing: Combining expressive display fonts with clean sans-serif body text.",
        "Alignment & Proximity: Grouping related information cleanly using structured grids.",
        "Visual Hierarchy: Guiding the viewer's eye from headline to supporting details to action."
      ],
      usedIn: ["MiniMart – Online Shopping Website", "College Event & Tech Fest Poster Series"],
      accent: "#c8ff2e"
    },
    "figma": {
      id: "figma",
      badge: "Fg",
      category: "UI/UX & Prototyping",
      name: "Figma",
      tagline: "Interactive UI/UX wireframing, component design, and web interface prototyping.",
      description:
        "Figma bridges my graphic design background with software engineering. I used Figma to design the complete user interface for MiniMart—mapping out product browsing, product details, and shopping cart flows before writing HTML and CSS.",
      capabilities: [
        "UI Wireframing & Layout: Designing clean e-commerce screens with responsive auto-layout grids.",
        "Reusable Components: Creating consistent product cards, buttons, and navigation bars.",
        "Interactive Flows: Mapping user journeys from product discovery to checkout.",
        "Developer Handoff: Translating spacing, typography, and colour tokens directly into CSS."
      ],
      usedIn: ["MiniMart – Online Shopping Website"],
      accent: "#a259ff"
    },
    "motion-graphics": {
      id: "motion-graphics",
      badge: "MG",
      category: "Interactive Motion",
      name: "Motion Graphics & Kinetic SVG",
      tagline: "Bringing static graphic designs to life with SVG animation, kinetic typography, and interactive CSS/JS motion.",
      description:
        "Motion graphics add energy, clarity, and polish to digital visuals. On the web, I combine SVG vector paths with CSS keyframes and HTML5 Canvas to create smooth, 60 FPS kinetic typography, wave animations, and interactive particle fields.",
      capabilities: [
        "Kinetic Typography: Animated role rotators, infinite marquees, and expressive display transitions.",
        "SVG Path & Shape Animation: Rotating badges, drawing wave paths, and rhythmic geometric loops.",
        "Interactive Canvas Motion: Mouse-reactive vector particle networks.",
        "Accessible Motion: Respecting prefers-reduced-motion for comfortable viewing."
      ],
      usedIn: ["Portfolio Motion Showcase", "College Event & Tech Fest Poster Series"],
      accent: "#00d2ff"
    },
    "ai-engineering": {
      id: "ai-engineering",
      badge: "AI",
      category: "Engineering & Data Science",
      name: "Python, Deep Learning (CNN) & Flask",
      tagline: "Building intelligent AI models and full-stack web applications grounded in B.Tech AI & Data Science.",
      description:
        "Alongside graphic design, my B.Tech in Artificial Intelligence & Data Science Engineering equips me to build real-world AI and web systems—from training CNN image classifiers in Python to building Flask + SQLite web backends.",
      capabilities: [
        "Deep Learning & CNNs: Training and evaluating Convolutional Neural Networks for image classification.",
        "Full-Stack Web Apps: Connecting HTML/CSS frontends with Python Flask APIs and SQLite databases.",
        "Cyber Security Foundations: Trained in network security, threat awareness, and digital security practices (ICT Academy).",
        "Workflow Tooling: Version control and development with GitHub and VS Code."
      ],
      usedIn: ["AI-Powered Groundnut Leaf Disease Detection System", "MiniMart – Online Shopping Website"],
      accent: "#7c5cff"
    }
  },

  posters: {
    "poster-4": {
      id: "poster-4",
      title: "Crimson Silhouette Cinematic Poster",
      category: "Cinematic Key Art Poster",
      image: "assets/posters/poster-4-cinematic-red.jpg",
      size: "600 × 750 px (4:5 Portrait)",
      tools: [
        { name: "Adobe Photoshop", role: "Double-exposure silhouette masking, atmospheric fog & crimson colour grading", link: "tool.html?id=photoshop" }
      ],
      fonts: [
        { name: "Playfair Display", style: "Dramatic Serif Title", sample: "THE SILENT HORIZON" },
        { name: "Montserrat", style: "Billing Block & Credits", sample: "Clean minimalist credits" }
      ],
      colours: [
        { hex: "#D62828", name: "Crimson Red" },
        { hex: "#1A1A1A", name: "Deep Shadow" },
        { hex: "#6B6B6B", name: "Mist Grey" },
        { hex: "#F1F1F1", name: "Highlight White" },
        { hex: "#000000", name: "Pure Black" }
      ],
      notes: "A moody double-exposure cinematic composition combining a dramatic crimson sun disc, smoky foreground atmosphere, and a lone walking silhouette."
    },
    "poster-5": {
      id: "poster-5",
      title: "Neon Disco Nightlife Poster",
      category: "Party & Event Poster",
      image: "assets/posters/poster-5-neon-party.jpg",
      size: "600 × 750 px (4:5 Portrait)",
      tools: [
        { name: "Adobe Photoshop", role: "Neon glow lighting, smoke compositing & mirror-ball reflections", link: "tool.html?id=photoshop" },
        { name: "Adobe Illustrator", role: "Diagonal light beams & halftone dot grids", link: "tool.html?id=illustrator" }
      ],
      fonts: [
        { name: "Bebas Neue", style: "Bold Party Headline", sample: "NEON NIGHTS 2026" },
        { name: "Montserrat", style: "Event Time & Pass Info", sample: "Doors Open 8 PM" }
      ],
      colours: [
        { hex: "#FF0066", name: "Neon Magenta" },
        { hex: "#8A2BE2", name: "Ultraviolet" },
        { hex: "#00D4FF", name: "Electric Cyan" },
        { hex: "#0B0B0B", name: "Midnight Black" },
        { hex: "#FFFFFF", name: "Pure White" }
      ],
      notes: "High-saturation nightlife poster using neon magenta, ultraviolet, and electric cyan smoke clouds anchored by a glowing disco ball and crowd silhouettes."
    },
    "poster-6": {
      id: "poster-6",
      title: "College Event Ripped-Paper Poster",
      category: "Campus Event Flyer",
      image: "assets/posters/poster-6-college-event.jpg",
      size: "600 × 750 px (4:5 Portrait)",
      tools: [
        { name: "Adobe Photoshop", role: "Ripped-paper collage masking, campus photo grading & grunge textures", link: "tool.html?id=photoshop" },
        { name: "Adobe InDesign", role: "Structured campus flyer layout & typography hierarchy", link: "tool.html?id=indesign" }
      ],
      fonts: [
        { name: "Bebas Neue", style: "Campus Event Headline", sample: "COLLEGE FEST 2026" },
        { name: "Montserrat", style: "Schedule & Registration Info", sample: "JCT Campus Main Auditorium" }
      ],
      colours: [
        { hex: "#F4B400", name: "Amber Gold" },
        { hex: "#E67E22", name: "Warm Tangerine" },
        { hex: "#1F1F1F", name: "Ink Black" },
        { hex: "#E8E1D4", name: "Ripped Paper" },
        { hex: "#6B7F3E", name: "Olive Accent" }
      ],
      notes: "A tactile mixed-media college event poster combining torn-paper edges, campus architecture, student silhouettes, and warm amber-gold highlights."
    }
  }
};
