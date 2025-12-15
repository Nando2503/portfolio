const translations = {
    pt: {

        navAbout: "Sobre",
        navProjects: "Projetos",
        navContact: "Contato",
        aboutTitle: "Sobre mim",
        aboutText: "Sou desenvolvedor de software com foco em .NET, C#, JavaScript e TypeScript, trabalhando com APIs modernas, aplicações web e interfaces bem estruturadas. Tenho interesse especial em escrever código limpo, compreensível e sustentável, buscando sempre boas práticas, arquitetura sólida e soluções simples para problemas complexos.\n\nAntes de migrar para a tecnologia, construí minha carreira no ambiente da gastronomia profissional, onde aprendi disciplina, atenção aos detalhes, trabalho sob pressão e responsabilidade com resultados. Essa experiência moldou minha forma de pensar e hoje se reflete diretamente na maneira como abordo o desenvolvimento de software.\n\nA transição para a programação foi um desafio consciente e gradual, movido pela curiosidade, pela vontade de aprender continuamente e pelo desejo de construir soluções que tenham impacto real. Atualmente, sigo aprofundando meus estudos e projetos, unindo consistência técnica, aprendizado constante e compromisso com qualidade.",


        projectsTitle: "Projetos",
        card1Title: "API REST Completa",
        card1Text: "API RESTful completa com autenticação, validação, persistência de dados e boas práticas de arquitetura.",
        card2Title: "Consumo de API com React",
        card2Text: "Aplicação React para consumo de API REST, com foco em integração frontend-backend, organização de estado e componentização.",
        card3Title: "Sistema MVC Completo",
        card3Text: "Sistema web completo utilizando arquitetura MVC, com camadas bem definidas, regras de negócio, autenticação e persistência de dados.",
        card4Title: "E-commerce com Microsserviços",
        card4Text: "utilizando serviços independentes para produtos e autenticação, carrinho e descontos com foco em escalabilidade e arquitetura distribuída.",

        contactTitle: "Contato",
        contactText: "Sinta-se à vontade para entrar em contato comigo pelas redes sociais, e-mail ou telefone (disponível no currículo) para trabalhos independentes, projetos, parcerias de longo prazo ou consultorias.",
        downloadCv: "Baixe meu currículo",

        footer: "© 2025 Nandosss",

        copiedPopUp: "Copiado!",

        langBtn: "EN / PT"
    },

    en: {

        navAbout: "About",
        navProjects: "Projects",
        navContact: "Contact",
        aboutTitle: "About me",
        aboutText: "I am a software developer focused on .NET, C#, JavaScript, and TypeScript, working with modern APIs, web applications, and well-structured user interfaces. I value clean, readable, and maintainable code, aiming for solid architecture, best practices, and simple solutions to complex problems. Before transitioning into technology, I built my professional background in the culinary industry, where I developed discipline, attention to detail, resilience under pressure, and a strong sense of responsibility for results. These skills naturally carried over into the way I approach software development. Moving into programming was a deliberate and challenging journey, driven by curiosity, continuous learning, and the desire to create meaningful solutions. Today, I remain focused on growing technically through consistent study and hands-on projects, always prioritizing quality and long-term thinking.",

        projectsTitle: "Projects",
        card1Title: "Complete REST API",
        card1Text: "Complete RESTful API with authentication, data validation, persistence, and architecture best practices.",
        card2Title: "React API Consumer",
        card2Text: "React application that consumes a REST API, focusing on frontend-backend integration, state management, and component-based architecture.",
        card3Title: "Complete MVC System",
        card3Text: "Complete web system built using the MVC architecture, with well-defined layers, business rules, authentication, and data persistence.",
        card4Title: "E-commerce with Microservices",
        card4Text: "E-commerce application built with microservices, using independent services for products, authentication, shopping cart and discounts focused on scalability and distributed architecture.",

        contactTitle: "Contact",
        contactText: "Feel free to reach out via social media, email, or phone (available in the resume) for freelance work, projects, long-term collaborations, or consulting.",
        downloadCv: "Download my résumé",

        footer: "© 2025 Nandosss",
        copiedPopUp: "Copied!",

        langBtn: "PT / EN"
    }
};


// aplica a tradução
function applyTranslation(lang) {
    const elements = document.querySelectorAll("[data-i18n]");

    elements.forEach(el => {
        const key = el.getAttribute("data-i18n");
        el.textContent = translations[lang][key];
    });

    // Atualiza o botão
    document.getElementById("langBtn").textContent = translations[lang].langBtn;

    //botão de download
    updateCvLink(lang);
}



// idioma salvo ou define PT
let currentLang = localStorage.getItem("lang") || "pt";
applyTranslation(currentLang);



// Evento do botão de idioma
document.getElementById("langBtn").addEventListener("click", () => {
    currentLang = currentLang === "pt" ? "en" : "pt";
    localStorage.setItem("lang", currentLang);
    applyTranslation(currentLang);
});

document.getElementById("copy-email").addEventListener("click", () => {
  const email = "nandobenevides2520@gmail.com";
  const popup = document.getElementById("copy-popup");

  navigator.clipboard.writeText(email).then(() => {
    popup.classList.add("show");

    setTimeout(() => {
      popup.classList.remove("show");
    }, 1500);
  });
});

function updateCvLink(lang) {
  const cvLink = document.getElementById("cv-download");

  if (!cvLink) return;

  if (lang === "pt") {
    cvLink.href = "assets/curriculo_dev_fernando_PT.pdf";
    cvLink.setAttribute("download", "curriculo_dev_fernando_PT.pdf");
  } else {
    cvLink.href = "assets/resume_dev_fernando_EN.pdf";
    cvLink.setAttribute("download", "resume_dev_fernando_EN.pdf");
  }
}
