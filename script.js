// ===============================
// Milestone Data
// ===============================
const milestones = [
  {
    name: "ENIAC",
    year: 1946,
    era: "1940s-1960s",
    description:
      "The Electronic Numerical Integrator and Computer, or ENIAC, was developed by John Presper Eckert and John W. Mauchly, it was built at the University of Pennsylvania in 1946. Described by the university as the “first general-purpose electronic computer,” ENIAC’s “operational characteristics” included memory and arithmetic.",
    performanceImpact:
      "ENIAC could perform thousands of calculations per second — a massive leap from human or mechanical calculators. This made tasks like artillery trajectory tables much faster. It proved that fully electronic computing was viable and laid the groundwork for programmable computers."
  },
  {
    name: "IBM’s Personal Computer",
    year: 1981,
    era: "1970s-1980s",
    description:
      "IBM introduced the 5150, its first widely sold personal computer. It used off-the-shelf components (Intel 8088, etc.), made by IBM but allowing third-party hardware & software.",
    performanceImpact:
      "It “standardized” what a PC could be; enabled mass adoption of personal computing in offices, schools, and homes. It shifted performance expectations from large machines to smaller, more affordable ones, driving faster CPUs, more RAM, and more capable I/O early in PC design."
  },
  {
    name: "Apple’s Macintosh",
    year: 1984,
    era: "1970s-1980s",
    description:
      "Apple released the Macintosh, a computer with a graphical user interface, mouse, icons, and windows for mainstream users. It offered more accessible, user-friendly interaction compared to command-line interfaces.",
    performanceImpact:
      "The GUI required and thus encouraged improvements in graphics hardware, more memory, and speed of response (latency) so that the user interface felt smooth. It also raised the bar for usability and interaction, pushing computing beyond merely calculation toward visual design and creative tasks"
  },
  {
    name: "Microsoft Windows",
    year: 1985,
    era: "1970s-1980s",
    description:
      "Microsoft released Windows as a graphical shell on top of MS-DOS. It provided a GUI environment (menus, windows) for users who used DOS – gradually replacing pure text/command line interfaces.",
    performanceImpact:
      "Windows introduced multitasking of some sort, graphical user interface demands, and drove improvements in graphics drivers, video hardware, and input devices.It paved the way for richer applications, toolbars, graphical editors, and more user expectations that led to hardware acceleration in later years."
  },
  {
    name: "The World Wide Web (WWW)",
    year: 1989,
    era: "1990s-2000s",
    description:
      "Tim Berners-Lee invented the World Wide Web, introducing HTML, HTTP, and URIs; it allowed people to access and link documents over the Internet, rather than having ad-hoc protocols or private networks.",
    performanceImpact:
      "The WWW massively increased the demand for bandwidth, responsive servers, caching, and browser performance. Performance focus shifted toward latency, scalability, and the ability to embed images, scripts, multimedia."
  },
  {
    name: "The Sega Saturn / Sony PlayStation",
    year: 1994,
    era: "1990s-2000s",
    description:
      "These were early “fifth generation” gaming consoles; they brought 3D graphics, dedicated GPU-like hardware, CD storage media, better sound, and allowed consumers to play games with more complex graphics and interaction at home — replacing simpler cartridge-based or 2D console systems.",
    performanceImpact:
      "Their hardware forced advances in graphics pipelines, shader techniques, and optimized hardware for 3D efficiently. They also raised expectations around audio hardware, input latency, and immersive performance (rendering speed, effects) in consumer systems."
  },
  {
    name: "Broadband Internet",
    year: 2000,
    era: "2000s-2020s",
    description:
      "Broadband replaced dial-up connections or slower ISPs. It gave much higher data rates, lower latency, continuous connectivity for homes.",
    performanceImpact:
      "This enabled new classes of applications: streaming video, online gaming, cloud services, remote backups. Performance demands shifted to network throughput, low latency; server/content delivery networks grew; end-user performance for web pages improved. Broadband also meant software could rely on always-on connections, pushing system designs toward more network-centric performance metrics."
  },
  {
    name: "Solid-State Drives (SSD)",
    year: 2008,
    era: "1990s-2000s",
    description:
      "SSDs use NAND flash memory instead of spinning disks, greatly improving storage performance.",
    performanceImpact:
      "SSDs reduced boot times, made file access nearly instant, and eliminated mechanical delays. This drastically improved overall system responsiveness and energy efficiency, especially in laptops."
  },
  {
    name: "Cloud Computing",
    year: 2010,
    era: "2010s-2020s",
    description:
      "Cloud platforms like AWS, Azure, and Google Cloud allowed businesses to rent computing power on demand.",
    performanceImpact:
      "Cloud computing removed the need to buy expensive servers upfront. It improved performance scalability, letting apps handle millions of users by spinning up servers automatically, and accelerated software development cycles."
  },
  {
   name: "Internet of Things (IoT)",
    year: "2010",
    era: "2010s–Present",
    description: "The term 'Internet of Things' was coined in 1999, but IoT devices became mainstream in the 2010s with smart homes, wearables, and connected sensors. IoT extends computing into everyday objects, allowing them to share data and operate intelligently.",
    performanceImpact: "IoT extended computing beyond desktops and smartphones, enabling automation and data-driven decision-making in real time. It has driven innovations in edge computing, low-power processors, and wireless technology, making computing more embedded and seamless in everyday life."
  }
];

// ===============================
// DOM Elements
// ===============================
const cardsArea = document.getElementById("cardsArea");
const yearRange = document.getElementById("yearRange");
const rangeLabel = document.getElementById("rangeLabel");
const searchInput = document.getElementById("searchInput");
const countBadge = document.getElementById("countBadge");
const timeline = document.getElementById("timeline");

// ===============================
// Functions
// ===============================
function renderMilestones(filterYear = null, filterText = "", filterEra = "all") {
  cardsArea.innerHTML = "";
  timeline.innerHTML = "";

  let filtered = milestones.filter(m => {
    let matchYear = filterYear ? m.year <= filterYear : true;
    let matchText = filterText ? m.name.toLowerCase().includes(filterText.toLowerCase()) : true;
    let matchEra = filterEra === "all" ? true : m.era === filterEra;
    return matchYear && matchText && matchEra;
  });

  filtered.forEach(m => {
    // Create card
    const card = document.createElement("div");
    card.className = "card mb-4";
    card.innerHTML = `
      <div class="card-body">
        <h5 class="card-title">${m.name} (${m.year})</h5>
        <p>${m.description}</p>
        <button class="btn btn-sm btn-primary" data-bs-toggle="modal" data-bs-target="#milestoneModal"
          data-name="${m.name}" data-desc="${m.description}" data-impact="${m.performanceImpact}">
          View Details
        </button>
      </div>
    `;
    cardsArea.appendChild(card);

   // Create timeline chip
    const chip = document.createElement("div");
    chip.className = "timeline-item";
    chip.textContent = `${m.year} – ${m.name}`;
    chip.addEventListener("click", () => {
      showModal(m.name, m.description, m.performanceImpact);
    });
    timeline.appendChild(chip);
  });

  countBadge.textContent = filtered.length;
}

function showModal(title, desc, impact) {
  document.getElementById("modalTitle").textContent = title;
  document.getElementById("modalBody").innerHTML = `
    <p><strong>Description:</strong> ${desc}</p>
    <p><strong>Performance Impact:</strong> ${impact}</p>
  `;
}

// ===============================
// Event Listeners
// ===============================
yearRange.addEventListener("input", e => {
  rangeLabel.textContent = `Year: ${e.target.value}`;
  renderMilestones(parseInt(e.target.value), searchInput.value);
});

searchInput.addEventListener("input", e => {
  renderMilestones(parseInt(yearRange.value), e.target.value);
});

document.querySelectorAll(".era-filter").forEach(link => {
  link.addEventListener("click", e => {
    e.preventDefault();
    const era = link.dataset.era;
    renderMilestones(parseInt(yearRange.value), searchInput.value, era);
  });
});

// Modal population
document.getElementById("milestoneModal").addEventListener("show.bs.modal", event => {
  const button = event.relatedTarget;
  if (button) {
    const name = button.getAttribute("data-name");
    const desc = button.getAttribute("data-desc");
    const impact = button.getAttribute("data-impact");
    showModal(name, desc, impact);
  }
});

// Initial render
renderMilestones();
