/* ---------- 1. Phone menu: open and close ---------- */
const menuButton = document.querySelector(".menu-button");
const menu = document.querySelector("#menu");

menuButton.addEventListener("click", () => {
  const isOpen = menu.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", isOpen);
  menuButton.textContent = isOpen ? "Close" : "Menu";
});

/* ---------- 2. Services page: show one list at a time ---------- */
const switchBox = document.querySelector(".switch");

if (switchBox) {
  const buttons = switchBox.querySelectorAll("button");
  const groups = document.querySelectorAll(".service-group");

  const showGroup = (id) => {
    groups.forEach((group) => { group.hidden = group.id !== id; });
    buttons.forEach((button) => {
      button.setAttribute("aria-pressed", button.dataset.show === id);
    });
  };

  buttons.forEach((button) => {
    button.addEventListener("click", () => showGroup(button.dataset.show));
  });

  // Links such as services.html#super-stockist open the right list.
  const openFromLink = () => {
    const id = location.hash.slice(1);
    showGroup(id === "super-stockist" ? id : "wholesale");
  };

  switchBox.hidden = false;
  openFromLink();
  window.addEventListener("hashchange", openFromLink);
}

/* ---------- 3. Companies page: search the list ---------- */
const search = document.querySelector("#company-search");

if (search) {
  const companies = document.querySelectorAll("#company-list li");
  const noMatch = document.querySelector("#no-match");

  search.addEventListener("input", () => {
    const typed = search.value.trim().toLowerCase();
    let found = 0;

    companies.forEach((company) => {
      const matches = company.textContent.toLowerCase().includes(typed);
      company.hidden = !matches;
      if (matches) found += 1;
    });

    noMatch.hidden = found > 0;
  });
}

/* ---------- 4. Contact page: check the form, then open an email ----------
   GitHub Pages cannot receive form data, so the form writes an email
   for the visitor to send. */
const form = document.querySelector("#enquiry-form");

if (form) {
  const setError = (field, hasError) => {
    field.setAttribute("aria-invalid", hasError);
    field.setAttribute("aria-describedby", `${field.id}-error`);
    document.querySelector(`#${field.id}-error`).hidden = !hasError;
  };

  const isWrong = (field) => {
    if (field.id === "phone") {
      const digits = field.value.replace(/\D/g, "").replace(/^(91|0)(?=\d{10}$)/, "");
      return !/^[6-9]\d{9}$/.test(digits);
    }
    return field.value.trim() === "";
  };

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const required = [...form.querySelectorAll("[required]")];
    required.forEach((field) => setError(field, isWrong(field)));

    const firstWrong = required.find(isWrong);
    if (firstWrong) {
      firstWrong.focus();
      return;
    }

    const data = new FormData(form);
    const subject = `Website enquiry from ${data.get("firm")}`;
    const body = [
      `Name: ${data.get("name")}`,
      `Firm: ${data.get("firm")}`,
      `Mobile: ${data.get("phone")}`,
      `Type: ${data.get("type")}`,
      "",
      data.get("message"),
    ].join("\n");

    window.location.href =
      `mailto:info@maloopharma.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    document.querySelector("#form-status").textContent =
      "Your email app should now be open. If it isn't, call us on 93016 11111.";
  });
}
