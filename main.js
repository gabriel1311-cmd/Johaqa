// ====== MENÚ MÓVIL ======
document.getElementById("mobile-menu-button").addEventListener("click", () => {
  document.getElementById("mobile-menu").classList.toggle("hidden");
});

// ====== CAMBIO DE ENLACES ACTIVOS EN NAVEGACIÓN ======
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {
  let current = "";
  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 100;
    if (scrollY >= sectionTop) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href") === `#${current}`) {
      link.classList.add("active");
    }
  });
});

// ====== ROL DEL TESTER ======
const roleDescriptions = {
  po: "🤝 El tester colabora con el Product Owner para clarificar criterios de aceptación y asegurar que las historias de usuario sean verificables.",
  sm: "🧭 Junto al Scrum Master, el tester contribuye a eliminar impedimentos y fomenta la mejora continua en las retrospectivas.",
  devs: "💻 Trabaja con los desarrolladores desde el inicio, ayudando a definir casos de prueba, revisar código y automatizar validaciones.",
  stakeholders: "📢 Aporta información sobre la calidad y riesgos del producto a los stakeholders, asegurando transparencia en el progreso.",
};

const roleInfo = document.getElementById("role-info");
const roleButtons = document.querySelectorAll(".role-btn");

roleButtons.forEach((btn) => {
  btn.addEventListener("mouseenter", () => {
    const role = btn.dataset.role;
    roleInfo.innerHTML = `<p class="text-teal-800 font-medium">${roleDescriptions[role]}</p>`;
  });

  btn.addEventListener("mouseleave", () => {
    roleInfo.innerHTML = `<p class="text-teal-800 italic">Pasa el cursor sobre un rol para ver la dinámica de colaboración.</p>`;
  });
});

// ====== TARJETAS DE MENTALIDAD ÁGIL ======
const mindsetData = [
  {
    title: "Colaboración",
    desc: "El tester trabaja junto al equipo, no de forma aislada. Comparte conocimiento y fomenta la comunicación constante.",
  },
  {
    title: "Prevención sobre detección",
    desc: "Se enfoca en evitar defectos antes de que ocurran, participando en refinamientos y diseño temprano.",
  },
  {
    title: "Aprendizaje continuo",
    desc: "Busca mejorar sus habilidades, herramientas y procesos con cada sprint.",
  },
  {
    title: "Valor para el usuario",
    desc: "Evalúa la calidad con base en la experiencia del usuario final, no solo en la ausencia de bugs.",
  },
  {
    title: "Automatización inteligente",
    desc: "Usa la automatización donde realmente agrega valor, manteniendo siempre la exploración manual.",
  },
  {
    title: "Adaptabilidad",
    desc: "Se ajusta a cambios de requerimientos con flexibilidad, entendiendo que el cambio es parte del proceso ágil.",
  },
];

const mindsetContainer = document.getElementById("mindset-cards");

mindsetData.forEach((m) => {
  const card = document.createElement("div");
  card.className =
    "card bg-white p-6 rounded-lg shadow-sm hover:shadow-lg transition-all cursor-pointer";
  card.innerHTML = `
    <h3 class="text-xl font-semibold text-gray-800 mb-2">${m.title}</h3>
    <p class="text-gray-600 hidden">${m.desc}</p>
  `;
  card.addEventListener("click", () => {
    const p = card.querySelector("p");
    p.classList.toggle("hidden");
  });
  mindsetContainer.appendChild(card);
});

// ====== GRÁFICO DE MÉTRICAS ======
const ctx = document.getElementById("metricsChart").getContext("2d");
new Chart(ctx, {
  type: "radar",
  data: {
    labels: [
      "Defectos Detectados Temprano",
      "Cobertura de Pruebas",
      "Velocidad de Ejecución",
      "Participación del Tester",
      "Feedback del Usuario",
      "Automatización Efectiva",
    ],
    datasets: [
      {
        label: "Equipo Ideal Ágil",
        data: [90, 85, 80, 95, 88, 80],
        fill: true,
        borderColor: "#0d9488",
        backgroundColor: "rgba(13, 148, 136, 0.3)",
        pointBackgroundColor: "#0d9488",
      },
      {
        label: "Equipo Actual",
        data: [70, 65, 60, 75, 70, 55],
        fill: true,
        borderColor: "#64748b",
        backgroundColor: "rgba(100, 116, 139, 0.3)",
        pointBackgroundColor: "#64748b",
      },
    ],
  },
  options: {
    scales: {
      r: {
        beginAtZero: true,
        max: 100,
        ticks: { stepSize: 20 },
      },
    },
  },
});
