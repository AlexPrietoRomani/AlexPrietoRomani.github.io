export const siteData = {
    hero: {
        kicker: { es: "Agriculture Data Science", en: "Agriculture Data Science" },
        title: "Alex Prieto Romani",
        role: { es: "Especialista en ciencia de datos agrícola · Ingeniería de IA", en: "Agriculture Data Science Specialist · AI Engineering" },
        subtitle: {
            es: "Agrónomo que lleva modelos predictivos, visión por computador y sistemas RAG del dato de campo a la decisión agronómica.",
            en: "Agronomist taking predictive models, computer vision and RAG systems from field data to agronomic decisions."
        },
        highlights: [
            { es: "Ciencia de datos en Hortifrut", en: "Data science at Hortifrut" },
            { es: "Antes en Camposol: I+D y genética", en: "Previously at Camposol: R&D and genetics" },
            { es: "Máster en Big Data · Agronomía UNALM", en: "MSc Big Data · Agronomy, UNALM" }
        ],
        cta: {
            projects: { text: { es: "Ver proyectos", en: "View projects" }, href: "#projects" },
            primary: { text: { es: "Conecta en LinkedIn", en: "Connect on LinkedIn" }, href: "https://www.linkedin.com/in/alex-prieto-romani/" },
            secondary: { text: { es: "Explora mi GitHub", en: "Explore my GitHub" }, href: "https://github.com/AlexPrietoRomani" },
            resume: { text: { es: "Ver Currículum", en: "View Resume" }, href: { es: "/docs/Alex_Prieto_Romani_CV.pdf", en: "/docs/Alex_Prieto_Romani_CV_EN.pdf" } }
        },
        image: "/images/profile/profile.jpg"
    },
    about: {
        title: { es: "Sobre Mí", en: "About Me" },
        content: {
            es: "Llevo la IA al campo. Con visión por computadora y modelos de ML/DL implemento soluciones con herramientas que los equipos ya tienen: evaluaciones más rápidas, mejor planificación de cosecha y menos trabajo manual. Empecé en mejoramiento genético, y esa base me permite entender el cultivo antes de modelarlo. Me encargo de todo el camino, desde ordenar los datos hasta desplegar en AWS y lograr que el equipo lo use. Si una solución simple funciona mejor que una compleja, elijo la simple.",
            en: "I bring AI to the field. I use computer vision and ML/DL models to build solutions with tools teams already have: faster evaluations, better harvest planning and less manual work. I started in plant breeding, which helps me understand the crop before modelling it. I cover the whole path, from organising the data to deploying on AWS and getting the team to use it. If a simple solution works better than a complex one, I choose the simple one."
        },
        focus: [
            {
                title: { es: "Agricultura de Precisión", en: "Precision Agriculture" },
                description: {
                    es: "Monitorización satelital (NDVI), integración meteorológica y uso de Deep Learning para el conteo automatizado de plantas.",
                    en: "Satellite monitoring (NDVI), meteorological integration, and Deep Learning for automated plant counting."
                },
                icon: "🛰️"
            },
            {
                title: { es: "Modelos Predictivos & Vision", en: "Predictive Models & Vision" },
                description: {
                    es: "Detección de enfermedades, conteo de fruta y estimación de rendimientos mediante Machine Learning y Visión Artificial.",
                    en: "Disease detection, fruit counting, and yield estimation through Machine Learning and Computer Vision."
                },
                icon: "👁️"
            },
            {
                title: { es: "IA Generativa & LLMs", en: "Generative AI & LLMs" },
                description: {
                    es: "Implementación de sistemas RAG, herramientas de soporte técnico y reportería inteligente impulsada por IA para el agro.",
                    en: "Implementation of RAG systems, technical support tools, and AI-powered smart reporting for agriculture."
                },
                icon: "🤖"
            }
        ]
    },
    skills: [
        {
            category: { es: "Lenguajes Principales", en: "Core Languages" },
            items: [
                { name: "Python", icon: "devicon-python-plain colored", level: 3 },
                { name: "R", icon: "devicon-r-plain colored", level: 3 },
                { name: "SQL", icon: "devicon-mysql-plain colored", level: 2 },
                { name: "Astro", icon: "devicon-astro-plain colored", level: 1 },
                { name: "Rust", icon: "devicon-rust-plain colored", level: 1 }
            ]
        },
        {
            category: { es: "Ciencia de Datos", en: "Data Science" },
            items: [
                { name: "Pandas", icon: "devicon-pandas-plain colored", level: 3 },
                { name: "NumPy", icon: "devicon-numpy-plain colored", level: 3 },
                { name: "Scikit-learn", icon: "devicon-scikitlearn-plain colored", level: 3 },
                { name: "Tidyverse", image: "/images/skills/tidyverse.png", level: 3 },
                { name: "Análisis Estadístico", icon: "devicon-r-plain colored", level: 3 }
            ]
        },
        {
            category: { es: "IA Generativa & Agentes", en: "GenAI & Agents" },
            items: [
                { name: "LangChain", image: "/images/skills/langchain.png", level: 2 },
                { name: "LangGraph", image: "/images/skills/langgraph.png", level: 2 },
                { name: "Ollama", image: "/images/skills/ollama.png", level: 2 },
                { name: "Claude Code", image: "/images/skills/claude_code.png", level: 2 },
                { name: "OpenCode", image: "/images/skills/opencode.png", level: 2 },
                { name: "Stable Diffusion", image: "/images/skills/stable_diffusion.png", level: 2 }
            ]
        },
        {
            category: { es: "MLOps & Deep Learning", en: "MLOps & Deep Learning" },
            items: [
                { name: "TensorFlow", icon: "devicon-tensorflow-original colored", level: 2 },
                { name: "PyTorch", icon: "devicon-pytorch-original colored", level: 2 },
                { name: "MLflow", icon: "devicon-python-plain", level: 2 },
                { name: "Apache Airflow", icon: "devicon-python-plain", level: 2 },
                { name: "Docker", icon: "devicon-docker-plain colored", level: 2 }
            ]
        },
        {
            category: { es: "Visualización & Apps", en: "Visualization & Apps" },
            items: [
                { name: "Streamlit", icon: "devicon-streamlit-plain colored", level: 3 },
                { name: "Power BI", image: "/images/skills/powerbi.png", level: 2 },
                { name: "Shiny", image: "/images/skills/shiny_v2.png", level: 3 },
                { name: "Tableau", image: "/images/skills/tableau.png", level: 1 },
                { name: "Plotly", image: "/images/skills/plotly.png", level: 3 }
            ]
        },
        {
            category: { es: "Backend & Web", en: "Backend & Web" },
            items: [
                { name: "Java (Spring Boot)", icon: "devicon-java-plain colored", level: 2 },
                { name: "JavaScript", icon: "devicon-javascript-plain colored", level: 2 },
                { name: "HTML5/CSS3", icon: "devicon-html5-plain colored", level: 2 },
                { name: "MongoDB", icon: "devicon-mongodb-plain colored", level: 2 }
            ]
        },
        {
            category: { es: "Geotecnología (GIS)", en: "Geotechnology (GIS)" },
            items: [
                { name: "QGIS", image: "/images/skills/qgis.png", level: 2 },
                { name: "Google Earth Engine", image: "/images/skills/gee.png", level: 2 }
            ]
        },
        {
            category: { es: "Infraestructura Cloud", en: "Cloud Infrastructure" },
            items: [
                { name: "GCP", icon: "devicon-googlecloud-plain colored", level: 1 },
                { name: "AWS (SageMaker, S3, Glue, Amplify)", icon: "devicon-amazonwebservices-plain-wordmark colored", level: 2 }
            ]
        }
    ],
    projects: [
        {name: {es: "AgroVisión: monitoreo agronómico por parcela", en: "AgroVisión: field-level crop monitoring"}, description: {es: "Une en un solo lugar NDVI satelital, clima y consultas en lenguaje natural sobre cada parcela. Sentinel-2, PostGIS, asistente RAG y FastAPI. El conteo de plantas por dron está en desarrollo.", en: "Brings satellite NDVI, weather and natural-language questions about each field into one place. Sentinel-2, PostGIS, a RAG assistant and FastAPI. Drone plant counting is in development."}, link: "https://github.com/AlexPrietoRomani/AgroVision", demo: "https://alexp97-agrovision.hf.space", image: "/images/projects/agrovision.webp", featured: true, proof: {es: "Demo en vivo · 5 índices espectrales · 5 años de serie mensual", en: "Live demo · 5 spectral indices · 5-year monthly series"}, tags: ["Sentinel-2", "PostGIS", "RAG", "FastAPI", "Docker"]},
        {name: {es: "Alucinaciones en LLMs agrícolas (TFM)", en: "Hallucinations in agricultural LLMs (thesis)"}, description: {es: "¿Un agente que se autocorrige alucina menos que un RAG simple? Mi TFM, «Estudio de la Alucinación en LLMs: Evaluación Empírica en Entornos Fitosanitarios», compara LLM directo, RAG y agente LangGraph con pruebas estadísticas.", en: "Does a self-correcting agent hallucinate less than plain RAG? My master's thesis, “A Study of Hallucination in LLMs: Empirical Evaluation in Crop Protection Settings”, compares a direct LLM, RAG and a LangGraph agent with statistical testing."}, link: "https://github.com/AlexPrietoRomani/TFM-hallucination", demo: null, image: "/images/projects/tfm_faithfulness.webp", featured: true, proof: {es: "~3.500 evaluaciones: el agente duplicó la latencia sin mejora significativa en fidelidad (media 0,70 vs 0,71)", en: "~3,500 evaluations: the agent doubled latency with no significant faithfulness gain (mean 0.70 vs 0.71)"}, tags: ["LangGraph", "RAGAS", "FactScore", "Qdrant", "Ollama"]},
        {name: {es: "Strata-Reader: PDF científico a Markdown para RAG", en: "Strata-Reader: scientific PDF to Markdown for RAG"}, description: {es: "Parser local con motor en Rust que solo envía a un modelo de visión las regiones complejas, y registra de dónde salió cada bloque.", en: "Local parser with a Rust core that sends only complex regions to a vision model and records where every block came from."}, link: "https://github.com/AlexPrietoRomani/strata-reader", demo: null, image: null, featured: true, proof: {es: "Publicado en PyPI · 100 % local · Apache-2.0", en: "Published on PyPI · 100% local · Apache-2.0"}, tags: ["Rust", "Python", "RAG", "Qwen2.5-VL", "PyPI"]},
        {name: {es: "AgriSearch: revisión sistemática para el agro", en: "AgriSearch: systematic reviews for agriculture"}, description: {es: "Busca, elimina duplicados y prioriza artículos siguiendo PRISMA 2020, con active learning en Rust y RAG sobre LLMs locales.", en: "Searches, de-duplicates and prioritises papers following PRISMA 2020, with active learning in Rust and RAG over local LLMs."}, link: "https://github.com/AlexPrietoRomani/AgriSearch", demo: null, image: null, featured: true, proof: {es: "9 bases de datos científicas integradas", en: "9 scientific databases integrated"}, tags: ["Active Learning", "RAG", "Rust", "FastAPI", "Qdrant"]},
        {name: {es: "Enfermedades en hojas de café", en: "Coffee leaf disease detection"}, description: {es: "Comparación de YOLO11 y YOLO12 ajustados: mAP50 de 0,97 en validación con el modelo más ligero (YOLO11n).", en: "Comparison of fine-tuned YOLO11 and YOLO12: 0.97 validation mAP50 with the lightest model (YOLO11n)."}, link: "https://github.com/AlexPrietoRomani/detection-diseases-coffee", demo: null, image: null, featured: false, proof: null, tags: ["YOLO", "Computer Vision"]},
        {name: {es: "project-suite: desarrollo con agentes", en: "project-suite: agentic development"}, description: {es: "Plugin publicado en npm que obliga a planificar y probar antes de aceptar código escrito por agentes de IA.", en: "Plugin published on npm that enforces planning and testing before accepting code written by AI agents."}, link: "https://github.com/AlexPrietoRomani/project-suite", demo: null, image: null, featured: false, proof: null, tags: ["Claude Code", "Python", "npm"]},
        {name: {es: "StartStats: estadística agronómica en R", en: "StartStats: agronomic statistics in R"}, description: {es: "Paquete R para ANOVA, pruebas post-hoc, no paramétricas y grupos de significancia.", en: "R package for ANOVA, post-hoc and non-parametric tests, and significance groups."}, link: "https://github.com/AlexPrietoRomani/StartStats", demo: null, image: null, featured: false, proof: null, tags: ["R", "ANOVA", "ggplot2"]},
        {name: {es: "Pronóstico de viento", en: "Wind forecasting"}, description: {es: "Aplicación para pronosticar velocidad y dirección del viento con LSTM.", en: "App that forecasts wind speed and direction with LSTM."}, link: "https://github.com/AlexPrietoRomani/app_viento", demo: "https://appviento-pronostico.streamlit.app/", image: null, featured: false, proof: null, tags: ["LSTM", "Streamlit"]},
        {name: {es: "DengAI: predicción de brotes", en: "DengAI: outbreak prediction"}, description: {es: "Predicción de casos de dengue con clima y series históricas para la competencia DengAI.", en: "Dengue case prediction from climate and historical series for the DengAI competition."}, link: "https://github.com/AlexPrietoRomani/DengAI-Predicting-Disease-Spread", demo: null, image: null, featured: false, proof: null, tags: ["Scikit-learn", "Pandas"]},
        {name: {es: "Nutri-Fit: nutrición y entrenamiento", en: "Nutri-Fit: nutrition and training"}, description: {es: "Plataforma web y móvil con diario nutricional por cámara y varios proveedores de IA.", en: "Web and mobile platform with a camera-based food diary and multiple AI providers."}, link: "https://github.com/AlexPrietoRomani/nutri-fit", demo: null, image: null, featured: false, proof: null, tags: ["Flutter", "FastAPI", "Supabase"]},
        {name: {es: "BioRender: captura de movimiento 3D", en: "BioRender: 3D motion capture"}, description: {es: "Estimación de pose local sincronizada con un modelo 3D en el navegador.", en: "Local pose estimation synchronised with a 3D model in the browser."}, link: "https://github.com/AlexPrietoRomani/BioRender", demo: null, image: null, featured: false, proof: null, tags: ["MediaPipe", "Rust", "WebGL"]},
        {name: {es: "Generación y clasificación de imágenes", en: "Image generation and classification"}, description: {es: "Modelos de difusión locales y clasificación con modelos preentrenados.", en: "Local diffusion models and classification with pre-trained models."}, link: "https://github.com/AlexPrietoRomani/Generacion-Clasificacion-Imagenes-Streamlit", demo: null, image: null, featured: false, proof: null, tags: ["Stable Diffusion", "Streamlit"]},
    ],
    talks: {
        title: { es: "Charlas y talleres", en: "Talks and workshops" },
        items: [
            {title: {es: "Aplicación de SDD en proyectos reales", en: "Spec-driven development in real projects"}, event: "Taller SDD", date: "2026-11", href: "https://alexprietoromani.github.io/charlas/2026-sdd-proyectos-reales/"},
            {title: {es: "¿Puede la IA predecir el futuro? Casos de forecasting real", en: "Can AI predict the future? Real forecasting cases"}, event: "Iquitos Data Fest 2026", date: "2026-10", href: "https://alexprietoromani.github.io/charlas/2026-forecasting-ia/"},
            {title: {es: "Falsa alarma o amenaza real: el dilema detrás de cada dato", en: "False alarm or real threat: the dilemma behind every data point"}, event: "Storytelling con Datos · Valle del Elqui", date: "2026-07", href: "https://alexprietoromani.github.io/charlas/2026-falsa-alarma/"},
        ]
    },
    contact: {
        email: "alexprieto1997@gmail.com",
        linkedin: "linkedin.com/in/alex-prieto-romani/",
        linkedinUrl: "https://www.linkedin.com/in/alex-prieto-romani/",
        github: "github.com/AlexPrietoRomani",
        githubUrl: "https://github.com/AlexPrietoRomani"
    },
    cv: {
        path: { es: "/docs/Alex_Prieto_Romani_CV.pdf", en: "/docs/Alex_Prieto_Romani_CV_EN.pdf" },
        buttonText: { es: "Descargar CV", en: "Download CV" },
        title: { es: "Descarga mi CV", en: "Download my CV" },
        subtitle: {
            es: "Obtén una copia actualizada de mi experiencia profesional y logros.",
            en: "Get an updated copy of my professional experience and achievements."
        }
    },
    courses: {
        title: { es: "Cursos disponibles", en: "Available Courses" },
        intro: {
            es: "Selecciona un curso para explorar las partes y sesiones disponibles.",
            en: "Select a course to explore the available parts and sessions."
        },
        mainButton: {
            text: { es: "Ingresar a cursos (Plataforma)", en: "Enter Courses (Platform)" },
            href: "https://alex-prieto-00.shinyapps.io/Curso_disennos_experimentales/",
            icon: "🎓"
        },
        cards: [
            {
                kicker: { es: "Curso especializado", en: "Specialized Course" },
                title: { es: "Diseños estadísticos V2", en: "Statistical Designs V2" },
                meta: { es: "2 partes · 9 sesiones", en: "2 parts · 9 sessions" },
                image: "/images/courses/disenos_estadisticos_v2.webp",
                href: "https://alex-prieto-00.shinyapps.io/Curso_disennos_experimentales/"
            },
            {
                kicker: { es: "Curso especializado (IA)", en: "Specialized Course (AI)" },
                title: { es: "Diseños estadísticos V3", en: "Statistical Designs V3" },
                meta: { es: "3 partes · 9 sesiones", en: "3 parts · 9 sessions" },
                image: "/images/courses/disenos_estadisticos_v3.webp",
                href: "https://alex-prieto-00.shinyapps.io/Curso_disennos_experimentales/"
            }
        ]
    },
    experience: [
        {
            year: { es: "Julio 2025 - Presente", en: "July 2025 - Present" },
            title: { es: "Agriculture Data Science", en: "Agriculture Data Science" },
            company: { es: "Hortifrut S.A. – La Libertad, Perú", en: "Hortifrut S.A. – La Libertad, Peru" },
            description: {
                es: "Desarrollo soluciones de ciencia de datos e IA que convierten datos de campo en decisiones agronómicas.\n• Reduje de forma considerable el tiempo de las evaluaciones de campo con visión por computadora, usando los celulares que los equipos ya tienen.\n• Desarrollo modelos para detectar y contar bayas, estimar su diámetro y segmentar estadios fenológicos con fotos de campo, celular y dron.\n• Despliego estas soluciones en AWS y valido la calidad de las mediciones.\n• Construyo modelos de pronóstico de producción con rangos de incertidumbre para planificar cosecha y logística.\n• Proyecto escenarios de cosecha según clima y manejo, y apoyo la planificación varietal.\n• Desarrollo herramientas agroclimáticas para comparar zonas y evaluar su idoneidad, en apoyo a producción, exploración y genética.\n• Automatizo reportes de riesgo climático con LLMs y reglas de validación.\n• Construyo pipelines de datos en R, Python y AWS, con pruebas de calidad.\n• Impulso el gobierno de datos: documentación y estandarización de la captura en campo.\n• Desarrollo software con agentes de IA y acompaño al equipo en su adopción.",
                en: "I build data science and AI solutions that turn field data into agronomic decisions.\n• Significantly cut field evaluation time with computer vision, using the phones teams already have.\n• Develop models that detect and count berries, estimate their diameter and segment phenological stages from field, phone and drone photos.\n• Deploy these solutions on AWS and validate measurement quality.\n• Build production forecasting models with uncertainty ranges to plan harvest and logistics.\n• Project harvest scenarios by climate and crop management, and support variety planning.\n• Develop agroclimatic tools to compare growing areas and assess suitability, supporting production, exploration and genetics.\n• Automate climate-risk reporting with LLMs and validation rules.\n• Build data pipelines in R, Python and AWS, with quality tests.\n• Drive data governance: documentation and standardised field data capture.\n• Develop software with AI agents and support the team in adopting them."
            }
        },
        {
            year: { es: "Sep. 2024 – Junio 2025", en: "Sep. 2024 – June 2025" },
            title: { es: "Data Science I+D", en: "R&D Data Science" },
            company: { es: "CAMPOSOL S.A. – La Libertad, Perú", en: "CAMPOSOL S.A. – La Libertad, Peru" },
            description: {
                es: "Desarrollo e implementación de modelos predictivos supervisados (Regresión, Random Forest, XGBoost) y no supervisados (clustering) para identificar insights y optimizar decisiones estratégicas. Creación y mantenimiento de dashboards interactivos en Power BI y Shiny. Ejecución de procesos ETL con Python y SQL. Participación activa en experimentación estadística (test de hipótesis, ANOVA).",
                en: "Development and implementation of supervised predictive models (Regression, Random Forest, XGBoost) and unsupervised (clustering) to identify insights and optimize strategic decisions. Creation and maintenance of interactive dashboards in Power BI and Shiny. Execution of ETL processes with Python and SQL. Active participation in statistical experimentation (hypothesis testing, ANOVA)."
            }
        },
        {
            year: { es: "Ago. 2023 – Ago. 2024", en: "Aug. 2023 – Aug. 2024" },
            title: { es: "Investigador de Mejoramiento Genético", en: "Genetic Improvement Researcher" },
            company: { es: "CAMPOSOL S.A. – La Libertad, Perú", en: "CAMPOSOL S.A. – La Libertad, Peru" },
            description: {
                es: "Automatización del flujo de trabajo ETL mediante scripts de Python para garantizar la integridad y consistencia de datos. Implementación y mantenimiento de dashboards de Power BI para monitoreo y visualización eficiente de resultados comerciales y operativos. Realización de análisis estadísticos avanzados para identificación de insights y optimización de recursos en proyectos específicos.",
                en: "Automation of ETL workflow through Python scripts to ensure data integrity and consistency. Implementation and maintenance of Power BI dashboards for efficient monitoring and visualization of commercial and operational results. Execution of advanced statistical analysis to identify insights and optimize resources in specific projects."
            }
        }
    ],
    education: [
        {
            year: { es: "Enero de 2024 - Abril de 2025", en: "January 2024 - April 2025" },
            title: { es: "Máster Universitario en Big Data y Ciencia de Datos", en: "Master's in Big Data and Data Science" },
            company: { es: "VIU - Universidad Internacional de Valencia", en: "VIU - International University of Valencia" },
            description: {
                es: "Enfoque en procesamiento de grandes volúmenes de datos (Data Processing), arquitecturas cloud y aprendizaje automático avanzado.",
                en: "Focus on large-scale data processing, cloud architectures, and advanced machine learning."
            }
        },
        {
            year: { es: "2024", en: "2024" },
            title: { es: "Especialización en Machine Learning Engineering", en: "ML Engineering Specialization" },
            company: { es: "DMC Perú", en: "DMC Perú" },
            description: {
                es: "Profundización en despliegue de modelos, MLOps y escalabilidad de sistemas de inteligencia artificial.",
                en: "Deep dive into model deployment, MLOps, and artificial intelligence systems scalability."
            }
        },
        {
            year: { es: "Enero de 2015 - Diciembre de 2020", en: "January 2015 - December 2020" },
            title: { es: "Bachiller en Ciencias, Agronomía", en: "BSc in Agronomy" },
            company: { es: "Universidad Nacional Agraria La Molina", en: "National Agrarian University La Molina" },
            description: {
                es: "Formación sólida en ciencias agrarias, gestión de recursos naturales y producción vegetal sostenible.",
                en: "Solid background in agricultural sciences, natural resource management, and sustainable plant production."
            }
        }
    ]
};
