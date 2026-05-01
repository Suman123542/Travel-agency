(() => {
  const form = document.getElementById("contact-form");
  const toast = document.getElementById("form-toast");

  if (!form) return;

  const subjectInput = form.querySelector('input[name="subject"]');
  const dateInput = form.querySelector('input[name="date"]');

  const getErrorEl = (name) => form.querySelector(`[data-error-for="${name}"]`);

  const setError = (name, message) => {
    const el = getErrorEl(name);
    if (!el) return;
    el.textContent = message || "";
  };

  const clearErrors = () => {
    ["name", "email", "phone", "date", "travellers", "subject", "message", "consent"].forEach((key) => setError(key, ""));
  };

  const isValidEmail = (value) => /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(String(value || "").trim());
  const isValidPhone = (value) => {
    const v = String(value || "").trim();
    if (!v) return true;
    return /^[+0-9()\\-\\s]{7,20}$/.test(v);
  };

  const todayISO = () => {
    const d = new Date();
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, "0");
    const dd = String(d.getDate()).padStart(2, "0");
    return `${yyyy}-${mm}-${dd}`;
  };

  if (dateInput) {
    dateInput.min = todayISO();
  }

  const loadSubjectFromUrl = () => {
    try {
      const url = new URL(window.location.href);
      const subject = url.searchParams.get("subject");
      if (subjectInput && subject) subjectInput.value = subject;
    } catch {
      // ignore
    }
  };

  loadSubjectFromUrl();

  const saveEnquiry = (payload) => {
    const key = "travelpoint_enquiries";
    const existing = JSON.parse(localStorage.getItem(key) || "[]");
    existing.unshift(payload);
    localStorage.setItem(key, JSON.stringify(existing.slice(0, 20)));
  };

  const showToast = () => {
    if (!toast) return;
    toast.hidden = false;
    toast.scrollIntoView({ behavior: "smooth", block: "nearest" });
    window.setTimeout(() => {
      toast.hidden = true;
    }, 4500);
  };

  form.addEventListener("reset", () => {
    clearErrors();
    if (toast) toast.hidden = true;
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    clearErrors();

    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const phone = String(data.get("phone") || "").trim();
    const date = String(data.get("date") || "").trim();
    const travellers = Number(data.get("travellers") || 0);
    const topic = String(data.get("topic") || "package");
    const subject = String(data.get("subject") || "").trim();
    const message = String(data.get("message") || "").trim();
    const consent = Boolean(data.get("consent"));

    let ok = true;

    if (name.length < 2) {
      setError("name", "Please enter your full name.");
      ok = false;
    }

    if (!isValidEmail(email)) {
      setError("email", "Please enter a valid email address.");
      ok = false;
    }

    if (!isValidPhone(phone)) {
      setError("phone", "Please enter a valid phone number (or leave blank).");
      ok = false;
    }

    if (!date) {
      setError("date", "Please select a travel date.");
      ok = false;
    } else if (date < todayISO()) {
      setError("date", "Travel date cannot be in the past.");
      ok = false;
    }

    if (!Number.isFinite(travellers) || travellers < 1) {
      setError("travellers", "Travellers must be at least 1.");
      ok = false;
    }

    if (subject.length < 3) {
      setError("subject", "Please enter a destination or package name.");
      ok = false;
    }

    if (message.length < 10) {
      setError("message", "Please enter a message (min 10 characters).");
      ok = false;
    }

    if (!consent) {
      setError("consent", "Consent is required to submit this form.");
      ok = false;
    }

    if (!ok) return;

    saveEnquiry({
      id: crypto?.randomUUID ? crypto.randomUUID() : String(Date.now()),
      createdAt: new Date().toISOString(),
      name,
      email,
      phone,
      date,
      travellers,
      topic,
      subject,
      message,
    });

    form.reset();
    loadSubjectFromUrl();
    showToast();
  });
})();
