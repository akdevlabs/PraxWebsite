
// Firebase imports
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-analytics.js";

import {
    getAuth,
    createUserWithEmailAndPassword,
    updateProfile,
    signInWithEmailAndPassword,
    onAuthStateChanged,
    EmailAuthProvider,
    reauthenticateWithCredential,
    updatePassword,
    signOut
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

import {
    getFirestore,
    doc,
    getDoc,
    getDocs,
    updateDoc,
    arrayUnion,
    collection,
    runTransaction,
    setDoc,
    serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

import {
    ref,
    listAll,
    getBytes,
    getMetadata,
    getStorage,
    uploadBytes,
    getDownloadURL
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-storage.js";


// Firebase config
const firebaseConfig = {
    apiKey: "AIzaSyBnJFqgjwh1xWBOgDC1K7gNWqj1r_Owju0",
    authDomain: "save-a76e9.firebaseapp.com",
    projectId: "save-a76e9",
    storageBucket: "save-a76e9.firebasestorage.app",
    messagingSenderId: "519860252189",
    appId: "1:519860252189:web:62ddfd2c3caad1afb460f4",
    measurementId: "G-10DKR3Y58Y"
};


// Initialize Firebase FIRST
const app = initializeApp(firebaseConfig);

// Initialize Firebase services AFTER app
const analytics = getAnalytics(app);
const auth = getAuth(app);
const db = getFirestore(app);


// =====================================
// REUSABLE TEXT RENDER FUNCTION
// =====================================

function RenderText(Container, Text, Class = "") {

    const Element = typeof Container === "string"
        ? document.querySelector(Container)
        : Container;

    if (!Element) {
        console.warn("RenderText: Container not found.");
        return;
    }

    const TextElement = document.createElement("span");

    TextElement.textContent = Text ?? "";

    if (Class) {
        TextElement.className = Class;
    }

    Element.appendChild(TextElement);

    return TextElement;
}
// =====================================
// RENDER PLAN FEATURES
// =====================================

function RenderList(Features, ContainerId) {

    const Container = document.getElementById(ContainerId);

    if (!Container) return;

    // Clear previous content
    Container.innerHTML = "";

    // Validate features
    if (!Array.isArray(Features) || Features.length === 0) {

        Container.innerHTML = `
            <p class="features-empty">
                Características no disponibles.
            </p>
        `;

        return;
    }

    // Render each feature
    Features.forEach(Feature => {

        const FeatureItem = document.createElement("div");

        FeatureItem.className = "pricing-feature";

        FeatureItem.innerHTML = `
            <span class="feature-check">
                <i class="fa-solid fa-check"></i>
            </span>

            <span class="feature-text"></span>
        `;

        // Safely insert Firebase text
        FeatureItem.querySelector(".feature-text").textContent = Feature;

        Container.appendChild(FeatureItem);

    });

}


async function applyLogos() {
    try {
        const docRef = doc(db, "Prax", "Logos"); // Ensure db and transferredInfo are initialized
        const docSnap = await getDoc(docRef);
    
        if (docSnap.exists()) {
          const documentData = docSnap.data();
          return documentData; // Return the document data
        } else {
          console.error("No such document!");
          return null;
        }
    } catch (error) {
        console.error("Error fetching document:", error);
        return null;
    }
}
applyLogos().then((data) => {  

        function renderLogo(containerId, imageSrc = "prax-logo.png") {
            const container = document.getElementById(containerId);

            if (!container) {
                console.warn(`Element with id="${containerId}" was not found.`);
                return;
            }

            const img = document.createElement("img");
            img.src = imageSrc;
            img.alt = "PRAX.";
            img.className = "prax-logo";

            container.replaceChildren(img);
        }
        function RenderFavicon(IconPath) {

            let Favicon = document.querySelector("link[rel~='icon']");

            if (!Favicon) {
                Favicon = document.createElement("link");
                Favicon.rel = "shortcut icon";
                document.head.appendChild(Favicon);
            }

            Favicon.href = IconPath;
        }

RenderFavicon("Images/Cbicon.png");
        renderLogo("BrandMark", data.Sites.Full);
        renderLogo("MobileBrandMark", data.Sites.FullLight);
        renderLogo("B_logo", data.Sites.FullLight);
    
});
    



async function Pricing() {
    try {
        const docRef = doc(db, "Prax", "Pricing"); // Ensure db and transferredInfo are initialized
        const docSnap = await getDoc(docRef);
    
        if (docSnap.exists()) {
          const documentData = docSnap.data();
          return documentData; // Return the document data
        } else {
          console.error("No such document!");
          return null;
        }
    } catch (error) {
        console.error("Error fetching document:", error);
        return null;
    }
}
Pricing().then((data) => {  
    console.log(data)
    const micro = data.Website.Micro.Es

    const Regular = data.Website.Regular.Es

    const Enterprise = data.Website.Enterprise.Es



    function microContent(){
        RenderText("#PN1", micro.Type);
        RenderText("#PCH1", micro.Type);

        RenderText("#Cost1", micro.StartCost);
        RenderText("#Coin1", micro.Coin);


        RenderText("#CostM1", micro.Amount);
        RenderText("#CoinM1", micro.Coin);

        RenderList(micro.Features, "PF1");

        RenderText("#PB1", "Elegir"+" "+micro.Type);
    }

    function pymeContent(){
        RenderText("#PN2", Regular.Type);
        RenderText("#PCH2", Regular.Type);

        RenderText("#Cost2", Regular.StartCost);
        RenderText("#Coin2", Regular.Coin);


        RenderText("#CostM2", Regular.Amount);
        RenderText("#CoinM2", Regular.Coin);

        RenderList(Regular.Features, "PF2");

        RenderText("#PB2", "Elegir"+" "+Regular.Type);
    }

    function EnterpriseContent(){
        RenderText("#PN3", Enterprise.Type);
        RenderText("#PCH3", Enterprise.Type);

        RenderText("#Cost3", Enterprise.StartCost);
        RenderText("#Coin3", Enterprise.Coin);


        RenderText("#CostM3", Enterprise.Amount);
        RenderText("#CoinM3", Enterprise.Coin);

        RenderList(Enterprise.Features, "PF3");

        RenderText("#PB3", "Elegir"+" "+Enterprise.Type);
    }






(() => {
    "use strict";

    // =================================================
    // 1. PLAN QUESTIONS
    // =================================================

    const PlanQuestions = {

        Micro: [
            {
                title: "Tu negocio",
                questions: [
                    {
                        id: "BusinessName",
                        label: "¿Cómo se llama tu negocio?",
                        type: "text",
                        required: true
                    },
                    {
                        id: "BusinessType",
                        label: "¿A qué se dedica tu negocio?",
                        type: "text",
                        required: true
                    },
                    {
                        id: "MainService",
                        label: "¿Qué productos o servicios ofreces?",
                        type: "textarea",
                        required: true
                    }
                ]
            },
            {
                title: "Tu proyecto",
                questions: [
                    {
                        id: "WebsiteGoal",
                        label: "¿Qué te gustaría lograr con tu sitio web?",
                        type: "select",
                        options: [
                            "Dar a conocer mi negocio",
                            "Conseguir más clientes",
                            "Mostrar mis productos o servicios",
                            "Recibir consultas por WhatsApp"
                        ],
                        required: true
                    },
                    {
                        id: "HasWebsite",
                        label: "¿Actualmente tienes un sitio web?",
                        type: "select",
                        options: ["Sí", "No"],
                        required: true
                    },
                    {
                        id: "HasLogo",
                        label: "¿Ya tienes un logotipo para tu negocio?",
                        type: "select",
                        options: ["Sí", "No"],
                        required: true
                    }
                ]
            },
            {
                title: "Información de contacto",
                questions: [
                    {
                        id: "ContactName",
                        label: "¿Cuál es tu nombre?",
                        type: "text",
                        required: true
                    },
                    {
                        id: "ContactEmail",
                        label: "¿Cuál es tu correo electrónico?",
                        type: "email",
                        required: true
                    },
                    {
                        id: "ContactPhone",
                        label: "¿Cuál es tu teléfono o WhatsApp?",
                        type: "tel",
                        required: true
                    }
                ]
            }
        ],

        PYME: [
            {
                title: "Tu empresa",
                questions: [
                    {
                        id: "BusinessName",
                        label: "¿Cuál es el nombre de tu empresa?",
                        type: "text",
                        required: true
                    },
                    {
                        id: "BusinessType",
                        label: "¿A qué sector o industria pertenece tu empresa?",
                        type: "text",
                        required: true
                    },
                    {
                        id: "BusinessDescription",
                        label: "Cuéntanos brevemente sobre tu empresa.",
                        type: "textarea",
                        required: true
                    }
                ]
            },
            {
                title: "Tu proyecto",
                questions: [
                    {
                        id: "WebsiteGoal",
                        label: "¿Qué solución estás buscando?",
                        type: "select",
                        options: [
                            "Sitio web empresarial",
                            "Catálogo de productos o servicios",
                            "Plataforma para conseguir clientes",
                            "Automatización de procesos",
                            "Una solución integral"
                        ],
                        required: true
                    },
                    {
                        id: "HasWebsite",
                        label: "¿Actualmente tienes un sitio web?",
                        type: "select",
                        options: ["Sí", "No"],
                        required: true
                    },
                    {
                        id: "Integrations",
                        label: "¿Necesitas conectar tu sitio web con otras herramientas o sistemas?",
                        type: "select",
                        options: [
                            "Sí",
                            "No",
                            "No estoy seguro"
                        ],
                        required: true
                    }
                ]
            },
            {
                title: "Información de contacto",
                questions: [
                    {
                        id: "ContactName",
                        label: "¿Cuál es tu nombre?",
                        type: "text",
                        required: true
                    },
                    {
                        id: "ContactEmail",
                        label: "¿Cuál es tu correo electrónico empresarial?",
                        type: "email",
                        required: true
                    },
                    {
                        id: "ContactPhone",
                        label: "¿Cuál es tu teléfono o WhatsApp?",
                        type: "tel",
                        required: true
                    }
                ]
            }
        ],

        Enterprise: [
            {
                title: "Tu organización",
                questions: [
                    {
                        id: "BusinessName",
                        label: "¿Cuál es el nombre de tu organización?",
                        type: "text",
                        required: true
                    },
                    {
                        id: "BusinessType",
                        label: "¿A qué sector o industria pertenece?",
                        type: "text",
                        required: true
                    },
                    {
                        id: "BusinessDescription",
                        label: "Cuéntanos brevemente sobre tu organización y sus operaciones.",
                        type: "textarea",
                        required: true
                    }
                ]
            },
            {
                title: "Tu proyecto",
                questions: [
                    {
                        id: "WebsiteGoal",
                        label: "¿Qué solución necesitas desarrollar?",
                        type: "select",
                        options: [
                            "Desarrollo web empresarial",
                            "Portales y plataformas digitales",
                            "Sistemas empresariales",
                            "Integración de sistemas",
                            "Automatización empresarial",
                            "Una solución personalizada"
                        ],
                        required: true
                    },
                    {
                        id: "Integrations",
                        label: "¿Necesitas integrar sistemas o plataformas existentes?",
                        type: "select",
                        options: [
                            "Sí",
                            "No",
                            "No estoy seguro"
                        ],
                        required: true
                    },
                    {
                        id: "ProjectTimeline",
                        label: "¿Cuándo te gustaría iniciar el proyecto?",
                        type: "select",
                        options: [
                            "Lo antes posible",
                            "Dentro de 1 a 3 meses",
                            "Dentro de 3 a 6 meses",
                            "Aún no lo he definido"
                        ],
                        required: true
                    }
                ]
            },
            {
                title: "Información de contacto",
                questions: [
                    {
                        id: "ContactName",
                        label: "¿Cuál es tu nombre?",
                        type: "text",
                        required: true
                    },
                    {
                        id: "ContactEmail",
                        label: "¿Cuál es tu correo electrónico empresarial?",
                        type: "email",
                        required: true
                    },
                    {
                        id: "ContactPhone",
                        label: "¿Cuál es tu teléfono o WhatsApp?",
                        type: "tel",
                        required: true
                    }
                ]
            }
        ]

    };


    // =================================================
    // 2. INITIALIZE QUESTIONNAIRE
    // =================================================

    function InitProjectQuestionnaire() {

        const $ = id => document.getElementById(id);

        const RequiredElements = [
            "ProjectModal",
            "ProjectModalOverlay",
            "CloseProjectModal",
            "SelectedPlanName",
            "QuestionContainer",
            "FormStepText",
            "FormProgressPercent",
            "FormProgressFill",
            "FormBackBtn",
            "FormNextBtn",
            "FormSubmitBtn",
            "ChangePlanBtn",
            "ProjectQuestionnaire",
            "Micro_Btn",
            "PYME_Btn",
            "Enterprise_Btn"
        ];

        const Missing = RequiredElements.filter(id => !$(id));

        if (Missing.length) {
            console.error(
                "Prax Questionnaire: Missing HTML elements:",
                Missing
            );
            return;
        }

        const Modal = $("ProjectModal");
        const Form = $("ProjectQuestionnaire");
        const QuestionContainer = $("QuestionContainer");

        // Automatically create the message element if missing.

        let Message = $("ProjectFormMessage");

        if (!Message) {

            Message = document.createElement("p");

            Message.id = "ProjectFormMessage";
            Message.className = "project-form-message";

            Message.setAttribute("role", "status");
            Message.setAttribute("aria-live", "polite");

            QuestionContainer.insertAdjacentElement(
                "afterend",
                Message
            );

        }

        let SelectedPlan = null;
        let CurrentFormStep = 0;
        let ActiveQuestions = [];
        let Answers = {};


        // =================================================
        // 3. ANSWER STORAGE
        // =================================================

        function StorageKey() {
            return `Prax_Project_${SelectedPlan}`;
        }


        function LoadAnswers(Plan) {

            try {

                return JSON.parse(
                    sessionStorage.getItem(`Prax_Project_${Plan}`) || "{}"
                );

            } catch (Error) {

                console.error("Could not load answers:", Error);

                return {};

            }

        }


        function SaveCurrentAnswers() {

            if (!SelectedPlan) return;

            const Inputs = QuestionContainer.querySelectorAll(
                "input, select, textarea"
            );

            Inputs.forEach(Input => {

                if (!Input.name) return;

                Answers[Input.name] = Input.value.trim();

            });

            try {

                sessionStorage.setItem(
                    StorageKey(),
                    JSON.stringify(Answers)
                );

            } catch (Error) {

                console.error("Could not save answers:", Error);

            }

        }


        function RestoreAnswers() {

            QuestionContainer
                .querySelectorAll("input, select, textarea")
                .forEach(Input => {

                    if (
                        Object.prototype.hasOwnProperty.call(
                            Answers,
                            Input.name
                        )
                    ) {

                        Input.value = Answers[Input.name];

                    }

                });

        }


        // =================================================
        // 4. SAFE HTML OUTPUT
        // =================================================

        function EscapeHTML(Value) {

            return String(Value ?? "").replace(/[&<>"']/g, Character => ({
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#39;"
            })[Character]);

        }


        // =================================================
        // 5. RENDER QUESTIONS
        // =================================================

        function RenderFormStep() {

            const Step = ActiveQuestions[CurrentFormStep];

            if (!Step) return;

            let HTML = `
                <div class="question-group">

                    <h3>${EscapeHTML(Step.title)}</h3>
            `;

            Step.questions.forEach((Question, Index) => {

                const Id = `${Question.id}_${CurrentFormStep}_${Index}`;

                HTML += `
                    <div class="question">

                        <label for="${Id}">
                            ${EscapeHTML(Question.label)}
                            ${Question.required ? '<span>*</span>' : ""}
                        </label>
                `;

                if (Question.type === "textarea") {

                    HTML += `
                        <textarea
                            id="${Id}"
                            name="${EscapeHTML(Question.id)}"
                            ${Question.required ? "required" : ""}
                        ></textarea>
                    `;

                } else if (Question.type === "select") {

                    const Options = Question.options.map(Option => `
                        <option value="${EscapeHTML(Option)}">
                            ${EscapeHTML(Option)}
                        </option>
                    `).join("");

                    HTML += `
                        <select
                            id="${Id}"
                            name="${EscapeHTML(Question.id)}"
                            ${Question.required ? "required" : ""}
                        >
                            <option value="">Selecciona una opción</option>
                            ${Options}
                        </select>
                    `;

                } else {

                    const AllowedTypes = [
                        "text",
                        "email",
                        "tel",
                        "url",
                        "number",
                        "date"
                    ];

                    const Type = AllowedTypes.includes(Question.type)
                        ? Question.type
                        : "text";

                    HTML += `
                        <input
                            type="${Type}"
                            id="${Id}"
                            name="${EscapeHTML(Question.id)}"
                            ${Question.required ? "required" : ""}
                        >
                    `;

                }

                HTML += `</div>`;

            });

            HTML += `</div>`;

            QuestionContainer.innerHTML = HTML;

            RestoreAnswers();

            UpdateFormProgress();

            $("FormBackBtn").disabled = CurrentFormStep === 0;

            $("FormNextBtn").hidden =
                CurrentFormStep === ActiveQuestions.length - 1;

            $("FormSubmitBtn").hidden =
                CurrentFormStep !== ActiveQuestions.length - 1;

        }


        // =================================================
        // 6. PROGRESS BAR
        // =================================================

        function UpdateFormProgress() {

            const TotalSteps = ActiveQuestions.length;
            const StepNumber = CurrentFormStep + 1;

            const Percentage = Math.round(
                (StepNumber / TotalSteps) * 100
            );

            $("FormStepText").textContent =
                `Step ${StepNumber} of ${TotalSteps}`;

            $("FormProgressPercent").textContent =
                `${Percentage}%`;

            $("FormProgressFill").style.width =
                `${Percentage}%`;

        }


        // =================================================
        // 7. VALIDATE CURRENT STEP
        // =================================================

        function ValidateCurrentStep() {

            const Inputs = QuestionContainer.querySelectorAll(
                "input, select, textarea"
            );

            for (const Input of Inputs) {

                if (!Input.checkValidity()) {

                    Input.reportValidity();
                    Input.focus();

                    return false;

                }

            }

            return true;

        }


        // =================================================
        // 8. OPEN MODAL
        // =================================================

        function OpenModal() {

            Modal.classList.add("active");

            Modal.setAttribute("aria-hidden", "false");

            document.body.style.overflow = "hidden";

            $("CloseProjectModal").focus();

        }


        // =================================================
        // 9. CLOSE MODAL
        // =================================================

        function CloseModal(SaveAnswers = true) {

            if (SaveAnswers) {
                SaveCurrentAnswers();
            }

            Modal.classList.remove("active");

            Modal.setAttribute("aria-hidden", "true");

            document.body.style.overflow = "";

        }


        // =================================================
        // 10. SELECT PRICING PLAN
        // =================================================

        function SelectPlan(Plan) {

            if (!PlanQuestions[Plan]) {

                console.error("Invalid plan:", Plan);

                return;

            }

            // Preserve answers from the previous plan.

            if (SelectedPlan) {
                SaveCurrentAnswers();
            }

            SelectedPlan = Plan;

            ActiveQuestions = PlanQuestions[Plan];

            CurrentFormStep = 0;

            Answers = LoadAnswers(Plan);

            $("SelectedPlanName").textContent = Plan;

            Form.reset();

            Message.textContent = "";

            RenderFormStep();

            OpenModal();

        }


        // =================================================
        // 11. PRICING BUTTON EVENTS
        // =================================================

        $("Micro_Btn").addEventListener("click", () => {
            SelectPlan("Micro");
        });

        $("PYME_Btn").addEventListener("click", () => {
            SelectPlan("PYME");
        });

        $("Enterprise_Btn").addEventListener("click", () => {
            SelectPlan("Enterprise");
        });


        // =================================================
        // 12. CLOSE EVENTS
        // =================================================

        $("CloseProjectModal").addEventListener("click", () => {
            CloseModal();
        });

        $("ProjectModalOverlay").addEventListener("click", () => {
            CloseModal();
        });

        document.addEventListener("keydown", Event => {

            if (
                Event.key === "Escape" &&
                Modal.classList.contains("active")
            ) {

                CloseModal();

            }

        });


        // =================================================
        // 13. CHANGE PLAN
        // =================================================

        $("ChangePlanBtn").addEventListener("click", () => {

            CloseModal();

            $("Pricing")?.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        });


        // =================================================
        // 14. NEXT STEP
        // =================================================

        $("FormNextBtn").addEventListener("click", () => {

            if (!ValidateCurrentStep()) return;

            SaveCurrentAnswers();

            if (CurrentFormStep < ActiveQuestions.length - 1) {

                CurrentFormStep++;

                Message.textContent = "";

                RenderFormStep();

            }

        });


        // =================================================
        // 15. PREVIOUS STEP
        // =================================================

        $("FormBackBtn").addEventListener("click", () => {

            SaveCurrentAnswers();

            if (CurrentFormStep > 0) {

                CurrentFormStep--;

                Message.textContent = "";

                RenderFormStep();

            }

        });


        // =================================================
        // 16. SUBMIT QUESTIONNAIRE
        // =================================================

        Form.addEventListener("submit", async Event => {

            Event.preventDefault();

            const SubmitButton = $("FormSubmitBtn");

            if (!SubmitButton || !Message) {

                console.error(
                    "Prax Questionnaire: Missing submit or message element."
                );

                return;

            }

            if (!SelectedPlan || !ActiveQuestions.length) {

                console.error(
                    "Prax Questionnaire: No plan or questionnaire selected."
                );

                return;

            }

            // Prevent duplicate submissions.

            if (SubmitButton.disabled) return;

            try {

                // Validate the currently displayed step.

                if (!ValidateCurrentStep()) return;

                // Save the final step.

                SaveCurrentAnswers();

                // Recover all previously saved answers.

                const SavedAnswers = LoadAnswers(SelectedPlan);

                Answers = {
                    ...SavedAnswers,
                    ...Answers
                };

                // Validate every required question.

                const MissingAnswers = [];

                ActiveQuestions.forEach(Step => {

                    Step.questions.forEach(Question => {

                        if (!Question.required) return;

                        const Value = Answers[Question.id];

                        if (
                            Value === undefined ||
                            Value === null ||
                            String(Value).trim() === ""
                        ) {

                            MissingAnswers.push(Question.label);

                        }

                    });

                });

                if (MissingAnswers.length > 0) {

                    console.error(
                        "Missing required answers:",
                        MissingAnswers
                    );

                    Message.textContent =
                        "Por favor, completa todas las preguntas obligatorias.";

                    Message.style.color = "red";

                    return;

                }

                // Loading state.

                SubmitButton.disabled = true;

                SubmitButton.textContent = "Enviando solicitud...";

                Message.textContent = "Enviando tu proyecto...";

                Message.style.color = "";

                // Create Firestore document reference.

                const LeadRef = doc(
                    collection(db, "PraxGroup_Leads")
                );

                const LeadId = LeadRef.id;

                // Prepare lead data.

                const LeadData = {

                    LeadId: LeadId,

                    Plan: SelectedPlan,

                    Answers: { ...Answers },

                    Status: "new",

                    Source: "Prax Group Website",

                    CreatedAt: serverTimestamp(),

                    UpdatedAt: serverTimestamp()

                };

                // Debug information.

                console.log(
                    "Firebase Project:",
                    db.app.options.projectId
                );

                console.log(
                    "Firestore Document Path:",
                    LeadRef.path
                );

                console.log(
                    "Generated Lead ID:",
                    LeadId
                );

                console.log(
                    "Complete Questionnaire Answers:",
                    Answers
                );

                console.log(
                    "Lead Data:",
                    LeadData
                );

                // Save document to Firestore.

                await setDoc(LeadRef, LeadData);

                console.log(
                    "Prax Project Lead saved successfully:",
                    LeadId
                );

                // Success message.

                Message.textContent =
                    "¡Tu solicitud ha sido enviada correctamente! Nos pondremos en contacto contigo.";

                Message.style.color = "green";

                // Dispatch event after successful save.

                Form.dispatchEvent(
                    new CustomEvent("prax:lead-submit", {
                        bubbles: true,
                        detail: { ...LeadData }
                    })
                );

                // Clear saved answers after successful submission.

                sessionStorage.removeItem(StorageKey());

                Answers = {};

                Form.reset();

                QuestionContainer.innerHTML = "";

                // Close modal after showing success.

                setTimeout(() => {

                    CloseModal(false);

                    Message.textContent = "";

                }, 2000);

            } catch (Error) {

                console.error(
                    "Error saving Prax project lead:",
                    Error
                );

                Message.textContent =
                    "No pudimos enviar tu solicitud. Por favor, intenta nuevamente.";

                Message.style.color = "red";

            } finally {

                SubmitButton.disabled = false;

                SubmitButton.textContent = "Enviar proyecto";

            }

        });


        // =================================================
        // 17. INITIAL STATE
        // =================================================

        Modal.classList.remove("active");

        Modal.setAttribute("aria-hidden", "true");

        document.body.style.overflow = "";

        console.log(
            "Prax Group questionnaire initialized."
        );

    }


    // =================================================
    // 18. WAIT FOR HTML TO LOAD
    // =================================================

    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            InitProjectQuestionnaire,
            { once: true }
        );

    } else {

        InitProjectQuestionnaire();

    }

})();

// =====================================================
// PRAX GROUP - INTERACTIVE WEBSITE QUESTIONNAIRE
// =====================================================




    
    microContent()
    pymeContent()
    EnterpriseContent()
});






function InitializeMobileMenu() {

    const Menu = document.getElementById("mobileMenu");
    const Toggle = document.getElementById("mobileMenuBtn");

    const CloseBtn = document.getElementById("mobileMenuClose");

    if (CloseBtn) {
        CloseBtn.addEventListener("click", CloseMenu);
    }

    if (!Menu || !Toggle) return;

    const Icon = Toggle.querySelector("i");

    function CloseMenu() {

        Menu.classList.remove("active");
        Toggle.classList.remove("active");
        document.body.classList.remove("menu-open");

        if (Icon) {
            Icon.classList.replace("fa-xmark", "fa-bars");
        }

        Toggle.setAttribute("aria-label", "Abrir menú");
        Toggle.setAttribute("aria-expanded", "false");

    }

    function OpenMenu() {

        Menu.classList.add("active");
        Toggle.classList.add("active");
        document.body.classList.add("menu-open");

        if (Icon) {
            Icon.classList.replace("fa-bars", "fa-xmark");
        }

        Toggle.setAttribute("aria-label", "Cerrar menú");
        Toggle.setAttribute("aria-expanded", "true");

    }

    // Toggle menu
    Toggle.addEventListener("click", () => {

        const IsOpen = Menu.classList.contains("active");

        IsOpen ? CloseMenu() : OpenMenu();

    });

    // Close when selecting a link
    Menu.querySelectorAll("a").forEach(Link => {

        Link.addEventListener("click", CloseMenu);

    });

    // Close when clicking outside
    document.addEventListener("click", Event => {

        if (
            Menu.classList.contains("active") &&
            !Menu.contains(Event.target) &&
            !Toggle.contains(Event.target)
        ) {
            CloseMenu();
        }

    });

    // Close with Escape
    document.addEventListener("keydown", Event => {

        if (Event.key === "Escape") {
            CloseMenu();
        }

    });

}

document.addEventListener("DOMContentLoaded", InitializeMobileMenu);








(() => {
    "use strict";

    const services = {

        webServiceModal: {
            number: "01 / SERVICIOS",
            title: 'Páginas web <span>profesionales</span>',
            description: "Creamos sitios web modernos, funcionales y personalizados que representan la identidad de tu negocio y convierten visitantes en oportunidades comerciales.",
            features: [
                "Diseño personalizado alineado con tu marca.",
                "Estructura y navegación intuitiva.",
                "Secciones para presentar tu negocio y servicios.",
                "Formularios de contacto y botones de WhatsApp.",
                "Integración de dominio y hospedaje.",
                "Certificado de seguridad SSL."
            ],
            ideal: "Negocios y profesionales que buscan establecer una presencia digital sólida y generar nuevos clientes."
        },

        systemsModal: {
            number: "02 / SERVICIOS",
            title: 'SEO y <span>posicionamiento web</span>',
            description: "Optimizamos tu sitio web para mejorar su visibilidad en los motores de búsqueda y facilitar que tus clientes potenciales encuentren tus servicios.",
            features: [
                "Investigación de palabras clave.",
                "Optimización de títulos y descripciones.",
                "Organización de encabezados y contenido.",
                "Optimización de imágenes.",
                "Mejoras de velocidad y rendimiento.",
                "Configuración de Google Search Console.",
                "Optimización técnica SEO."
            ],
            ideal: "Empresas que quieren mejorar su presencia en Google y atraer visitantes interesados en sus productos o servicios."
        },

        automationModal: {
            number: "03 / SERVICIOS",
            title: 'Landing pages <span>orientadas a resultados</span>',
            description: "Diseñamos páginas estratégicas enfocadas en presentar una oferta específica y motivar al visitante a realizar una acción concreta.",
            features: [
                "Diseño enfocado en conversión.",
                "Presentación de productos o servicios.",
                "Textos y llamados a la acción estratégicos.",
                "Formularios para captar prospectos.",
                "Integración con WhatsApp.",
                "Diseño adaptable a dispositivos móviles.",
                "Herramientas de medición."
            ],
            ideal: "Campañas publicitarias, promociones, lanzamiento de productos y generación de prospectos."
        },

        infrastructureModal: {
            number: "04 / SERVICIOS",
            title: 'Sitios <span>corporativos</span>',
            description: "Desarrollamos plataformas web para empresas que necesitan comunicar su estructura, experiencia, servicios y propuesta de valor.",
            features: [
                "Arquitectura web personalizada.",
                "Secciones institucionales y empresariales.",
                "Páginas de servicios y soluciones.",
                "Perfiles de empresa y equipo de trabajo.",
                "Formularios de contacto.",
                "Integración de herramientas empresariales.",
                "Infraestructura segura y escalable."
            ],
            ideal: "Empresas, despachos profesionales y organizaciones que necesitan una plataforma digital completa."
        },

        DesineModal: {
            number: "05 / SERVICIOS",
            title: 'Diseño <span>responsive</span>',
            description: "Adaptamos tu sitio web para ofrecer una experiencia consistente y funcional en computadoras, tablets y teléfonos móviles.",
            features: [
                "Adaptación a diferentes tamaños de pantalla.",
                "Menús optimizados para dispositivos móviles.",
                "Distribución flexible de contenido.",
                "Imágenes y elementos adaptables.",
                "Botones y formularios fáciles de utilizar.",
                "Optimización de navegación táctil.",
                "Pruebas multidispositivo."
            ],
            ideal: "Empresas que quieren ofrecer una experiencia profesional independientemente del dispositivo que utilicen sus visitantes."
        },

        reviewaModal: {
            number: "06 / SERVICIOS",
            title: 'Rediseño de <span>sitios web</span>',
            description: "Renovamos sitios existentes para mejorar su apariencia, organización, rendimiento y funcionalidad, conservando los elementos importantes de tu identidad empresarial.",
            features: [
                "Evaluación del sitio actual.",
                "Renovación visual y de identidad digital.",
                "Mejora de estructura y navegación.",
                "Optimización para dispositivos móviles.",
                "Mejoras de velocidad y rendimiento.",
                "Actualización de contenido e imágenes.",
                "Optimización técnica y SEO."
            ],
            ideal: "Empresas con sitios desactualizados, una experiencia de usuario deficiente o páginas que ya no representan la calidad de sus servicios."
        }

    };

    const modal = document.getElementById("serviceModal");

    if (!modal) return;

    const title = document.getElementById("modalTitle");
    const number = document.getElementById("modalNumber");
    const description = document.getElementById("modalDescription");
    const features = document.getElementById("modalFeatures");
    const ideal = document.getElementById("modalIdeal");

    const closeBtn = modal.querySelector(".service-modal-close");
    const overlay = modal.querySelector(".service-modal-overlay");

    function OpenServiceModal(serviceId) {

        const service = services[serviceId];

        if (!service) return;

        number.textContent = service.number;

        // Allows only the predefined title markup.
        title.innerHTML = service.title;

        description.textContent = service.description;

        ideal.textContent = service.ideal;

        features.replaceChildren();

        service.features.forEach(feature => {

            const li = document.createElement("li");

            li.textContent = feature;

            features.appendChild(li);

        });

        modal.classList.add("active");

        document.body.classList.add("modal-open");
    }

    function CloseServiceModal() {

        modal.classList.remove("active");

        document.body.classList.remove("modal-open");
    }

    document.addEventListener("click", event => {

        const trigger = event.target.closest("[data-modal]");

        if (trigger) {

            const serviceId = trigger.dataset.modal;

            if (!services[serviceId]) return;

            event.preventDefault();

            OpenServiceModal(serviceId);

            return;
        }

        if (
            event.target === overlay ||
            event.target.closest(".service-modal-close")
        ) {
            CloseServiceModal();
        }

    });

    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {
            CloseServiceModal();
        }

    });

})();


document.addEventListener("click", function (e) {

    const btn = e.target.closest("#SI_Btn");
  

    if (!btn) return;
  window.location.hash = "contacto";
    e.preventDefault();

    document.getElementById("serviceModal")?.classList.remove("active");


});


document.addEventListener("DOMContentLoaded", () => {

    const FAQItems = document.querySelectorAll(".faq-item");

    FAQItems.forEach((Item) => {

        const Question = Item.querySelector(".faq-question");
        const Answer = Item.querySelector(".faq-answer");
        const Icon = Question.querySelector("i");

        Question.addEventListener("click", () => {

            const IsActive = Item.classList.contains("active");

            // Close all FAQ items
            FAQItems.forEach((OtherItem) => {

                OtherItem.classList.remove("active");

                const OtherAnswer = OtherItem.querySelector(".faq-answer");
                const OtherIcon = OtherItem.querySelector(".faq-question i");

                OtherAnswer.style.maxHeight = null;

                if (OtherIcon) {
                    OtherIcon.classList.remove("fa-minus");
                    OtherIcon.classList.add("fa-plus");
                }

            });

            // Open selected item
            if (!IsActive) {

                Item.classList.add("active");

                Answer.style.maxHeight = Answer.scrollHeight + "px";

                if (Icon) {
                    Icon.classList.remove("fa-plus");
                    Icon.classList.add("fa-minus");
                }

            }

        });

    });

});
















// =====================================
// SAVE PRAX GROUP LEAD
// =====================================

async function SavePraxLead(event) {

    event.preventDefault();

    const Form = document.getElementById("PraxContactForm");
    const SubmitButton = Form.querySelector('[type="submit"]');
    const Message = document.getElementById("PraxFormMessage");

    if (!Form.checkValidity()) {
        Form.reportValidity();
        return;
    }

    try {

        SubmitButton.disabled = true;
        SubmitButton.innerHTML = "Enviando solicitud...";
        Message.textContent = "";

        // =====================================
        // GET FORM DATA
        // =====================================

        const LeadData = {

            Nombre: document.getElementById("nombre").value.trim(),
            Telefono: document.getElementById("telefono").value.trim(),
            Correo: document.getElementById("correo").value.trim(),
            Servicio: document.getElementById("servicio").value,
            Mensaje: document.getElementById("mensaje").value.trim(),

            Status: "new",
            Source: "Prax Group Website",

            CreatedAt: serverTimestamp(),
            UpdatedAt: serverTimestamp()

        };

        // =====================================
        // GENERATE UNIQUE LEAD ID
        // =====================================

        const LeadRef = doc(collection(db, "PraxGroup_Leads"));

        const LeadId = LeadRef.id;

        // =====================================
        // DEBUG
        // =====================================

        console.log("Firebase Project:", db.app.options.projectId);
        console.log("Firestore Document Path:", LeadRef.path);
        console.log("Generated Lead ID:", LeadId);

        // =====================================
        // SAVE TO FIRESTORE
        // =====================================

        await setDoc(LeadRef, {
            LeadId: LeadId,
            ...LeadData
        });

        // =====================================
        // SUCCESS
        // =====================================

        console.log("Prax Lead saved successfully:", LeadId);

        Message.textContent =
            "¡Solicitud enviada correctamente! Nos pondremos en contacto contigo.";

        Message.style.color = "green";

        Form.reset();

        return LeadId;

    } catch (error) {

        console.error("Error saving Prax lead:", error);

        Message.textContent =
            "No pudimos enviar tu solicitud. Intenta nuevamente.";

        Message.style.color = "red";

    } finally {

        SubmitButton.disabled = false;

        SubmitButton.innerHTML = `
            Solicitar cotización
            <i class="fa-solid fa-arrow-right"></i>
        `;

    }

}


// =====================================
// FORM EVENT
// =====================================

const PraxContactForm = document.getElementById("PraxContactForm");

if (PraxContactForm) {
    PraxContactForm.addEventListener("submit", SavePraxLead);
}





console.log("Firebase Project:", db.app.options.projectId);
console.log("Firestore Document Path:", LeadRef.path);
console.log("Generated Lead ID:", LeadId);

