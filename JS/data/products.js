
/* ========================================
   TECHORA - PRODUCT CATALOGUE
======================================== */


/*
    This is the central product catalogue.

    The Shop page, Product Details page and
    Shopping Cart will use this same data.

    Prices and product information are demo
    content for this portfolio project.

    Product images are illustrative placeholders.
*/


/* ========================================
   1. PRODUCT DATA
======================================== */

const techoraProducts = [

    /* ========================================
       SMARTPHONES
    ======================================== */

    {
        id: "iphone-15",
        name: "iPhone 15",
        category: "smartphones",
        categoryLabel: "Smartphones",
        price: 1250000,
        badge: "Popular",
        image: "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?auto=format&fit=crop&w=700&q=85",
        imageAlt: "iPhone 15 smartphone",
        description:
            "A sleek smartphone designed for everyday communication, photography, entertainment and productivity.",
        options: [
            {
                name: "Storage",
                type: "storage",
                choices: [
                    { label: "128GB", value: "128GB", price: 1250000 },
                    { label: "256GB", value: "256GB", price: 1350000 },
                    { label: "512GB", value: "512GB", price: 1500000 }
                ]
            },
            {
                name: "Colour",
                type: "colour",
                choices: [
                    { label: "Black", value: "Black" },
                    { label: "Blue", value: "Blue" },
                    { label: "Green", value: "Green" },
                    { label: "Pink", value: "Pink" },
                    { label: "Yellow", value: "Yellow" }
                ]
            }
        ],
        specifications: [
            { label: "Product category", value: "Smartphone" },
            { label: "Storage options", value: "128GB, 256GB, 512GB" },
            { label: "Connectivity", value: "Wireless and mobile connectivity" },
            { label: "Product condition", value: "New" }
        ]
    },

    {
        id: "galaxy-smartphone",
        name: "Galaxy Smartphone",
        category: "smartphones",
        categoryLabel: "Smartphones",
        price: 780000,
        badge: "",
        image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=700&q=85",
        imageAlt: "Galaxy smartphone",
        description:
            "A modern smartphone for communication, entertainment, everyday photography and staying productive.",
        options: [],
        specifications: [
            { label: "Product category", value: "Smartphone" },
            { label: "Connectivity", value: "Wireless and mobile connectivity" },
            { label: "Product condition", value: "New" }
        ]
    },


    /* ========================================
       TABLETS
    ======================================== */

    {
        id: "everyday-tablet",
        name: "Everyday Tablet",
        category: "tablets",
        categoryLabel: "Tablets",
        price: 420000,
        badge: "",
        image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=700&q=85",
        imageAlt: "Tablet device",
        description:
            "A versatile tablet concept for browsing, reading, streaming, studying and everyday productivity.",
        options: [],
        specifications: [
            { label: "Product category", value: "Tablet" },
            { label: "Recommended use", value: "Reading, browsing and entertainment" },
            { label: "Connectivity", value: "Wireless connectivity" },
            { label: "Product condition", value: "New" }
        ]
    },


    /* ========================================
       LAPTOPS AND COMPUTERS
    ======================================== */

    {
        id: "everyday-laptop",
        name: "Everyday Laptop",
        category: "computers",
        categoryLabel: "Computers",
        price: 850000,
        badge: "Work essential",
        image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=700&q=85",
        imageAlt: "Everyday laptop",
        description:
            "A practical laptop concept for everyday computing, studying, office tasks, browsing and productivity.",
        options: [],
        specifications: [
            { label: "Product category", value: "Laptop" },
            { label: "Recommended use", value: "Study, office work and everyday computing" },
            { label: "Product condition", value: "New" }
        ]
    },

    {
        id: "performance-laptop",
        name: "Performance Laptop",
        category: "computers",
        categoryLabel: "Computers",
        price: 1250000,
        badge: "",
        image: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&w=700&q=85",
        imageAlt: "Performance laptop",
        description:
            "A performance-focused laptop concept for demanding productivity, multitasking, creative work and everyday computing.",
        options: [],
        specifications: [
            { label: "Product category", value: "Laptop" },
            { label: "Recommended use", value: "Productivity, multitasking and creative work" },
            { label: "Product condition", value: "New" }
        ]
    },

    {
        id: "desktop-computer",
        name: "Desktop Computer",
        category: "computers",
        categoryLabel: "Computers",
        price: 1450000,
        badge: "Workstation",
        image: "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&w=700&q=85",
        imageAlt: "Desktop computer setup",
        description:
            "A desktop computer setup concept for office work, productivity, multitasking and everyday computing.",
        options: [],
        specifications: [
            { label: "Product category", value: "Desktop computer" },
            { label: "Recommended use", value: "Office work and productivity" },
            { label: "Setup", value: "Desktop system" },
            { label: "Product condition", value: "New" }
        ]
    },

    {
        id: "computer-monitor",
        name: "Computer Monitor",
        category: "computers",
        categoryLabel: "Computers",
        price: 380000,
        badge: "",
        image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=700&q=85",
        imageAlt: "Computer monitor",
        description:
            "A modern display concept for desktop computing, office productivity, entertainment and everyday use.",
        options: [],
        specifications: [
            { label: "Product category", value: "Computer monitor" },
            { label: "Recommended use", value: "Computing and entertainment" },
            { label: "Product condition", value: "New" }
        ]
    },


    /* ========================================
       KEYBOARDS AND MICE
    ======================================== */

    {
        id: "mechanical-keyboard",
        name: "Mechanical Keyboard",
        category: "peripherals",
        categoryLabel: "Computer Peripherals",
        price: 85000,
        badge: "Popular",
        image: "https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&w=700&q=85",
        imageAlt: "Mechanical computer keyboard",
        description:
            "A mechanical keyboard concept for comfortable typing, productivity and gaming.",
        options: [],
        specifications: [
            { label: "Product category", value: "Mechanical keyboard" },
            { label: "Recommended use", value: "Typing and gaming" },
            { label: "Product condition", value: "New" }
        ]
    },

    {
        id: "wireless-keyboard",
        name: "Wireless Keyboard",
        category: "peripherals",
        categoryLabel: "Computer Peripherals",
        price: 45000,
        badge: "",
        image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=700&q=85",
        imageAlt: "Wireless computer keyboard",
        description:
            "A wireless keyboard concept for a clean desk setup and convenient everyday typing.",
        options: [],
        specifications: [
            { label: "Product category", value: "Wireless keyboard" },
            { label: "Connectivity", value: "Wireless" },
            { label: "Product condition", value: "New" }
        ]
    },

    {
        id: "wireless-mouse",
        name: "Wireless Mouse",
        category: "peripherals",
        categoryLabel: "Computer Peripherals",
        price: 28000,
        badge: "",
        image: "https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=700&q=85",
        imageAlt: "Wireless computer mouse",
        description:
            "A comfortable wireless mouse concept for browsing, office work and everyday computer use.",
        options: [],
        specifications: [
            { label: "Product category", value: "Computer mouse" },
            { label: "Connectivity", value: "Wireless" },
            { label: "Product condition", value: "New" }
        ]
    },

    {
        id: "gaming-mouse",
        name: "Gaming Mouse",
        category: "peripherals",
        categoryLabel: "Computer Peripherals",
        price: 42000,
        badge: "Gaming",
        image: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&w=700&q=85",
        imageAlt: "Gaming computer mouse",
        description:
            "A gaming mouse concept designed for computer gaming and responsive everyday control.",
        options: [],
        specifications: [
            { label: "Product category", value: "Gaming mouse" },
            { label: "Recommended use", value: "Gaming and computer use" },
            { label: "Product condition", value: "New" }
        ]
    },


    /* ========================================
       AUDIO EQUIPMENT
    ======================================== */

    {
        id: "studio-headphones",
        name: "Studio Headphones",
        category: "audio",
        categoryLabel: "Audio",
        price: 95000,
        badge: "Audio pick",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=700&q=85",
        imageAlt: "Studio headphones",
        description:
            "Comfortable over-ear headphones for enjoying music, listening to audio content and everyday entertainment.",
        options: [],
        specifications: [
            { label: "Product category", value: "Over-ear headphones" },
            { label: "Recommended use", value: "Music and everyday entertainment" },
            { label: "Product condition", value: "New" }
        ]
    },

    {
        id: "wireless-earbuds",
        name: "Wireless Earbuds",
        category: "audio",
        categoryLabel: "Audio",
        price: 65000,
        badge: "",
        image: "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?auto=format&fit=crop&w=700&q=85",
        imageAlt: "Wireless earbuds",
        description:
            "Compact wireless earbuds designed for convenient listening, calls and entertainment while on the move.",
        options: [],
        specifications: [
            { label: "Product category", value: "Wireless earbuds" },
            { label: "Connectivity", value: "Wireless" },
            { label: "Product condition", value: "New" }
        ]
    },

    {
        id: "bluetooth-speaker",
        name: "Bluetooth Speaker",
        category: "audio",
        categoryLabel: "Audio",
        price: 55000,
        badge: "",
        image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=700&q=85",
        imageAlt: "Portable Bluetooth speaker",
        description:
            "A portable speaker concept for enjoying music and audio entertainment at home or on the move.",
        options: [],
        specifications: [
            { label: "Product category", value: "Bluetooth speaker" },
            { label: "Connectivity", value: "Wireless" },
            { label: "Product condition", value: "New" }
        ]
    },

    {
        id: "usb-microphone",
        name: "USB Microphone",
        category: "content-creation",
        categoryLabel: "Content Creation",
        price: 75000,
        badge: "Creator pick",
        image: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=700&q=85",
        imageAlt: "USB recording microphone",
        description:
            "A USB microphone concept for voice recording, online meetings, streaming and content creation.",
        options: [],
        specifications: [
            { label: "Product category", value: "USB microphone" },
            { label: "Recommended use", value: "Recording, streaming and meetings" },
            { label: "Product condition", value: "New" }
        ]
    },


    /* ========================================
       CAMERAS AND CONTENT CREATION
    ======================================== */

    {
        id: "digital-camera",
        name: "Digital Camera",
        category: "cameras",
        categoryLabel: "Cameras & Photography",
        price: 680000,
        badge: "",
        image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=700&q=85",
        imageAlt: "Digital camera",
        description:
            "A digital camera concept for photography, video creation and capturing everyday moments.",
        options: [],
        specifications: [
            { label: "Product category", value: "Digital camera" },
            { label: "Recommended use", value: "Photography and video creation" },
            { label: "Product condition", value: "New" }
        ]
    },

    {
        id: "hd-webcam",
        name: "HD Webcam",
        category: "cameras",
        categoryLabel: "Cameras & Photography",
        price: 48000,
        badge: "",
        image: "https://images.unsplash.com/photo-1587826080692-f439cd0b70da?auto=format&fit=crop&w=700&q=85",
        imageAlt: "Computer webcam",
        description:
            "A webcam concept for video calls, online meetings, remote work and streaming.",
        options: [],
        specifications: [
            { label: "Product category", value: "Webcam" },
            { label: "Recommended use", value: "Video calls and streaming" },
            { label: "Product condition", value: "New" }
        ]
    },

    {
        id: "camera-tripod",
        name: "Camera Tripod Stand",
        category: "content-creation",
        categoryLabel: "Content Creation",
        price: 65000,
        badge: "",
        image: "https://images.unsplash.com/photo-1520390138845-fd2d229dd553?auto=format&fit=crop&w=700&q=85",
        imageAlt: "Camera tripod stand",
        description:
            "An adjustable tripod stand concept for supporting cameras during photography and video recording.",
        options: [],
        specifications: [
            { label: "Product category", value: "Tripod stand" },
            { label: "Recommended use", value: "Photography and video recording" },
            { label: "Product condition", value: "New" }
        ]
    },

    {
        id: "phone-tripod",
        name: "Phone Tripod Stand",
        category: "content-creation",
        categoryLabel: "Content Creation",
        price: 32000,
        badge: "",
        image: "https://images.unsplash.com/photo-1612444530582-fc66183b16f4?auto=format&fit=crop&w=700&q=85",
        imageAlt: "Phone tripod stand",
        description:
            "A phone tripod concept for stable smartphone photography, video recording and live streaming.",
        options: [],
        specifications: [
            { label: "Product category", value: "Phone tripod" },
            { label: "Recommended use", value: "Smartphone photography and recording" },
            { label: "Product condition", value: "New" }
        ]
    },

    {
        id: "phone-holder",
        name: "Adjustable Phone Stand",
        category: "accessories",
        categoryLabel: "Accessories",
        price: 12000,
        badge: "",
        image: "https://images.unsplash.com/photo-1586953208448-b95a79798f07?auto=format&fit=crop&w=700&q=85",
        imageAlt: "Adjustable phone stand",
        description:
            "An adjustable phone stand concept for hands-free viewing, video calls and desk use.",
        options: [],
        specifications: [
            { label: "Product category", value: "Phone stand" },
            { label: "Recommended use", value: "Desk use and hands-free viewing" },
            { label: "Product condition", value: "New" }
        ]
    },


    /* ========================================
       LIGHTING
    ======================================== */

    {
        id: "ring-light",
        name: "LED Ring Light",
        category: "lighting",
        categoryLabel: "Lighting",
        price: 38000,
        badge: "Creator essential",
        image: "https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=700&q=85",
        imageAlt: "LED ring light",
        description:
            "A ring light concept for photography, video calls, makeup tutorials and content creation.",
        options: [],
        specifications: [
            { label: "Product category", value: "LED ring light" },
            { label: "Recommended use", value: "Photography and content creation" },
            { label: "Product condition", value: "New" }
        ]
    },

    {
        id: "decorative-led-light",
        name: "Decorative LED Light",
        category: "lighting",
        categoryLabel: "Lighting",
        price: 28000,
        badge: "",
        image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=700&q=85",
        imageAlt: "Decorative LED lighting",
        description:
            "A decorative lighting concept for adding colour and atmosphere to bedrooms, desks and entertainment spaces.",
        options: [],
        specifications: [
            { label: "Product category", value: "Decorative LED light" },
            { label: "Recommended use", value: "Room and desk lighting" },
            { label: "Product condition", value: "New" }
        ]
    },

    {
        id: "led-light-panel",
        name: "LED Studio Light",
        category: "lighting",
        categoryLabel: "Lighting",
        price: 85000,
        badge: "",
        image: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=700&q=85",
        imageAlt: "Studio LED lighting",
        description:
            "A studio lighting concept for video recording, photography and indoor content production.",
        options: [],
        specifications: [
            { label: "Product category", value: "LED studio light" },
            { label: "Recommended use", value: "Photography and video production" },
            { label: "Product condition", value: "New" }
        ]
    },


    /* ========================================
       POWER AND HOME ELECTRONICS
    ======================================== */

    {
        id: "solar-fan",
        name: "Rechargeable Solar Fan",
        category: "power",
        categoryLabel: "Power & Home Electronics",
        price: 185000,
        badge: "Home essential",
        image: "https://images.unsplash.com/photo-1618941716939-553df3c6c278?auto=format&fit=crop&w=700&q=85",
        imageAlt: "Rechargeable fan",
        description:
            "A rechargeable fan concept designed for home comfort and use with compatible solar charging solutions.",
        options: [],
        specifications: [
            { label: "Product category", value: "Rechargeable fan" },
            { label: "Power option", value: "Rechargeable; solar compatibility to be confirmed" },
            { label: "Recommended use", value: "Home and personal cooling" },
            { label: "Product condition", value: "New" }
        ]
    },

    {
        id: "power-bank",
        name: "Portable Power Bank",
        category: "power",
        categoryLabel: "Power & Home Electronics",
        price: 35000,
        badge: "",
        image: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?auto=format&fit=crop&w=700&q=85",
        imageAlt: "Portable power bank",
        description:
            "A portable power bank concept for charging compatible mobile devices while away from a power outlet.",
        options: [],
        specifications: [
            { label: "Product category", value: "Power bank" },
            { label: "Recommended use", value: "Portable device charging" },
            { label: "Product condition", value: "New" }
        ]
    },

    {
        id: "portable-power-station",
        name: "Portable Power Station",
        category: "power",
        categoryLabel: "Power & Home Electronics",
        price: 950000,
        badge: "",
        image: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=700&q=85",
        imageAlt: "Portable power equipment",
        description:
            "A portable power station concept for backup electricity and powering compatible devices and equipment.",
        options: [],
        specifications: [
            { label: "Product category", value: "Portable power station" },
            { label: "Recommended use", value: "Backup power" },
            { label: "Product condition", value: "New" }
        ]
    },


    /* ========================================
       GAMING
    ======================================== */

    {
        id: "gaming-controller",
        name: "Wireless Gaming Controller",
        category: "gaming",
        categoryLabel: "Gaming",
        price: 65000,
        badge: "",
        image: "https://images.unsplash.com/photo-1600080972464-8e5f35f63d08?auto=format&fit=crop&w=700&q=85",
        imageAlt: "Wireless gaming controller",
        description:
            "A wireless controller concept for compatible gaming systems and supported computer games.",
        options: [],
        specifications: [
            { label: "Product category", value: "Gaming controller" },
            { label: "Connectivity", value: "Wireless" },
            { label: "Product condition", value: "New" }
        ]
    },

    {
        id: "gaming-headset",
        name: "Gaming Headset",
        category: "gaming",
        categoryLabel: "Gaming",
        price: 72000,
        badge: "",
        image: "https://images.unsplash.com/photo-1599669454699-248893623440?auto=format&fit=crop&w=700&q=85",
        imageAlt: "Gaming headset",
        description:
            "A gaming headset concept for immersive audio and voice communication during supported games.",
        options: [],
        specifications: [
            { label: "Product category", value: "Gaming headset" },
            { label: "Recommended use", value: "Gaming and voice communication" },
            { label: "Product condition", value: "New" }
        ]
    },


    /* ========================================
       STORAGE AND NETWORKING
    ======================================== */

    {
        id: "external-ssd",
        name: "External SSD",
        category: "storage",
        categoryLabel: "Storage & Connectivity",
        price: 95000,
        badge: "",
        image: "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?auto=format&fit=crop&w=700&q=85",
        imageAlt: "External solid state drive",
        description:
            "An external solid state drive concept for storing and transferring digital files.",
        options: [],
        specifications: [
            { label: "Product category", value: "External SSD" },
            { label: "Recommended use", value: "File storage and transfer" },
            { label: "Product condition", value: "New" }
        ]
    },

    {
        id: "usb-flash-drive",
        name: "USB Flash Drive",
        category: "storage",
        categoryLabel: "Storage & Connectivity",
        price: 12000,
        badge: "",
        image: "https://images.unsplash.com/photo-1618410320928-25228d811631?auto=format&fit=crop&w=700&q=85",
        imageAlt: "USB flash drive",
        description:
            "A portable flash drive concept for storing and transferring documents, photos and other files.",
        options: [],
        specifications: [
            { label: "Product category", value: "USB flash drive" },
            { label: "Recommended use", value: "Portable file storage" },
            { label: "Product condition", value: "New" }
        ]
    },

    {
        id: "wireless-router",
        name: "Wireless Wi-Fi Router",
        category: "networking",
        categoryLabel: "Networking",
        price: 68000,
        badge: "",
        image: "https://images.unsplash.com/photo-1647427060118-4911c9821b82?auto=format&fit=crop&w=700&q=85",
        imageAlt: "Wireless Wi-Fi router",
        description:
            "A wireless router concept for providing network connectivity to compatible devices at home or in the office.",
        options: [],
        specifications: [
            { label: "Product category", value: "Wireless router" },
            { label: "Recommended use", value: "Home and office networking" },
            { label: "Product condition", value: "New" }
        ]
    },


    /* ========================================
       OFFICE EQUIPMENT
    ======================================== */

    {
        id: "office-printer",
        name: "All-in-One Printer",
        category: "office",
        categoryLabel: "Office Equipment",
        price: 210000,
        badge: "",
        image: "https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?auto=format&fit=crop&w=700&q=85",
        imageAlt: "Office printer",
        description:
            "An all-in-one printer concept for everyday document printing and office tasks.",
        options: [],
        specifications: [
            { label: "Product category", value: "All-in-one printer" },
            { label: "Recommended use", value: "Home and office printing" },
            { label: "Product condition", value: "New" }
        ]
    },


    /* ========================================
       EXISTING ACCESSORY
    ======================================== */

    {
        id: "smart-watch",
        name: "Smart Watch",
        category: "accessories",
        categoryLabel: "Accessories",
        price: 180000,
        badge: "Everyday tech",
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=700&q=85",
        imageAlt: "Smart watch",
        description:
            "A wearable technology concept for convenient everyday use, activity awareness and staying connected.",
        options: [],
        specifications: [
            { label: "Product category", value: "Smart watch" },
            { label: "Recommended use", value: "Everyday wearable technology" },
            { label: "Product condition", value: "New" }
        ]
    }

];


/* ========================================
   2. MAKE CATALOGUE AVAILABLE
======================================== */

window.TECHORA_PRODUCTS = techoraProducts;


/* ========================================
   3. FIND PRODUCT BY ID
======================================== */

window.getTechoraProduct = function (productId) {

    return techoraProducts.find(product => {
        return product.id === productId;
    });

};


/* ========================================
   4. FORMAT PRODUCT PRICE
======================================== */

window.formatTechoraPrice = function (amount) {

    return `₦${Number(amount).toLocaleString("en-NG")}`;

};
