// Generated from catalog/products.json by scripts/build-product-registry.cjs. Do not edit.
(function(root) {
'use strict';
const definition = {
  "schemaVersion": 1,
  "products": [
    {
      "id": "business-ai-phase-1",
      "name": "Business AI Training · Phase 1",
      "kind": "training",
      "focus": "professional",
      "path": "/business/",
      "businessAssignable": true,
      "standaloneCheckout": false,
      "contactFrom": "business",
      "contactBackLabel": "Back to business training",
      "companyInvoiceEligible": true,
      "billingModel": "company-seat-purchase",
      "contactHref": "/business/",
      "contactAccountPrefill": true
    },
    {
      "id": "business-ai-phase-2",
      "name": "Business AI Training · Phase 2",
      "kind": "training",
      "focus": "professional",
      "path": "/business/phase-2/",
      "businessAssignable": true,
      "standaloneCheckout": true,
      "offer": "businessPhase2",
      "grantKey": "businessPhase2",
      "grantLabel": "Business AI Training",
      "accessCollection": "businessPhaseTwoAccess",
      "checkoutAttemptsCollection": "businessPhaseTwoCheckoutAttempts",
      "checkoutDefaults": {
        "name": "Business AI Training · Phase 2",
        "description": "Fifteen guided workplace exercises and a downloadable practice kit with fictional files and starter prompts.",
        "unitAmount": 2499,
        "automaticTax": false
      },
      "requireConfiguredPrice": false,
      "adminFormId": "business-phase2-billing",
      "adminPrefix": "business-phase2",
      "standaloneOrder": 2,
      "navigation": [
        {
          "group": "For businesses",
          "label": "Business AI Training",
          "order": 4,
          "href": "https://learn.realknowledgeonline.com/business/phase-2/"
        }
      ],
      "contactFrom": "business-phase2",
      "contactBackLabel": "Back to Business Phase 2",
      "companyInvoiceEligible": true,
      "billingModel": "one-time",
      "contactHref": "/business/phase-2/",
      "contactAccountPrefill": true,
      "helperLinks": [
        {
          "key": "businessTraining",
          "label": "Business AI Training",
          "target": "path"
        }
      ]
    },
    {
      "id": "individual-ai-phase-1",
      "name": "Individual AI Training · Phase 1",
      "kind": "training",
      "focus": "individual",
      "path": "/training/",
      "businessAssignable": true,
      "standaloneCheckout": true,
      "offer": "individual",
      "grantKey": "phase1",
      "grantLabel": "New to AI (Individual)",
      "accessCollection": "courseAccess",
      "checkoutAttemptsCollection": "courseCheckoutAttempts",
      "checkoutDefaults": {
        "name": "Individual AI Training · Phase 1",
        "description": "Learn to choose an AI assistant, set it up, and practice on a task you already do.",
        "unitAmount": 2500,
        "automaticTax": false
      },
      "requireConfiguredPrice": false,
      "adminFormId": "individual-billing",
      "adminPrefix": "offer",
      "standaloneOrder": 0,
      "navigation": [
        {
          "group": "For individuals",
          "label": "New to AI (Individual)",
          "order": 2,
          "href": "https://learn.realknowledgeonline.com/training/"
        }
      ],
      "contactFrom": "training",
      "contactBackLabel": "Back to individual training",
      "companyInvoiceEligible": true,
      "billingModel": "one-time",
      "contactHref": "/training/",
      "contactAccountPrefill": true,
      "helperLinks": [
        {
          "key": "personalIntro",
          "label": "New to AI",
          "target": "path"
        }
      ]
    },
    {
      "id": "individual-ai-phase-2",
      "name": "Individual AI Training · Phase 2",
      "kind": "training",
      "focus": "individual",
      "path": "/training/phase-2/",
      "businessAssignable": true,
      "standaloneCheckout": true,
      "offer": "phase2",
      "grantKey": "phase2",
      "grantLabel": "Personal AI Training",
      "accessCollection": "phaseTwoAccess",
      "checkoutAttemptsCollection": "phaseTwoCheckoutAttempts",
      "checkoutDefaults": {
        "name": "Individual AI Training · Phase 2",
        "description": "Ten guided practice exercises and a downloadable kit of fictional files and starter prompts.",
        "unitAmount": null,
        "automaticTax": false
      },
      "requireConfiguredPrice": true,
      "adminFormId": "phase2-billing",
      "adminPrefix": "phase2",
      "standaloneOrder": 1,
      "navigation": [
        {
          "group": "For individuals",
          "label": "Personal AI Training",
          "order": 1,
          "href": "https://learn.realknowledgeonline.com/training/phase-2/"
        }
      ],
      "contactFrom": "phase2",
      "contactBackLabel": "Back to Phase 2",
      "companyInvoiceEligible": true,
      "billingModel": "one-time",
      "contactHref": "/training/phase-2/",
      "contactAccountPrefill": true,
      "helperLinks": [
        {
          "key": "personalTraining",
          "label": "Personal AI Training",
          "target": "path"
        }
      ]
    },
    {
      "id": "general-ai-certification",
      "name": "General Use AI Certification",
      "kind": "certification",
      "focus": "professional",
      "path": "/certification/",
      "businessAssignable": true,
      "standaloneCheckout": true,
      "offer": "certification",
      "grantKey": "certification",
      "grantLabel": "General Use AI Certification",
      "accessCollection": "certificationAccess",
      "checkoutAttemptsCollection": "certificationCheckoutAttempts",
      "checkoutDefaults": {
        "name": "Real Knowledge General Use AI Certification",
        "description": "Pay once for the course, exam, and future renewals. Keep your credential current by passing the latest exam.",
        "unitAmount": 4999,
        "automaticTax": false
      },
      "requireConfiguredPrice": false,
      "adminFormId": "certification-billing",
      "adminPrefix": "certification",
      "certificateKey": "general",
      "certificatePrefix": "RK-GAI-",
      "progressCollection": "certificationProgress",
      "standaloneOrder": 3,
      "navigation": [
        {
          "group": "Certifications",
          "label": "General Use AI Certification",
          "order": 1,
          "href": "https://learn.realknowledgeonline.com/certification/"
        }
      ],
      "publicAnchor": "general-use",
      "publicPath": "certifications.html#general-use",
      "publicTitleId": "general-title",
      "cardOrder": 4,
      "actionLabel": "View General Use AI",
      "contactFrom": "certification",
      "contactBackLabel": "Back to General Use AI Certification",
      "adminTitle": "General Use AI",
      "adminSaveLabel": "Save certification pricing",
      "companyInvoiceEligible": true,
      "billingModel": "one-time",
      "contactHref": "/certification/",
      "contactAccountPrefill": true,
      "helperLinks": [
        {
          "key": "generalAi",
          "label": "General Use AI",
          "target": "path"
        }
      ],
      "paymentDescription": "One payment covers the training, exam, and future renewals."
    },
    {
      "id": "managing-ai-certification",
      "name": "Managing General AI Use Certification",
      "kind": "certification",
      "focus": "professional",
      "path": "/certification/managing/",
      "businessAssignable": true,
      "standaloneCheckout": true,
      "offer": "managingCertification",
      "grantKey": "managingCertification",
      "grantLabel": "Managing General AI Use Certification",
      "accessCollection": "managingCertificationAccess",
      "checkoutAttemptsCollection": "managingCertificationCheckoutAttempts",
      "checkoutDefaults": {
        "name": "Real Knowledge Managing General AI Use Certification",
        "description": "Pay once for training and renewal exams on supervising everyday AI use.",
        "unitAmount": 4999,
        "automaticTax": false
      },
      "requireConfiguredPrice": false,
      "adminFormId": "managing-certification-billing",
      "adminPrefix": "managing-certification",
      "certificateKey": "managing",
      "certificatePrefix": "RK-MAI-",
      "progressCollection": "managingCertificationProgress",
      "standaloneOrder": 4,
      "navigation": [
        {
          "group": "Certifications",
          "label": "Managing General AI Use Certification",
          "order": 5,
          "href": "https://learn.realknowledgeonline.com/certification/managing/"
        }
      ],
      "publicAnchor": "managing-ai",
      "publicPath": "certifications.html#managing-ai",
      "publicTitleId": "management-title",
      "cardOrder": 10,
      "actionLabel": "View Managing General AI Use",
      "contactFrom": "managing-certification",
      "contactBackLabel": "Back to Managing General AI Use Certification",
      "adminTitle": "Managing General AI Use",
      "adminSaveLabel": "Save management certification pricing",
      "companyInvoiceEligible": true,
      "billingModel": "one-time",
      "contactHref": "/certification/managing/",
      "contactAccountPrefill": true,
      "helperLinks": [
        {
          "key": "managingAi",
          "label": "Managing General AI Use",
          "target": "path"
        }
      ],
      "paymentDescription": "One payment covers training for frontline managers, the exam, and future renewals."
    },
    {
      "id": "security-certification",
      "name": "Everyday Security Certification",
      "kind": "certification",
      "focus": "professional",
      "path": "/certification/security/",
      "businessAssignable": true,
      "standaloneCheckout": true,
      "offer": "securityCertification",
      "grantKey": "securityCertification",
      "grantLabel": "Everyday Security Certification",
      "accessCollection": "securityCertificationAccess",
      "checkoutAttemptsCollection": "securityCertificationCheckoutAttempts",
      "checkoutDefaults": {
        "name": "Real Knowledge Everyday Security Certification",
        "description": "Everyday security training, an exam, and future renewals with one payment.",
        "unitAmount": 4999,
        "automaticTax": false
      },
      "requireConfiguredPrice": false,
      "adminFormId": "security-certification-billing",
      "adminPrefix": "security-certification",
      "certificateKey": "security",
      "certificatePrefix": "RK-SEC-",
      "progressCollection": "securityCertificationProgress",
      "standaloneOrder": 5,
      "navigation": [
        {
          "group": "Certifications",
          "label": "Everyday Security Certification",
          "order": 2,
          "href": "https://learn.realknowledgeonline.com/certification/security/"
        }
      ],
      "publicAnchor": "everyday-security",
      "publicPath": "certifications.html#everyday-security",
      "publicTitleId": "security-title",
      "cardOrder": 5,
      "actionLabel": "View Everyday Security",
      "contactFrom": "security-certification",
      "contactBackLabel": "Back to Everyday Security Certification",
      "adminTitle": "Everyday Security",
      "adminSaveLabel": "Save security certification pricing",
      "companyInvoiceEligible": true,
      "billingModel": "one-time",
      "contactHref": "/certification/security/",
      "contactAccountPrefill": true,
      "helperLinks": [
        {
          "key": "security",
          "label": "Everyday Security",
          "target": "path"
        }
      ]
    },
    {
      "id": "safe-ai-agents-certification",
      "name": "Safe AI Agents and Automation Certification",
      "kind": "certification",
      "focus": "professional",
      "path": "/certification/agents/",
      "businessAssignable": true,
      "standaloneCheckout": true,
      "offer": "agentsCertification",
      "grantKey": "agentsCertification",
      "grantLabel": "Safe AI Agents and Automation Certification",
      "accessCollection": "agentsCertificationAccess",
      "checkoutAttemptsCollection": "agentsCertificationCheckoutAttempts",
      "checkoutDefaults": {
        "name": "Real Knowledge Safe AI Agents and Automation Certification",
        "description": "Practical training on safe AI delegation, permissions, review, and incident response. One payment includes the exam and future renewals.",
        "unitAmount": 1499,
        "automaticTax": false
      },
      "requireConfiguredPrice": false,
      "adminFormId": "agents-certification-billing",
      "adminPrefix": "agents-certification",
      "certificateKey": "agents",
      "certificatePrefix": "RK-SAA-",
      "progressCollection": "agentsCertificationProgress",
      "standaloneOrder": 6,
      "navigation": [
        {
          "group": "Certifications",
          "label": "Safe AI Agents and Automation Certification",
          "order": 6,
          "href": "https://learn.realknowledgeonline.com/certification/agents/"
        }
      ],
      "publicAnchor": "safe-ai-agents",
      "publicPath": "certifications.html#safe-ai-agents",
      "publicTitleId": "agents-title",
      "cardOrder": 11,
      "actionLabel": "View Safe AI Agents and Automation",
      "contactFrom": "agents-certification",
      "contactBackLabel": "Back to Safe AI Agents and Automation Certification",
      "adminTitle": "Safe AI Agents and Automation",
      "adminSaveLabel": "Save AI agents certification pricing",
      "companyInvoiceEligible": true,
      "billingModel": "one-time",
      "contactHref": "/certification/agents/",
      "contactAccountPrefill": true,
      "helperLinks": [
        {
          "key": "agents",
          "label": "Safe AI Agents and Automation",
          "target": "path"
        }
      ]
    },
    {
      "id": "ai-fraud-prevention-certification",
      "name": "AI Impersonation and Business Fraud Prevention Certification",
      "kind": "certification",
      "focus": "professional",
      "path": "/certification/fraud/",
      "businessAssignable": true,
      "standaloneCheckout": true,
      "offer": "fraudCertification",
      "grantKey": "fraudCertification",
      "grantLabel": "AI Impersonation and Business Fraud Prevention Certification",
      "accessCollection": "fraudCertificationAccess",
      "checkoutAttemptsCollection": "fraudCertificationCheckoutAttempts",
      "checkoutDefaults": {
        "name": "Real Knowledge AI Impersonation and Business Fraud Prevention Certification",
        "description": "Practical business scenarios on verifying identities, protecting payments and information, and reporting suspected fraud. One payment includes the exam and future renewals.",
        "unitAmount": 1499,
        "automaticTax": false
      },
      "requireConfiguredPrice": false,
      "adminFormId": "fraud-certification-billing",
      "adminPrefix": "fraud-certification",
      "certificateKey": "fraud",
      "certificatePrefix": "RK-BFP-",
      "progressCollection": "fraudCertificationProgress",
      "standaloneOrder": 7,
      "navigation": [
        {
          "group": "Certifications",
          "label": "AI Impersonation and Business Fraud Prevention Certification",
          "order": 7,
          "href": "https://learn.realknowledgeonline.com/certification/fraud/"
        }
      ],
      "publicAnchor": "business-fraud",
      "publicPath": "certifications.html#business-fraud",
      "publicTitleId": "fraud-title",
      "cardOrder": 9,
      "actionLabel": "View Business Fraud Prevention",
      "contactFrom": "fraud-certification",
      "contactBackLabel": "Back to AI Impersonation and Business Fraud Prevention Certification",
      "adminTitle": "AI Impersonation and Business Fraud Prevention",
      "adminSaveLabel": "Save fraud prevention certification pricing",
      "companyInvoiceEligible": true,
      "billingModel": "one-time",
      "contactHref": "/certification/fraud/",
      "contactAccountPrefill": true,
      "helperLinks": [
        {
          "key": "fraud",
          "label": "AI Impersonation and Business Fraud Prevention",
          "target": "path"
        }
      ]
    },
    {
      "id": "personal-scam-prevention-certification",
      "name": "Personal Scam Prevention Certification",
      "kind": "certification",
      "focus": "individual",
      "path": "/certification/personal-scams/",
      "businessAssignable": true,
      "standaloneCheckout": true,
      "offer": "personalScamCertification",
      "grantKey": "personalScamCertification",
      "grantLabel": "Personal Scam Prevention Certification",
      "accessCollection": "personalScamCertificationAccess",
      "checkoutAttemptsCollection": "personalScamCertificationCheckoutAttempts",
      "checkoutDefaults": {
        "name": "Real Knowledge Personal Scam Prevention Certification",
        "description": "Practical personal scenarios on checking suspicious requests, protecting accounts and money, and responding to scams. One payment includes the exam and future renewals.",
        "unitAmount": 1499,
        "automaticTax": false
      },
      "requireConfiguredPrice": false,
      "adminFormId": "personal-scam-certification-billing",
      "adminPrefix": "personal-scam-certification",
      "certificateKey": "personalScam",
      "certificatePrefix": "RK-PSP-",
      "progressCollection": "personalScamCertificationProgress",
      "standaloneOrder": 8,
      "navigation": [
        {
          "group": "Certifications",
          "label": "Personal Scam Prevention Certification",
          "order": 10,
          "href": "https://learn.realknowledgeonline.com/certification/personal-scams/"
        }
      ],
      "publicAnchor": "personal-scams",
      "publicPath": "certifications.html#personal-scams",
      "publicTitleId": "personal-scams-title",
      "cardOrder": 3,
      "actionLabel": "View Personal Scam Prevention",
      "contactFrom": "personal-scam-certification",
      "contactBackLabel": "Back to Personal Scam Prevention Certification",
      "adminTitle": "Personal Scam Prevention",
      "adminSaveLabel": "Save personal scam prevention certification pricing",
      "companyInvoiceEligible": true,
      "billingModel": "one-time",
      "contactHref": "/certification/personal-scams/",
      "contactAccountPrefill": true,
      "helperLinks": [
        {
          "key": "personalScams",
          "label": "Personal Scam Prevention",
          "target": "path"
        }
      ]
    },
    {
      "id": "workplace-information-protection-certification",
      "name": "Workplace Information Protection Certification",
      "kind": "certification",
      "focus": "professional",
      "path": "/certification/information-protection/",
      "businessAssignable": true,
      "standaloneCheckout": true,
      "offer": "informationProtectionCertification",
      "grantKey": "informationProtectionCertification",
      "grantLabel": "Workplace Information Protection Certification",
      "accessCollection": "informationProtectionCertificationAccess",
      "checkoutAttemptsCollection": "informationProtectionCertificationCheckoutAttempts",
      "checkoutDefaults": {
        "name": "Real Knowledge Workplace Information Protection Certification",
        "description": "Practical workplace scenarios on protecting information, using approved tools, sharing appropriately, and responding to mistakes. One payment includes the exam and future renewals.",
        "unitAmount": 1499,
        "automaticTax": false
      },
      "requireConfiguredPrice": false,
      "adminFormId": "information-protection-certification-billing",
      "adminPrefix": "information-protection-certification",
      "certificateKey": "informationProtection",
      "certificatePrefix": "RK-WIP-",
      "progressCollection": "informationProtectionCertificationProgress",
      "standaloneOrder": 9,
      "navigation": [
        {
          "group": "Certifications",
          "label": "Workplace Information Protection Certification",
          "order": 11,
          "href": "https://learn.realknowledgeonline.com/certification/information-protection/"
        }
      ],
      "publicAnchor": "information-protection",
      "publicPath": "certifications.html#information-protection",
      "publicTitleId": "information-title",
      "cardOrder": 8,
      "actionLabel": "View Workplace Information Protection",
      "contactFrom": "information-protection-certification",
      "contactBackLabel": "Back to Workplace Information Protection Certification",
      "adminTitle": "Workplace Information Protection",
      "adminSaveLabel": "Save information protection certification pricing",
      "companyInvoiceEligible": true,
      "billingModel": "one-time",
      "contactHref": "/certification/information-protection/",
      "contactAccountPrefill": true,
      "helperLinks": [
        {
          "key": "information",
          "label": "Workplace Information Protection",
          "target": "path"
        }
      ]
    },
    {
      "id": "personal-safe-ai-use-certification",
      "name": "Personal Safe AI Use Certification",
      "kind": "certification",
      "focus": "individual",
      "path": "/certification/personal-ai/",
      "businessAssignable": true,
      "standaloneCheckout": true,
      "offer": "personalAiCertification",
      "grantKey": "personalAiCertification",
      "grantLabel": "Personal Safe AI Use Certification",
      "accessCollection": "personalAiCertificationAccess",
      "checkoutAttemptsCollection": "personalAiCertificationCheckoutAttempts",
      "checkoutDefaults": {
        "name": "Real Knowledge Personal Safe AI Use Certification",
        "description": "Practical personal scenarios on checking AI answers, protecting private information, controlling AI actions, and recognizing when to seek help. One payment includes the exam and future renewals.",
        "unitAmount": 1499,
        "automaticTax": false
      },
      "requireConfiguredPrice": false,
      "adminFormId": "personal-ai-certification-billing",
      "adminPrefix": "personal-ai-certification",
      "certificateKey": "personalAi",
      "certificatePrefix": "RK-PAI-",
      "progressCollection": "personalAiCertificationProgress",
      "standaloneOrder": 10,
      "navigation": [
        {
          "group": "Certifications",
          "label": "Personal Safe AI Use Certification",
          "order": 8,
          "href": "https://learn.realknowledgeonline.com/certification/personal-ai/"
        }
      ],
      "publicAnchor": "personal-ai",
      "publicPath": "certifications.html#personal-ai",
      "publicTitleId": "personal-ai-title",
      "cardOrder": 2,
      "actionLabel": "View Personal Safe AI Use",
      "contactFrom": "personal-ai-certification",
      "contactBackLabel": "Back to Personal Safe AI Use Certification",
      "adminTitle": "Personal Safe AI Use",
      "adminSaveLabel": "Save personal safe AI certification pricing",
      "companyInvoiceEligible": true,
      "billingModel": "one-time",
      "contactHref": "/certification/personal-ai/",
      "contactAccountPrefill": true,
      "helperLinks": [
        {
          "key": "personalAi",
          "label": "Personal Safe AI Use",
          "target": "path"
        }
      ]
    },
    {
      "id": "payment-card-security-certification",
      "name": "Payment Card Security Awareness Certification",
      "kind": "certification",
      "focus": "professional",
      "path": "/certification/payment-cards/",
      "businessAssignable": true,
      "standaloneCheckout": true,
      "offer": "paymentCardCertification",
      "grantKey": "paymentCardCertification",
      "grantLabel": "Payment Card Security Awareness Certification",
      "accessCollection": "paymentCardCertificationAccess",
      "checkoutAttemptsCollection": "paymentCardCertificationCheckoutAttempts",
      "checkoutDefaults": {
        "name": "Real Knowledge Payment Card Security Awareness Certification",
        "description": "Practical workplace scenarios on handling payment card information, approved payment systems, suspicious requests, and incident reporting. One payment includes the exam and future renewals.",
        "unitAmount": 1499,
        "automaticTax": false
      },
      "requireConfiguredPrice": false,
      "adminFormId": "payment-card-certification-billing",
      "adminPrefix": "payment-card-certification",
      "certificateKey": "paymentCard",
      "certificatePrefix": "RK-PCS-",
      "progressCollection": "paymentCardCertificationProgress",
      "standaloneOrder": 11,
      "navigation": [
        {
          "group": "Certifications",
          "label": "Payment Card Security Awareness Certification",
          "order": 4,
          "href": "https://learn.realknowledgeonline.com/certification/payment-cards/"
        }
      ],
      "publicAnchor": "payment-card-security",
      "publicPath": "certifications.html#payment-card-security",
      "publicTitleId": "payment-card-title",
      "cardOrder": 7,
      "actionLabel": "View Payment Card Security Awareness",
      "contactFrom": "payment-card-certification",
      "contactBackLabel": "Back to Payment Card Security Awareness Certification",
      "adminTitle": "Payment Card Security Awareness",
      "adminSaveLabel": "Save payment card security certification pricing",
      "companyInvoiceEligible": true,
      "billingModel": "one-time",
      "contactHref": "/certification/payment-cards/",
      "contactAccountPrefill": true,
      "helperLinks": [
        {
          "key": "cards",
          "label": "Payment Card Security Awareness",
          "target": "path"
        }
      ]
    },
    {
      "id": "business-ethics-certification",
      "name": "Business Ethics and Reporting Concerns Certification",
      "kind": "certification",
      "focus": "professional",
      "path": "/certification/business-ethics/",
      "businessAssignable": true,
      "standaloneCheckout": true,
      "offer": "businessEthicsCertification",
      "grantKey": "businessEthicsCertification",
      "grantLabel": "Business Ethics and Reporting Concerns Certification",
      "accessCollection": "businessEthicsCertificationAccess",
      "checkoutAttemptsCollection": "businessEthicsCertificationCheckoutAttempts",
      "checkoutDefaults": {
        "name": "Real Knowledge Business Ethics and Reporting Concerns Certification",
        "description": "Practical workplace scenarios on conflicts of interest, truthful records, ethical decisions, reporting concerns, and responding safely. One payment includes the exam and future renewals.",
        "unitAmount": 1499,
        "automaticTax": false
      },
      "requireConfiguredPrice": false,
      "adminFormId": "business-ethics-certification-billing",
      "adminPrefix": "business-ethics-certification",
      "certificateKey": "businessEthics",
      "certificatePrefix": "RK-BER-",
      "progressCollection": "businessEthicsCertificationProgress",
      "standaloneOrder": 12,
      "navigation": [
        {
          "group": "Certifications",
          "label": "Business Ethics and Reporting Concerns Certification",
          "order": 3,
          "href": "https://learn.realknowledgeonline.com/certification/business-ethics/"
        }
      ],
      "publicAnchor": "business-ethics",
      "publicPath": "certifications.html#business-ethics",
      "publicTitleId": "business-ethics-title",
      "cardOrder": 6,
      "actionLabel": "View Business Ethics and Reporting Concerns",
      "contactFrom": "business-ethics-certification",
      "contactBackLabel": "Back to Business Ethics and Reporting Concerns Certification",
      "adminTitle": "Business Ethics and Reporting Concerns",
      "adminSaveLabel": "Save business ethics certification pricing",
      "companyInvoiceEligible": true,
      "billingModel": "one-time",
      "contactHref": "/certification/business-ethics/",
      "contactAccountPrefill": true,
      "helperLinks": [
        {
          "key": "ethics",
          "label": "Business Ethics and Reporting Concerns",
          "target": "path"
        }
      ]
    },
    {
      "id": "personal-finance-certification",
      "name": "Personal Finance Essentials Certification",
      "kind": "certification",
      "focus": "individual",
      "path": "/certification/personal-finance/",
      "businessAssignable": true,
      "standaloneCheckout": true,
      "offer": "personalFinanceCertification",
      "grantKey": "personalFinanceCertification",
      "grantLabel": "Personal Finance Essentials Certification",
      "accessCollection": "personalFinanceCertificationAccess",
      "checkoutAttemptsCollection": "personalFinanceCertificationCheckoutAttempts",
      "checkoutDefaults": {
        "name": "Real Knowledge Personal Finance Essentials Certification",
        "description": "Practical personal finance scenarios on budgeting, credit, debt, saving, checking financial information, and recognizing when to seek qualified help. One payment includes the exam and future renewals.",
        "unitAmount": 1499,
        "automaticTax": false
      },
      "requireConfiguredPrice": false,
      "adminFormId": "personal-finance-certification-billing",
      "adminPrefix": "personal-finance-certification",
      "certificateKey": "personalFinance",
      "certificatePrefix": "RK-PFE-",
      "progressCollection": "personalFinanceCertificationProgress",
      "standaloneOrder": 13,
      "navigation": [
        {
          "group": "Certifications",
          "label": "Personal Finance Essentials Certification",
          "order": 9,
          "href": "https://learn.realknowledgeonline.com/certification/personal-finance/"
        }
      ],
      "publicAnchor": "personal-finance",
      "publicPath": "certifications.html#personal-finance",
      "publicTitleId": "personal-finance-title",
      "cardOrder": 1,
      "actionLabel": "View Personal Finance Essentials",
      "contactFrom": "personal-finance-certification",
      "contactBackLabel": "Back to Personal Finance Essentials Certification",
      "adminTitle": "Personal Finance Essentials",
      "adminSaveLabel": "Save personal finance certification pricing",
      "companyInvoiceEligible": true,
      "billingModel": "one-time",
      "contactHref": "/certification/personal-finance/",
      "contactAccountPrefill": true,
      "helperLinks": [
        {
          "key": "finance",
          "label": "Personal Finance Essentials",
          "target": "path"
        }
      ]
    },
    {
      "id": "private-certification",
      "name": "Company Certifications",
      "kind": "service",
      "focus": "professional",
      "path": "/business/register/?product=private-certification",
      "businessAssignable": false,
      "standaloneCheckout": false,
      "pricingSettings": "companyDocumentPlans",
      "navigation": [
        {
          "group": "For businesses",
          "label": "Custom Company Certifications",
          "order": 1,
          "href": "business.html#company-training"
        }
      ],
      "companyInvoiceEligible": true,
      "billingModel": "setup-and-shared-subscription",
      "publicPath": "business.html#company-training",
      "helperLinks": [
        {
          "key": "companyCertification",
          "label": "Custom Company Certifications",
          "target": "publicPath"
        },
        {
          "key": "setupCertification",
          "label": "Set Up a Company Certification",
          "target": "path"
        }
      ]
    },
    {
      "id": "employee-resources",
      "name": "Company Knowledge Q&A",
      "kind": "service",
      "focus": "professional",
      "path": "/business/register/?product=employee-resources",
      "businessAssignable": false,
      "standaloneCheckout": false,
      "pricingSettings": "companyDocumentPlans",
      "navigation": [
        {
          "group": "For businesses",
          "label": "Company Knowledge Q&A",
          "order": 2,
          "href": "business.html#employee-resources"
        }
      ],
      "companyInvoiceEligible": true,
      "billingModel": "setup-and-shared-subscription",
      "publicPath": "business.html#employee-resources",
      "helperLinks": [
        {
          "key": "companyQa",
          "label": "Company Knowledge Q&A",
          "target": "publicPath"
        },
        {
          "key": "setupQa",
          "label": "Set Up Company Knowledge Q&A",
          "target": "path"
        }
      ]
    },
    {
      "id": "in-person-training",
      "name": "In-Person AI Training",
      "kind": "service",
      "focus": "both",
      "path": "/contact/in-person/",
      "businessAssignable": false,
      "standaloneCheckout": false,
      "pricingSettings": "inPerson",
      "navigation": [
        {
          "group": "For businesses",
          "label": "In-Person Business AI Training",
          "order": 5,
          "href": "https://learn.realknowledgeonline.com/contact/in-person/?from=business-visit"
        },
        {
          "group": "For individuals",
          "label": "Personal AI Setup & Introduction",
          "order": 3,
          "href": "https://learn.realknowledgeonline.com/contact/in-person/?from=individual-visit"
        }
      ],
      "contactReturns": [
        {
          "from": "individual-visit",
          "href": "https://realknowledgeonline.com/individuals.html#local-help",
          "label": "Back to personal setup and introduction"
        },
        {
          "from": "business-visit",
          "href": "https://realknowledgeonline.com/business.html#consulting",
          "label": "Back to business services"
        }
      ],
      "companyInvoiceEligible": false,
      "billingModel": "hourly-request",
      "dashboardVariants": [
        {
          "id": "personal-visit",
          "focus": "individual",
          "category": "service",
          "name": "In-person AI setup and training",
          "path": "/contact/in-person/?from=individual-visit",
          "price": null,
          "access": false,
          "description": "Request personal help setting up or using AI in Washington County, Utah.",
          "cta": "Request a visit"
        },
        {
          "id": "business-visit",
          "focus": "professional",
          "category": "service",
          "name": "In-person business AI training",
          "path": "/contact/in-person/?from=business-visit",
          "price": null,
          "access": false,
          "description": "Request a team training or consultation in Washington County, Utah.",
          "cta": "Request a visit"
        }
      ],
      "helperLinks": [
        {
          "key": "inPerson",
          "label": "In-Person Assistance",
          "target": "path"
        }
      ]
    },
    {
      "id": "business-registration",
      "name": "Business Registration",
      "kind": "service",
      "focus": "professional",
      "path": "/business/register/",
      "businessAssignable": false,
      "standaloneCheckout": false,
      "navigation": [
        {
          "group": "For businesses",
          "label": "Business Registration",
          "order": 3,
          "href": "https://learn.realknowledgeonline.com/business/register/"
        }
      ],
      "contactFrom": "business-registration",
      "contactBackLabel": "Back to Business Registration",
      "companyInvoiceEligible": false,
      "billingModel": "company-registration",
      "contactHref": "/business/register/",
      "contactAccountPrefill": true,
      "helperLinks": [
        {
          "key": "register",
          "label": "Business Registration",
          "target": "path"
        }
      ]
    },
    {
      "id": "business-consulting",
      "name": "AI Consulting & Implementation",
      "kind": "service",
      "focus": "professional",
      "path": "https://realknowledgeonline.com/business.html#consulting",
      "publicPath": "business.html#consulting",
      "businessAssignable": false,
      "standaloneCheckout": false,
      "navigation": [
        {
          "group": "For businesses",
          "label": "AI Consulting & Implementation",
          "order": 6,
          "href": "business.html#consulting"
        }
      ],
      "contactFrom": "business-consulting",
      "contactBackLabel": "Back to AI consulting",
      "companyInvoiceEligible": false,
      "billingModel": "consultation-request",
      "contactHref": "https://realknowledgeonline.com/business.html#consulting",
      "contactAccountPrefill": false
    },
    {
      "id": "business-finance-certification",
      "name": "Practical Business Finance and Accounting Certification",
      "kind": "certification",
      "focus": "professional",
      "path": "/certification/business-finance/",
      "businessAssignable": true,
      "standaloneCheckout": true,
      "offer": "businessFinanceCertification",
      "grantKey": "businessFinanceCertification",
      "grantLabel": "Practical Business Finance and Accounting Certification",
      "accessCollection": "businessFinanceCertificationAccess",
      "checkoutAttemptsCollection": "businessFinanceCertificationCheckoutAttempts",
      "checkoutDefaults": {
        "name": "Real Knowledge Practical Business Finance and Accounting Certification",
        "description": "Read financial statements, interpret ratios and cash flow, question forecasts and financial assumptions, and recognize when specialist review is needed. One payment includes the exam and future renewals.",
        "unitAmount": 1499,
        "automaticTax": false
      },
      "requireConfiguredPrice": false,
      "adminFormId": "business-finance-certification-billing",
      "adminPrefix": "business-finance-certification",
      "certificateKey": "businessFinance",
      "certificatePrefix": "RK-BFA-",
      "progressCollection": "businessFinanceCertificationProgress",
      "standaloneOrder": 14,
      "navigation": [
        {
          "group": "Certifications",
          "label": "Business Finance and Accounting",
          "order": 12,
          "href": "https://learn.realknowledgeonline.com/certification/business-finance/"
        }
      ],
      "publicAnchor": "business-finance",
      "publicPath": "certifications.html#business-finance",
      "publicTitleId": "business-finance-title",
      "cardOrder": 12,
      "actionLabel": "View Business Finance and Accounting",
      "contactFrom": "business-finance-certification",
      "contactBackLabel": "Back to Practical Business Finance and Accounting Certification",
      "adminTitle": "Business Finance and Accounting",
      "adminSaveLabel": "Save business finance and accounting certification pricing",
      "companyInvoiceEligible": true,
      "billingModel": "one-time",
      "contactHref": "/certification/business-finance/",
      "contactAccountPrefill": true,
      "helperLinks": [
        {
          "key": "businessFinance",
          "label": "Business Finance and Accounting",
          "target": "path"
        }
      ]
    },
    {
      "id": "business-marketing-certification",
      "name": "Practical Marketing and Sales Certification",
      "kind": "certification",
      "focus": "professional",
      "path": "/certification/business-marketing/",
      "businessAssignable": true,
      "standaloneCheckout": true,
      "offer": "businessMarketingCertification",
      "grantKey": "businessMarketingCertification",
      "grantLabel": "Practical Marketing and Sales Certification",
      "accessCollection": "businessMarketingCertificationAccess",
      "checkoutAttemptsCollection": "businessMarketingCertificationCheckoutAttempts",
      "checkoutDefaults": {
        "name": "Real Knowledge Practical Marketing and Sales Certification",
        "description": "Evaluate customer research, positioning, campaign results, sales forecasts and marketing spending using practical business judgment. One payment includes the exam and future renewals.",
        "unitAmount": 1499,
        "automaticTax": false
      },
      "requireConfiguredPrice": false,
      "adminFormId": "business-marketing-certification-billing",
      "adminPrefix": "business-marketing-certification",
      "certificateKey": "businessMarketing",
      "certificatePrefix": "RK-BMK-",
      "progressCollection": "businessMarketingCertificationProgress",
      "standaloneOrder": 15,
      "navigation": [
        {
          "group": "Certifications",
          "label": "Marketing and Sales",
          "order": 13,
          "href": "https://learn.realknowledgeonline.com/certification/business-marketing/"
        }
      ],
      "publicAnchor": "business-marketing",
      "publicPath": "certifications.html#business-marketing",
      "publicTitleId": "business-marketing-title",
      "cardOrder": 13,
      "actionLabel": "View Marketing and Sales",
      "contactFrom": "business-marketing-certification",
      "contactBackLabel": "Back to Practical Marketing and Sales Certification",
      "adminTitle": "Marketing and Sales",
      "adminSaveLabel": "Save marketing and sales certification pricing",
      "companyInvoiceEligible": true,
      "billingModel": "one-time",
      "contactHref": "/certification/business-marketing/",
      "contactAccountPrefill": true,
      "helperLinks": [
        {
          "key": "businessMarketing",
          "label": "Marketing and Sales",
          "target": "path"
        }
      ]
    },
    {
      "id": "business-leadership-certification",
      "name": "Practical Management and Leadership Certification",
      "kind": "certification",
      "focus": "professional",
      "path": "/certification/business-leadership/",
      "businessAssignable": true,
      "standaloneCheckout": true,
      "offer": "businessLeadershipCertification",
      "grantKey": "businessLeadershipCertification",
      "grantLabel": "Practical Management and Leadership Certification",
      "accessCollection": "businessLeadershipCertificationAccess",
      "checkoutAttemptsCollection": "businessLeadershipCertificationCheckoutAttempts",
      "checkoutDefaults": {
        "name": "Real Knowledge Practical Management and Leadership Certification",
        "description": "Set expectations, delegate responsibly, evaluate performance, handle concerns and lead practical organizational change. One payment includes the exam and future renewals.",
        "unitAmount": 1499,
        "automaticTax": false
      },
      "requireConfiguredPrice": false,
      "adminFormId": "business-leadership-certification-billing",
      "adminPrefix": "business-leadership-certification",
      "certificateKey": "businessLeadership",
      "certificatePrefix": "RK-BML-",
      "progressCollection": "businessLeadershipCertificationProgress",
      "standaloneOrder": 16,
      "navigation": [
        {
          "group": "Certifications",
          "label": "Management and Leadership",
          "order": 14,
          "href": "https://learn.realknowledgeonline.com/certification/business-leadership/"
        }
      ],
      "publicAnchor": "business-leadership",
      "publicPath": "certifications.html#business-leadership",
      "publicTitleId": "business-leadership-title",
      "cardOrder": 14,
      "actionLabel": "View Management and Leadership",
      "contactFrom": "business-leadership-certification",
      "contactBackLabel": "Back to Practical Management and Leadership Certification",
      "adminTitle": "Management and Leadership",
      "adminSaveLabel": "Save management and leadership certification pricing",
      "companyInvoiceEligible": true,
      "billingModel": "one-time",
      "contactHref": "/certification/business-leadership/",
      "contactAccountPrefill": true,
      "helperLinks": [
        {
          "key": "businessLeadership",
          "label": "Management and Leadership",
          "target": "path"
        }
      ]
    },
    {
      "id": "business-strategy-certification",
      "name": "Practical Business Strategy and Due Diligence Certification",
      "kind": "certification",
      "focus": "professional",
      "path": "/certification/business-strategy/",
      "businessAssignable": true,
      "standaloneCheckout": true,
      "offer": "businessStrategyCertification",
      "grantKey": "businessStrategyCertification",
      "grantLabel": "Practical Business Strategy and Due Diligence Certification",
      "accessCollection": "businessStrategyCertificationAccess",
      "checkoutAttemptsCollection": "businessStrategyCertificationCheckoutAttempts",
      "checkoutDefaults": {
        "name": "Real Knowledge Practical Business Strategy and Due Diligence Certification",
        "description": "Evaluate business models, competitive choices, evidence, strategic risks and due diligence before committing resources. One payment includes the exam and future renewals.",
        "unitAmount": 1499,
        "automaticTax": false
      },
      "requireConfiguredPrice": false,
      "adminFormId": "business-strategy-certification-billing",
      "adminPrefix": "business-strategy-certification",
      "certificateKey": "businessStrategy",
      "certificatePrefix": "RK-BSD-",
      "progressCollection": "businessStrategyCertificationProgress",
      "standaloneOrder": 17,
      "navigation": [
        {
          "group": "Certifications",
          "label": "Business Strategy and Due Diligence",
          "order": 15,
          "href": "https://learn.realknowledgeonline.com/certification/business-strategy/"
        }
      ],
      "publicAnchor": "business-strategy",
      "publicPath": "certifications.html#business-strategy",
      "publicTitleId": "business-strategy-title",
      "cardOrder": 15,
      "actionLabel": "View Business Strategy and Due Diligence",
      "contactFrom": "business-strategy-certification",
      "contactBackLabel": "Back to Practical Business Strategy and Due Diligence Certification",
      "adminTitle": "Business Strategy and Due Diligence",
      "adminSaveLabel": "Save business strategy and due diligence certification pricing",
      "companyInvoiceEligible": true,
      "billingModel": "one-time",
      "contactHref": "/certification/business-strategy/",
      "contactAccountPrefill": true,
      "helperLinks": [
        {
          "key": "businessStrategy",
          "label": "Business Strategy and Due Diligence",
          "target": "path"
        }
      ]
    },
    {
      "id": "business-operations-certification",
      "name": "Practical Operations and Project Management Certification",
      "kind": "certification",
      "focus": "professional",
      "path": "/certification/business-operations/",
      "businessAssignable": true,
      "standaloneCheckout": true,
      "offer": "businessOperationsCertification",
      "grantKey": "businessOperationsCertification",
      "grantLabel": "Practical Operations and Project Management Certification",
      "accessCollection": "businessOperationsCertificationAccess",
      "checkoutAttemptsCollection": "businessOperationsCertificationCheckoutAttempts",
      "checkoutDefaults": {
        "name": "Real Knowledge Practical Operations and Project Management Certification",
        "description": "Read operational results, recognize bottlenecks, assess quality and supply risks, and oversee project scope, resources and changes. One payment includes the exam and future renewals.",
        "unitAmount": 1499,
        "automaticTax": false
      },
      "requireConfiguredPrice": false,
      "adminFormId": "business-operations-certification-billing",
      "adminPrefix": "business-operations-certification",
      "certificateKey": "businessOperations",
      "certificatePrefix": "RK-BOP-",
      "progressCollection": "businessOperationsCertificationProgress",
      "standaloneOrder": 18,
      "navigation": [
        {
          "group": "Certifications",
          "label": "Operations and Project Management",
          "order": 16,
          "href": "https://learn.realknowledgeonline.com/certification/business-operations/"
        }
      ],
      "publicAnchor": "business-operations",
      "publicPath": "certifications.html#business-operations",
      "publicTitleId": "business-operations-title",
      "cardOrder": 16,
      "actionLabel": "View Operations and Project Management",
      "contactFrom": "business-operations-certification",
      "contactBackLabel": "Back to Practical Operations and Project Management Certification",
      "adminTitle": "Operations and Project Management",
      "adminSaveLabel": "Save operations and project management certification pricing",
      "companyInvoiceEligible": true,
      "billingModel": "one-time",
      "contactHref": "/certification/business-operations/",
      "contactAccountPrefill": true,
      "helperLinks": [
        {
          "key": "businessOperations",
          "label": "Operations and Project Management",
          "target": "path"
        }
      ]
    },
    {
      "id": "business-data-certification",
      "name": "Practical Business Data and Technology Certification",
      "kind": "certification",
      "focus": "professional",
      "path": "/certification/business-data/",
      "businessAssignable": true,
      "standaloneCheckout": true,
      "offer": "businessDataCertification",
      "grantKey": "businessDataCertification",
      "grantLabel": "Practical Business Data and Technology Certification",
      "accessCollection": "businessDataCertificationAccess",
      "checkoutAttemptsCollection": "businessDataCertificationCheckoutAttempts",
      "checkoutDefaults": {
        "name": "Real Knowledge Practical Business Data and Technology Certification",
        "description": "Interpret business data, evaluate measurement and uncertainty, and assess technology proposals, information risks and AI-assisted decisions. One payment includes the exam and future renewals.",
        "unitAmount": 1499,
        "automaticTax": false
      },
      "requireConfiguredPrice": false,
      "adminFormId": "business-data-certification-billing",
      "adminPrefix": "business-data-certification",
      "certificateKey": "businessData",
      "certificatePrefix": "RK-BDT-",
      "progressCollection": "businessDataCertificationProgress",
      "standaloneOrder": 19,
      "navigation": [
        {
          "group": "Certifications",
          "label": "Business Data and Technology",
          "order": 17,
          "href": "https://learn.realknowledgeonline.com/certification/business-data/"
        }
      ],
      "publicAnchor": "business-data",
      "publicPath": "certifications.html#business-data",
      "publicTitleId": "business-data-title",
      "cardOrder": 17,
      "actionLabel": "View Business Data and Technology",
      "contactFrom": "business-data-certification",
      "contactBackLabel": "Back to Practical Business Data and Technology Certification",
      "adminTitle": "Business Data and Technology",
      "adminSaveLabel": "Save business data and technology certification pricing",
      "companyInvoiceEligible": true,
      "billingModel": "one-time",
      "contactHref": "/certification/business-data/",
      "contactAccountPrefill": true,
      "helperLinks": [
        {
          "key": "businessData",
          "label": "Business Data and Technology",
          "target": "path"
        }
      ]
    }
  ]
};
const sourceHash = "5d2705e7d4912ab443a3abe31651b7d94fd246e8253ca5a4b97789e73424b88b";
function deepFreeze(value) { if(value && typeof value === 'object' && !Object.isFrozen(value)) { Object.values(value).forEach(deepFreeze); Object.freeze(value); } return value; }
const schemaVersion = definition.schemaVersion;
const products = deepFreeze(definition.products);
const byId = new Map(products.map(product => [product.id,product]));
const getProduct = id => byId.get(id);
function requireProduct(id) { const product=getProduct(id); if(!product) throw new RangeError('Unknown product: '+id); return product; }
function listProducts(filters={}) { if(!filters || typeof filters!=='object' || Array.isArray(filters) || Object.keys(filters).some(key=>!['id','kind','focus','businessAssignable','standaloneCheckout','companyInvoiceEligible','certificateKey','offer'].includes(key))) throw new TypeError('Choose known product filters'); return products.filter(product=>Object.entries(filters).every(([key,value])=>product[key]===value)); }
const api=Object.freeze({schemaVersion,sourceHash,products,getProduct,requireProduct,listProducts});
if(typeof module==='object'&&module.exports)module.exports=api;else root.RealKnowledgeProducts=api;
})(globalThis);
