document.addEventListener("DOMContentLoaded", () => {
  /* ---------------- Overlay ---------------- */
  const overlay = document.createElement("div");
  overlay.id = "overlay";
  Object.assign(overlay.style, {
    position: "fixed",
    top: "0",
    left: "0",
    width: "100%",
    height: "100%",
    display: "none",
    alignItems: "flex-start",
    justifyContent: "center",
    background: "rgba(0,0,0,0.9)",
    padding: "30px 20px",
    overflowY: "auto",
    zIndex: "2000",
    boxSizing: "border-box"
  });
  document.body.appendChild(overlay);

  const overlayContent = document.createElement("div");
  overlayContent.style.maxWidth = "1200px";
  overlayContent.style.margin = "0 auto";
  overlay.appendChild(overlayContent);

  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) {
      overlay.style.display = "none";
      document.body.style.overflow = "";
    }
  });

  function showOverlay(contentBuilder) {
    overlayContent.innerHTML = "";
    contentBuilder(overlayContent);
    overlay.style.display = "flex";
    document.body.style.overflow = "hidden";
  }

  /* ---------------- Gallery (20 photos) ---------------- */
  const galleryImages = Array.from({ length: 20 }, (_, i) =>
    `https://picsum.photos/300/200?random=${i + 1}`
  );

function buildGallery(container) {
  const title = document.createElement("h2");
  title.textContent = "Gallery";
  title.style.color = "#fff";
  title.style.marginBottom = "20px";
  container.appendChild(title);

  // Close button
  const closeBtn = document.createElement("button");
  closeBtn.textContent = "✕";
  Object.assign(closeBtn.style, {
    position: "absolute",
    top: "20px",
    right: "30px",
    fontSize: "28px",
    color: "#fff",
    background: "transparent",
    border: "none",
    cursor: "pointer"
  });
  closeBtn.addEventListener("click", () => {
    overlay.style.display = "none";
    document.body.style.overflow = "";
  });
  container.appendChild(closeBtn);

  // Add Image button
  const addBtn = document.createElement("button");
  addBtn.textContent = "Add Image";
  Object.assign(addBtn.style, {
    padding: "8px 16px",
    fontSize: "14px",
    marginBottom: "10px",
    cursor: "pointer",
    borderRadius: "6px",
    border: "none",
    background: "#fff",
    color: "#000"
  });
  container.appendChild(addBtn);

  const wrapper = document.createElement("div");
  Object.assign(wrapper.style, {
    display: "flex",
    flexWrap: "wrap",
    gap: "12px",
    justifyContent: "center",
    marginTop: "10px"
  });
  container.appendChild(wrapper);

  function renderGallery() {
    wrapper.innerHTML = "";
    galleryImages.forEach((src, index) => {
      const img = document.createElement("img");
      img.src = src;
      img.alt = "Photo " + (index + 1);
      Object.assign(img.style, {
        width: "200px",
        height: "140px",
        objectFit: "cover",
        borderRadius: "8px",
        cursor: "pointer",
        boxShadow: "0 4px 10px rgba(0,0,0,0.5)"
      });
      img.addEventListener("click", () => openModal(index));
      wrapper.appendChild(img);
    });
  }

  renderGallery();

  addBtn.addEventListener("click", () => {
    const newImageUrl = prompt("Enter Image URL:");
    if (newImageUrl) {
      galleryImages.push(newImageUrl);
      renderGallery();
    }
  });
}


  /* ---------------- Modal for full photo ---------------- */
  const modal = document.createElement("div");
  Object.assign(modal.style, {
    position: "fixed",
    top: "0",
    left: "0",
    width: "100%",
    height: "100%",
    background: "rgba(0,0,0,0.95)",
    display: "none",
    alignItems: "center",
    justifyContent: "center",
    zIndex: "3000"
  });

  const modalImg = document.createElement("img");
  Object.assign(modalImg.style, {
    maxWidth: "90%",
    maxHeight: "85%",
    borderRadius: "10px",
    boxShadow: "0 4px 20px rgba(0,0,0,0.7)"
  });
  modal.appendChild(modalImg);
  document.body.appendChild(modal);

  function openModal(index) {
    modalImg.src = galleryImages[index].replace("/300/200", "/1000/700");
    modal.style.display = "flex";
    document.body.style.overflow = "hidden";
  }

  modal.addEventListener("click", () => {
    modal.style.display = "none";
    document.body.style.overflow = "";
  });

  /* ---------------- Sections Data ---------------- */
  const sectionsData = {
    shortcuts: ["Open Recent", "Upload Photo", "Settings", "Profile", "Help Center", "Logout"],
    exhibits: ["Exhibit A — Modern Art", "Exhibit B — Classical", "Exhibit C — Installations"],
    events: ["Photography Workshop — 10 Oct", "Art Talk — 15 Oct", "Gallery Walk — 20 Oct"],
    store: ["Poster — ₹250", "Catalog — ₹150", "Mug — ₹350", "T-shirt — ₹499"],
    contact: ["Email: info@titbhopal.example", "Phone: +91 12345 67890", "Address: TIT Bhopal"],
    feedback: ["We value your feedback!", "Tell us what you liked.", "Report issues or suggestions."]
  };

  /* ---------------- Build List View ---------------- */
  function buildListView(title, items) {
    const header = document.createElement("h2");
    header.textContent = title;
    header.style.color = "#fff";
    header.style.marginBottom = "20px";
    overlayContent.appendChild(header);

    const list = document.createElement("ul");
    items.forEach((item) => {
      const li = document.createElement("li");
      li.textContent = item;
      li.style.color = "#ccc";
      li.style.margin = "6px 0";
      list.appendChild(li);
    });
    overlayContent.appendChild(list);

    const closeBtn = document.createElement("button");
    closeBtn.textContent = "✕";
    Object.assign(closeBtn.style, {
      position: "absolute",
      top: "20px",
      right: "30px",
      fontSize: "28px",
      color: "#fff",
      background: "transparent",
      border: "none",
      cursor: "pointer"
    });
    closeBtn.addEventListener("click", () => {
      overlay.style.display = "none";
      document.body.style.overflow = "";
    });
    overlayContent.appendChild(closeBtn);
  }

  /* ---------------- Shortcuts Cards ---------------- */
  function buildShortcuts(container) {
    const title = document.createElement("h2");
    title.textContent = "Shortcuts";
    title.style.color = "#fff";
    title.style.marginBottom = "20px";
    container.appendChild(title);

    const closeBtn = document.createElement("button");
    closeBtn.textContent = "✕";
    Object.assign(closeBtn.style, {
      position: "absolute",
      top: "20px",
      right: "30px",
      fontSize: "28px",
      color: "#fff",
      background: "transparent",
      border: "none",
      cursor: "pointer"
    });
    closeBtn.addEventListener("click", () => {
      overlay.style.display = "none";
      document.body.style.overflow = "";
    });
    container.appendChild(closeBtn);

    const shortcuts = [
      { name: "Open Recent", action: () => alert("Opening Recent Files...") },
      { name: "Upload Photo", action: () => alert("Upload Photo clicked") },
      { name: "Settings", action: () => alert("Opening Settings...") },
      { name: "Profile", action: () => alert("Opening Profile...") },
      { name: "Help Center", action: () => alert("Opening Help Center...") },
      { name: "Logout", action: () => alert("Logging out...") }
    ];

    const grid = document.createElement("div");
    Object.assign(grid.style, {
      display: "flex",
      flexWrap: "wrap",
      gap: "12px",
      justifyContent: "center",
      marginTop: "10px"
    });

    shortcuts.forEach((item) => {
      const card = document.createElement("div");
      card.textContent = item.name;
      Object.assign(card.style, {
        minWidth: "180px",
        maxWidth: "220px",
        padding: "12px",
        borderRadius: "10px",
        background: "rgba(255,255,255,0.05)",
        color: "#fff",
        fontSize: "16px",
        textAlign: "center",
        cursor: "pointer",
        boxShadow: "0 4px 10px rgba(0,0,0,0.3)",
        transition: "0.2s all ease"
      });

      card.onmouseenter = () => card.style.transform = "scale(1.05)";
      card.onmouseleave = () => card.style.transform = "scale(1)";

      card.addEventListener("click", item.action);
      grid.appendChild(card);
    });

    container.appendChild(grid);
  }

  /* ---------------- Exhibits Cards ---------------- */
  function buildExhibits(container) {
    const title = document.createElement("h2");
    title.textContent = "Exhibits";
    title.style.color = "#fff";
    title.style.marginBottom = "20px";
    container.appendChild(title);

    const closeBtn = document.createElement("button");
    closeBtn.textContent = "✕";
    Object.assign(closeBtn.style, {
      position: "absolute",
      top: "20px",
      right: "30px",
      fontSize: "28px",
      color: "#fff",
      background: "transparent",
      border: "none",
      cursor: "pointer"
    });
    closeBtn.addEventListener("click", () => {
      overlay.style.display = "none";
      document.body.style.overflow = "";
    });
    container.appendChild(closeBtn);

    const exhibits = [
      { name: "Exhibit A — Modern Art", description: "Explore contemporary pieces from local artists." },
      { name: "Exhibit B — Classical", description: "A collection of classical paintings and sculptures." },
      { name: "Exhibit C — Installations", description: "Immersive installation art experiences." }
    ];

    const grid = document.createElement("div");
    Object.assign(grid.style, {
      display: "flex",
      flexWrap: "wrap",
      gap: "12px",
      justifyContent: "center",
      marginTop: "10px"
    });

    exhibits.forEach((item) => {
      const card = document.createElement("div");
      Object.assign(card.style, {
        minWidth: "220px",
        maxWidth: "260px",
        padding: "12px",
        borderRadius: "10px",
        background: "rgba(255,255,255,0.05)",
        color: "#fff",
        fontSize: "16px",
        cursor: "pointer",
        boxShadow: "0 4px 10px rgba(0,0,0,0.3)",
        transition: "0.2s all ease"
      });

      const name = document.createElement("h3");
      name.textContent = item.name;
      name.style.marginBottom = "6px";

      const desc = document.createElement("p");
      desc.textContent = item.description;
      desc.style.fontSize = "14px";
      desc.style.color = "#ccc";

      card.appendChild(name);
      card.appendChild(desc);

      card.onmouseenter = () => card.style.transform = "scale(1.05)";
      card.onmouseleave = () => card.style.transform = "scale(1)";

      card.addEventListener("click", () => alert(item.name + " clicked"));

      grid.appendChild(card);
    });

    container.appendChild(grid);
  }

  /* ---------------- Events Cards ---------------- */
function buildEvents(container) {
  const title = document.createElement("h2");
  title.textContent = "Events";
  title.style.color = "#fff";
  title.style.marginBottom = "20px";
  container.appendChild(title);

  const closeBtn = document.createElement("button");
  closeBtn.textContent = "✕";
  Object.assign(closeBtn.style, {
    position: "absolute",
    top: "20px",
    right: "30px",
    fontSize: "28px",
    color: "#fff",
    background: "transparent",
    border: "none",
    cursor: "pointer"
  });
  closeBtn.addEventListener("click", () => {
    overlay.style.display = "none";
    document.body.style.overflow = "";
  });
  container.appendChild(closeBtn);

  const events = [
    { name: "Photography Workshop", date: "10 Oct", description: "Learn photography techniques from professionals." },
    { name: "Art Talk", date: "15 Oct", description: "Insights from famous artists and curators." },
    { name: "Gallery Walk", date: "20 Oct", description: "Explore the gallery with expert guides." }
  ];

  const grid = document.createElement("div");
  Object.assign(grid.style, {
    display: "flex",
    flexWrap: "wrap",
    gap: "12px",
    justifyContent: "center",
    marginTop: "10px"
  });

  events.forEach(item => {
    const card = document.createElement("div");
    Object.assign(card.style, {
      minWidth: "220px",
      maxWidth: "260px",
      padding: "12px",
      borderRadius: "10px",
      background: "rgba(255,255,255,0.05)",
      color: "#fff",
      fontSize: "16px",
      cursor: "pointer",
      boxShadow: "0 4px 10px rgba(0,0,0,0.3)",
      transition: "0.2s all ease"
    });

    const name = document.createElement("h3");
    name.textContent = item.name;
    name.style.marginBottom = "4px";

    const date = document.createElement("p");
    date.textContent = item.date;
    date.style.fontSize = "14px";
    date.style.color = "#ccc";
    date.style.marginBottom = "6px";

    const desc = document.createElement("p");
    desc.textContent = item.description;
    desc.style.fontSize = "13px";
    desc.style.color = "#ccc";

    card.appendChild(name);
    card.appendChild(date);
    card.appendChild(desc);

    card.onmouseenter = () => card.style.transform = "scale(1.05)";
    card.onmouseleave = () => card.style.transform = "scale(1)";

    card.addEventListener("click", () => alert(item.name + " clicked"));

    grid.appendChild(card);
  });

  container.appendChild(grid);
}


  /* ---------------- Store Cards ---------------- */
function buildStore(container) {
  const title = document.createElement("h2");
  title.textContent = "Store";
  title.style.color = "#fff";
  title.style.marginBottom = "20px";
  container.appendChild(title);

  const closeBtn = document.createElement("button");
  closeBtn.textContent = "✕";
  Object.assign(closeBtn.style, {
    position: "absolute",
    top: "20px",
    right: "30px",
    fontSize: "28px",
    color: "#fff",
    background: "transparent",
    border: "none",
    cursor: "pointer"
  });
  closeBtn.addEventListener("click", () => {
    overlay.style.display = "none";
    document.body.style.overflow = "";
  });
  container.appendChild(closeBtn);

  const storeItems = [
    { name: "Poster", price: "₹250" },
    { name: "Catalog", price: "₹150" },
    { name: "Mug", price: "₹350" },
    { name: "T-shirt", price: "₹499" }
  ];

  const grid = document.createElement("div");
  Object.assign(grid.style, {
    display: "flex",
    flexWrap: "wrap",
    gap: "12px",
    justifyContent: "center",
    marginTop: "10px"
  });

  storeItems.forEach(item => {
    const card = document.createElement("div");
    Object.assign(card.style, {
      minWidth: "200px",
      maxWidth: "220px",
      padding: "12px",
      borderRadius: "10px",
      background: "rgba(255,255,255,0.05)",
      color: "#fff",
      fontSize: "16px",
      cursor: "pointer",
      boxShadow: "0 4px 10px rgba(0,0,0,0.3)",
      textAlign: "center",
      transition: "0.2s all ease"
    });

    const name = document.createElement("h3");
    name.textContent = item.name;
    name.style.marginBottom = "6px";

    const price = document.createElement("p");
    price.textContent = item.price;
    price.style.fontSize = "14px";
    price.style.color = "#ccc";

    card.appendChild(name);
    card.appendChild(price);

    card.onmouseenter = () => card.style.transform = "scale(1.05)";
    card.onmouseleave = () => card.style.transform = "scale(1)";

    card.addEventListener("click", () => alert(item.name + " clicked"));

    grid.appendChild(card);
  });

  container.appendChild(grid);
}

  /* ---------------- Contact Cards ---------------- */
function buildContact(container) {
  const title = document.createElement("h2");
  title.textContent = "Contact";
  title.style.color = "#fff";
  title.style.marginBottom = "20px";
  container.appendChild(title);

  // Close button
  const closeBtn = document.createElement("button");
  closeBtn.textContent = "✕";
  Object.assign(closeBtn.style, {
    position: "absolute",
    top: "20px",
    right: "30px",
    fontSize: "28px",
    color: "#fff",
    background: "transparent",
    border: "none",
    cursor: "pointer"
  });
  closeBtn.addEventListener("click", () => {
    overlay.style.display = "none";
    document.body.style.overflow = "";
  });
  container.appendChild(closeBtn);

  const contacts = [
    { type: "Email", value: "sanjivkumar99226@gmail.com", action: () => window.location.href = "mailto:info@titbhopal.example" },
    { type: "LinkedIn", value: "linkedin.com/in/sanjivkumar87", action: () => window.open("https://linkedin.com/in/titbhopal", "_blank") },
    { type: "Mobile", value: "+91 8787394480", action: () => window.location.href = "tel:+911234567890" }
  ];

  const grid = document.createElement("div");
  Object.assign(grid.style, {
    display: "flex",
    flexWrap: "wrap",
    gap: "12px",
    justifyContent: "center",
    marginTop: "10px"
  });

  contacts.forEach(item => {
    const card = document.createElement("div");
    Object.assign(card.style, {
      minWidth: "200px",
      maxWidth: "260px",
      padding: "12px",
      borderRadius: "10px",
      background: "rgba(255,255,255,0.05)",
      color: "#fff",
      fontSize: "16px",
      cursor: "pointer",
      boxShadow: "0 4px 10px rgba(0,0,0,0.3)",
      textAlign: "center",
      transition: "0.2s all ease"
    });

    const type = document.createElement("h3");
    type.textContent = item.type;
    type.style.marginBottom = "6px";

    const value = document.createElement("p");
    value.textContent = item.value;
    value.style.fontSize = "14px";
    value.style.color = "#ccc";

    card.appendChild(type);
    card.appendChild(value);

    card.onmouseenter = () => card.style.transform = "scale(1.05)";
    card.onmouseleave = () => card.style.transform = "scale(1)";

    // Click action
    card.addEventListener("click", item.action);

    grid.appendChild(card);
  });

  container.appendChild(grid);
}

 
/* ---------------- Feedback Form ---------------- */
function buildFeedback(container) {
  const title = document.createElement("h2");
  title.textContent = "Feedback";
  title.style.color = "#fff";
  title.style.marginBottom = "20px";
  container.appendChild(title);

  // Close button
  const closeBtn = document.createElement("button");
  closeBtn.textContent = "✕";
  Object.assign(closeBtn.style, {
    position: "absolute",
    top: "20px",
    right: "30px",
    fontSize: "28px",
    color: "#fff",
    background: "transparent",
    border: "none",
    cursor: "pointer"
  });
  closeBtn.addEventListener("click", () => {
    overlay.style.display = "none";
    document.body.style.overflow = "";
  });
  container.appendChild(closeBtn);

  // Create form container
  const form = document.createElement("form");
  Object.assign(form.style, {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
    maxWidth: "400px",
    margin: "20px auto",
    background: "rgba(255,255,255,0.05)",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.3)"
  });

  // Name input
  const nameInput = document.createElement("input");
  nameInput.type = "text";
  nameInput.placeholder = "Your Name";
  Object.assign(nameInput.style, {
    padding: "10px",
    borderRadius: "6px",
    border: "none",
    fontSize: "14px"
  });

  // Email input
  const emailInput = document.createElement("input");
  emailInput.type = "email";
  emailInput.placeholder = "Your Email";
  Object.assign(emailInput.style, {
    padding: "10px",
    borderRadius: "6px",
    border: "none",
    fontSize: "14px"
  });

  // Feedback textarea
  const feedbackInput = document.createElement("textarea");
  feedbackInput.placeholder = "Your Feedback";
  Object.assign(feedbackInput.style, {
    padding: "10px",
    borderRadius: "6px",
    border: "none",
    fontSize: "14px",
    resize: "vertical"
  });

  // Submit button
  const submitBtn = document.createElement("button");
  submitBtn.type = "submit";
  submitBtn.textContent = "Submit Feedback";
  Object.assign(submitBtn.style, {
    padding: "10px",
    borderRadius: "6px",
    border: "none",
    background: "#4caf50",
    color: "#fff",
    fontWeight: "bold",
    cursor: "pointer"
  });

  submitBtn.addEventListener("mouseenter", () => submitBtn.style.background = "#45a049");
  submitBtn.addEventListener("mouseleave", () => submitBtn.style.background = "#4caf50");

  // Form submit action
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const feedback = feedbackInput.value.trim();
    if (!name || !email || !feedback) {
      alert("Please fill all fields!");
      return;
    }
    alert(`Thank you, ${name}! Your feedback has been submitted.`);
    nameInput.value = "";
    emailInput.value = "";
    feedbackInput.value = "";
  });

  form.appendChild(nameInput);
  form.appendChild(emailInput);
  form.appendChild(feedbackInput);
  form.appendChild(submitBtn);
  container.appendChild(form);
}


/* ---------------- Social Media Links ---------------- */
const socialIcons = document.querySelectorAll(".social_media a");
const socialLinks = [
  "https://www.facebook.com/yourpage",
  "https://twitter.com/yourprofile",
  "https://www.instagram.com/yourprofile",
  "https://www.youtube.com/yourchannel"
];

socialIcons.forEach((icon, index) => {
  icon.href = socialLinks[index];
  icon.target = "_blank"; // open in new tab
});


  /* ---------------- Menu Clicks ---------------- */
  const menuLinks = document.querySelectorAll(".menu li a");
  const types = ["gallery", "shortcuts", "exhibits", "events", "store", "contact", "feedback"];

  menuLinks.forEach((link, i) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const type = types[i];
      if (type === "gallery") {
        showOverlay(buildGallery);
      } else if (type === "shortcuts") {
        showOverlay(() => buildShortcuts(overlayContent));
      } else if (type === "exhibits") {
        showOverlay(() => buildExhibits(overlayContent));
      } else if (type === "events") {
        showOverlay(() => buildEvents(overlayContent));
      } else if (type === "store") {
        showOverlay(() => buildStore(overlayContent));
      } else if (type === "contact") {
        showOverlay(() => buildContact(overlayContent));
      } else if (type === "feedback") {
        showOverlay(() => buildFeedback(overlayContent));
      } else {
        showOverlay((c) => buildListView(type.charAt(0).toUpperCase() + type.slice(1), sectionsData[type]));
      }
    });
  });
});
