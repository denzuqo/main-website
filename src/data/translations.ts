/**
 * Translation content migrated verbatim from the source HTML's inline
 * `translations` object (EN + ID). No wording was changed, added, or
 * removed — only the storage format changed (plain JS object literal in
 * a <script> tag -> typed TypeScript module).
 *
 * `focus` / `stats` keys were numeric-string keys in the source
 * (`focus["1"]`, `focus["2"]`, ...). They are preserved as numeric-string
 * keys here for a 1:1 mapping.
 */
import type { Language } from "@/types";

export interface TranslationDict {
  meta: { title: string; description: string };
  nav: { about: string; journey: string; web3: string; contact: string };
  a11y: {
    home: string;
    primaryNav: string;
    langSwitcher: string;
    toggleNav: string;
    backToTop: string;
  };
  hero: {
    title: string;
    desc: string;
    cta: { primary: string };
    focus: { "1": string; "2": string; "3": string; "4": string };
    stats: { "1": string };
  };
  about: {
    eyebrow: string;
    title: string;
    lead: string;
    para1: string;
    para2: string;
    tag1: string;
    tag2: string;
    tag3: string;
    tag4: string;
    tag5: string;
  };
  marquee: {
    software: string;
    openSource: string;
    linux: string;
    infrastructure: string;
    web3: string;
    systems: string;
  };
  journey: {
    eyebrow: string;
    title: string;
    desc: string;
    item1: { era: string; title: string; desc: string };
    item2: { era: string; title: string; desc: string };
    item3: { era: string; title: string; desc: string };
    item4: { era: string; title: string; desc: string };
    item5: { era: string; title: string; desc: string };
  };
  web3: {
    eyebrow: string;
    title: string;
    desc: string;
    projects: {
      haqq: { desc: string };
      aptos: { desc: string };
      sui: { desc: string };
      overProtocol: { desc: string };
      blast: { desc: string };
      nillion: { desc: string };
      eigenlayer: { desc: string };
      supra: { desc: string };
      plume: { desc: string };
      octra: { desc: string };
      orbinum: { desc: string };
    };
    tags: {
      testnet: string;
      validator: string;
      communityAccessSale: string;
      node: string;
      homeStaking: string;
      earlyAccess: string;
      communityRound: string;
      goerliTestnet: string;
      restaking: string;
      operator: string;
      stakedrop: string;
      learnToEarn: string;
      faucetIncentive: string;
      publicSale: string;
    };
  };
  expertise: {
    eyebrow: string;
    title: string;
    card1: { title: string; desc: string };
    card2: { title: string; desc: string };
    card3: { title: string; desc: string };
    card4: { title: string; desc: string };
  };
  principle: { eyebrow: string; title: string; desc: string };
  contact: {
    eyebrow: string;
    title: string;
    desc: string;
    aside: {
      label: string;
      item1: string;
      item2: string;
      item3: string;
      item4: string;
      emailLabel: string;
    };
  };
  footer: { tagline: string; builtWith: string };
}

export const translations: Record<Language, TranslationDict> = {
  en: {
    meta: {
      title: "Denzuqo — Software Engineer",
      description:
        "Denzuqo — Software engineer, open-source enthusiast, and Web3 participant with a long-term journey across software development, infrastructure, and blockchain ecosystems.",
    },
    nav: {
      about: "About",
      journey: "Journey",
      web3: "Web3",
      contact: "Contact",
    },
    a11y: {
      home: "Denzuqo home",
      primaryNav: "Primary navigation",
      langSwitcher: "Language switcher",
      toggleNav: "Toggle navigation",
      backToTop: "Back to top",
    },
    hero: {
      title: "Building systems.<br>Exploring what's next.",
      desc: "Software developer and technology enthusiast with a long-running journey across software engineering, open-source, infrastructure, and emerging Web3 ecosystems.",
      cta: {
        primary: "Explore my journey",
      },
      focus: {
        "1": "Software",
        "2": "Open Source",
        "3": "Infrastructure",
        "4": "Web3",
      },
      stats: {
        "1": "Years around technology",
      },
    },
    about: {
      eyebrow: "01 / About",
      title: "Curious by nature.<br>Technical by habit.",
      lead: "Technology has always been less about collecting tools and more about understanding how things work.",
      para1:
        "My journey started with traditional desktop software and grew into web development, Linux, infrastructure, automation, distributed systems, and newer decentralized technologies.",
      para2:
        "I enjoy going beyond the interface — understanding the underlying systems, experimenting with unfamiliar technologies, and turning ideas into something that actually works.",
      tag1: "Software Engineering",
      tag2: "Open Source",
      tag3: "Linux",
      tag4: "Cloud & Infrastructure",
      tag5: "Web3",
    },
    marquee: {
      software: "SOFTWARE",
      openSource: "OPEN SOURCE",
      linux: "LINUX",
      infrastructure: "INFRASTRUCTURE",
      web3: "WEB3",
      systems: "SYSTEMS",
    },
    journey: {
      eyebrow: "02 / Journey",
      title: "A timeline of<br>building & learning.",
      desc: "Not every milestone needs to be a job title. Some of the most important ones are the technologies, ideas, and systems that changed how I think.",
      item1: {
        era: "Beginning",
        title: "First steps into computing",
        desc: "Started exploring computers through Windows and gradually moved into software development and the logic behind applications.",
      },
      item2: {
        era: "Foundations",
        title: "Desktop software & programming",
        desc: "Explored Visual Basic, Delphi, databases, and increasingly lower level concepts while building a broader programming foundation.",
      },
      item3: {
        era: "Expansion",
        title: "Linux, web & modern tooling",
        desc: "Moved deeper into Linux, PHP, SQL, Java, Python, Git, Android, web technologies, and the broader open-source ecosystem.",
      },
      item4: {
        era: "Systems",
        title: "Cloud, containers & distributed systems",
        desc: "Expanded into Docker, cloud infrastructure, CI/CD, Go, Rust, automation, machine learning, and modern engineering workflows.",
      },
      item5: {
        era: "Web3",
        title: "Exploring decentralized networks",
        desc: "Began participating in early-stage blockchain ecosystems, testnets, protocol experiments, and infrastructure-oriented communities.",
      },
    },
    web3: {
      eyebrow: "03 / Web3 Participation",
      title: "Selected ecosystems<br>explored since 2022.",
      desc: "A selection of blockchain projects and ecosystems I have explored through testnets, community programs, technical experimentation, and early-stage participation.",
      projects: {
        haqq: {
          desc: "Cosmos-based Layer-1 blockchain integrating Web3 with the Islamic Digital Economy.",
        },
        aptos: {
          desc: "High-performance Move-based Layer-1 with parallel execution and AptosBFT.",
        },
        sui: {
          desc: "Object-centric Move-based Layer-1 for parallel execution and high-throughput digital assets.",
        },
        overProtocol: {
          desc: "Layer-1 with a lightweight full node and Home Staking to improve network decentralization.",
        },
        blast: {
          desc: "Ethereum Layer-2 with native yield for ETH and stablecoins.",
        },
        nillion: {
          desc: "Decentralized blind computing using MPC, FHE, and ZK technologies for private computation.",
        },
        eigenlayer: {
          desc: "Ethereum restaking protocol for shared cryptoeconomic security and AVS.",
        },
        supra: {
          desc: "Integrated Layer-1 with oracle, automation, cross-chain communication, and Multi-VM.",
        },
        plume: {
          desc: "Modular EVM Layer-2 for tokenization and composability of Real-World Assets.",
        },
        octra: {
          desc: "Encrypted computing network built on Hypergraph FHE for processing data without exposing the original data.",
        },
        orbinum: {
          desc: "Privacy-focused Substrate Layer-1 with ZK-shielded pools, EVM, and selective disclosure.",
        },
      },
      tags: {
        testnet: "Testnet",
        validator: "Validator",
        communityAccessSale: "Community Access Sale",
        node: "Node",
        homeStaking: "Home Staking",
        earlyAccess: "Early Access",
        communityRound: "Community Round",
        goerliTestnet: "Goerli Testnet",
        restaking: "Restaking",
        operator: "Operator",
        stakedrop: "Stakedrop",
        learnToEarn: "Learn-to-Earn",
        faucetIncentive: "Faucet Incentive",
        publicSale: "Public Sale",
      },
    },
    expertise: {
      eyebrow: "04 / Expertise",
      title: "Tools are useful.<br>Understanding is better.",
      card1: {
        title: "Software Development",
        desc: "Application architecture, web development, automation, APIs, tooling, and practical engineering.",
      },
      card2: {
        title: "Infrastructure",
        desc: "Linux, containers, networking, VPS environments, deployment, CI/CD, and system administration.",
      },
      card3: {
        title: "Web3 & Protocols",
        desc: "Testnet participation, wallets, RPC interaction, ecosystem experimentation, and protocol discovery.",
      },
      card4: {
        title: "Continuous Learning",
        desc: "Constant experimentation across new languages, frameworks, systems, and emerging technical disciplines.",
      },
    },
    principle: {
      eyebrow: "Principle",
      title: "Stay curious.<br>Build things.<br>Understand why.",
      desc: "I believe good engineering is not only about knowing the right syntax. It is about asking better questions, understanding constraints, and staying comfortable when the technology is new.",
    },
    contact: {
      eyebrow: "05 / Contact",
      title: 'Let\'s build <span class="gradient-text">something useful.</span>',
      desc: "Whether it is a software product, technical collaboration, infrastructure challenge, or an interesting idea worth exploring, I am always open to meaningful conversations.",
      aside: {
        label: "Currently interested in",
        item1: "Software Systems",
        item2: "Open Source",
        item3: "Infrastructure",
        item4: "Web3 Protocols",
        emailLabel: "Email",
      },
    },
    footer: {
      tagline: "Software · Open Source · Web3",
      builtWith: "Built with curiosity.",
    },
  },
  id: {
    meta: {
      title: "Denzuqo — Software Engineer & Peserta Web3",
      description:
        "Denzuqo — Software engineer, penggemar open-source, dan peserta Web3 dengan perjalanan panjang di bidang pengembangan perangkat lunak, infrastruktur, dan ekosistem blockchain.",
    },
    nav: {
      about: "Tentang",
      journey: "Perjalanan",
      web3: "Web3",
      contact: "Kontak",
    },
    a11y: {
      home: "Beranda Denzuqo",
      primaryNav: "Navigasi utama",
      langSwitcher: "Pengalih bahasa",
      toggleNav: "Buka navigasi",
      backToTop: "Kembali ke atas",
    },
    hero: {
      title: "Membangun sistem.<br>Menjelajahi langkah berikutnya.",
      desc: "Pengembang perangkat lunak dan penggemar teknologi dengan perjalanan panjang di bidang rekayasa perangkat lunak, open-source, infrastruktur, dan ekosistem Web3 yang terus berkembang.",
      cta: {
        primary: "Jelajahi perjalanan saya",
      },
      focus: {
        "1": "Perangkat Lunak",
        "2": "Open Source",
        "3": "Infrastruktur",
        "4": "Web3",
      },
      stats: {
        "1": "Tahun berkecimpung di dunia teknologi",
      },
    },
    about: {
      eyebrow: "01 / Tentang",
      title: "Ingin tahu secara alami.<br>Teknikal karena kebiasaan.",
      lead: "Teknologi selalu lebih tentang memahami cara kerja sesuatu, bukan sekadar mengumpulkan alat.",
      para1:
        "Perjalanan saya dimulai dengan perangkat lunak desktop tradisional, lalu berkembang ke pengembangan web, Linux, infrastruktur, otomasi, sistem terdistribusi, dan teknologi terdesentralisasi yang lebih baru.",
      para2:
        "Saya senang melampaui antarmuka — memahami sistem yang mendasarinya, bereksperimen dengan teknologi yang belum familiar, dan mengubah ide menjadi sesuatu yang benar-benar berfungsi.",
      tag1: "Rekayasa Perangkat Lunak",
      tag2: "Open Source",
      tag3: "Linux",
      tag4: "Cloud & Infrastruktur",
      tag5: "Web3",
    },
    marquee: {
      software: "PERANGKAT LUNAK",
      openSource: "OPEN SOURCE",
      linux: "LINUX",
      infrastructure: "INFRASTRUKTUR",
      web3: "WEB3",
      systems: "SISTEM",
    },
    journey: {
      eyebrow: "02 / Perjalanan",
      title: "Garis waktu<br>membangun & belajar.",
      desc: "Tidak setiap pencapaian harus berupa jabatan pekerjaan. Beberapa yang paling penting adalah teknologi, ide, dan sistem yang mengubah cara saya berpikir.",
      item1: {
        era: "Awal",
        title: "Langkah pertama ke dunia komputer",
        desc: "Mulai menjelajahi komputer melalui Windows dan secara bertahap beralih ke pengembangan perangkat lunak serta logika di balik aplikasi.",
      },
      item2: {
        era: "Fondasi",
        title: "Perangkat lunak desktop & pemrograman",
        desc: "Menjelajahi Visual Basic, Delphi, basis data, dan konsep tingkat rendah yang semakin dalam sambil membangun fondasi pemrograman yang lebih luas.",
      },
      item3: {
        era: "Perluasan",
        title: "Linux, web & tooling modern",
        desc: "Semakin mendalami Linux, PHP, SQL, Java, Python, Git, Android, teknologi web, dan ekosistem open-source yang lebih luas.",
      },
      item4: {
        era: "Sistem",
        title: "Cloud, container & sistem terdistribusi",
        desc: "Memperluas ke Docker, infrastruktur cloud, CI/CD, Go, Rust, otomasi, machine learning, dan alur kerja rekayasa modern.",
      },
      item5: {
        era: "Web3",
        title: "Menjelajahi jaringan terdesentralisasi",
        desc: "Mulai berpartisipasi dalam ekosistem blockchain tahap awal, testnet, eksperimen protokol, dan komunitas yang berfokus pada infrastruktur.",
      },
    },
    web3: {
      eyebrow: "03 / Partisipasi Web3",
      title: "Ekosistem pilihan<br>yang dijelajahi sejak 2022.",
      desc: "Sejumlah proyek dan ekosistem blockchain yang telah saya jelajahi melalui testnet, program komunitas, eksperimen teknis, dan partisipasi tahap awal.",
      projects: {
        haqq: {
          desc: "Blockchain Layer-1 berbasis Cosmos yang mengintegrasikan Web3 dengan Ekonomi Digital Islami.",
        },
        aptos: {
          desc: "Layer-1 berkinerja tinggi berbasis Move dengan eksekusi paralel dan AptosBFT.",
        },
        sui: {
          desc: "Layer-1 berbasis Move yang berorientasi objek untuk eksekusi paralel dan aset digital dengan throughput tinggi.",
        },
        overProtocol: {
          desc: "Layer-1 dengan full node ringan dan Home Staking untuk meningkatkan desentralisasi jaringan.",
        },
        blast: {
          desc: "Layer-2 Ethereum dengan yield native untuk ETH dan stablecoin.",
        },
        nillion: {
          desc: "Blind computing terdesentralisasi menggunakan teknologi MPC, FHE, dan ZK untuk komputasi privat.",
        },
        eigenlayer: {
          desc: "Protokol restaking Ethereum untuk keamanan kriptoekonomi bersama dan AVS.",
        },
        supra: {
          desc: "Layer-1 terintegrasi dengan oracle, otomasi, komunikasi cross-chain, dan Multi-VM.",
        },
        plume: {
          desc: "Layer-2 EVM modular untuk tokenisasi dan komposabilitas Real-World Assets.",
        },
        octra: {
          desc: "Jaringan komputasi terenkripsi berbasis Hypergraph FHE untuk memproses data tanpa membuka data asli.",
        },
        orbinum: {
          desc: "Layer-1 berbasis Substrate yang berfokus pada privasi dengan ZK-shielded pools, EVM, dan selective disclosure.",
        },
      },
      tags: {
        testnet: "Testnet",
        validator: "Validator",
        communityAccessSale: "Penjualan Akses Komunitas",
        node: "Node",
        homeStaking: "Home Staking",
        earlyAccess: "Akses Awal",
        communityRound: "Putaran Komunitas",
        goerliTestnet: "Goerli Testnet",
        restaking: "Restaking",
        operator: "Operator",
        stakedrop: "Stakedrop",
        learnToEarn: "Learn-to-Earn",
        faucetIncentive: "Insentif Faucet",
        publicSale: "Penjualan Publik",
      },
    },
    expertise: {
      eyebrow: "04 / Keahlian",
      title: "Alat itu berguna.<br>Memahami itu lebih baik.",
      card1: {
        title: "Pengembangan Perangkat Lunak",
        desc: "Arsitektur aplikasi, pengembangan web, otomasi, API, tooling, dan rekayasa praktis.",
      },
      card2: {
        title: "Infrastruktur",
        desc: "Linux, container, jaringan, lingkungan VPS, deployment, CI/CD, dan administrasi sistem.",
      },
      card3: {
        title: "Web3 & Protokol",
        desc: "Partisipasi testnet, wallet, interaksi RPC, eksperimen ekosistem, dan eksplorasi protokol.",
      },
      card4: {
        title: "Pembelajaran Berkelanjutan",
        desc: "Eksperimen berkelanjutan di berbagai bahasa, framework, sistem, dan disiplin teknis yang terus berkembang.",
      },
    },
    principle: {
      eyebrow: "Prinsip",
      title: "Tetap ingin tahu.<br>Bangun sesuatu.<br>Pahami alasannya.",
      desc: "Saya percaya rekayasa yang baik bukan hanya tentang mengetahui sintaks yang benar. Ini tentang mengajukan pertanyaan yang lebih baik, memahami batasan, dan tetap nyaman ketika teknologinya baru.",
    },
    contact: {
      eyebrow: "05 / Kontak",
      title: 'Mari membangun <span class="gradient-text">sesuatu yang berguna.</span>',
      desc: "Baik itu produk perangkat lunak, kolaborasi teknis, tantangan infrastruktur, atau ide menarik yang layak dijelajahi, saya selalu terbuka untuk percakapan yang bermakna.",
      aside: {
        label: "Saat ini tertarik pada",
        item1: "Sistem Perangkat Lunak",
        item2: "Open Source",
        item3: "Infrastruktur",
        item4: "Protokol Web3",
        emailLabel: "Email",
      },
    },
    footer: {
      tagline: "Software · Open Source · Web3",
      builtWith: "Dibangun dengan rasa ingin tahu.",
    },
  },
};
