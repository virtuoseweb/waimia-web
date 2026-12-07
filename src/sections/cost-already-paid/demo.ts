// Waimia · module `cost-already-paid` · demo bilingue.
// Exemple du chap. 16.10 (logiciel sur mesure) : abonnements + heures de ressaisie, cumulés sur
// cinq ans. Valeurs par défaut étiquetées « hypothèse » ; semaines travaillées fondées sur la
// durée légale des congés payés (source datée). Prix Waimia écrits en jetons et résolus ICI depuis
// src/data/pricing.ts : la démo est aussi affichée en JSON brut par la bibliothèque et le builder,
// qui ne passent pas par le composant (un jeton brut y ferait rougir check-pricing sur dist).
import type { DemoData } from '../../lib/section-demos';
import { applyPricingTokens } from '../../data/pricing';

export const demo: DemoData = applyPricingTokens({
    "type": "cost-already-paid",
    "background": "ink",
    "kicker_fr": "§ Ce que vous louez déjà",
    "kicker_en": "§ What you already rent",
    "h2_fr": "Un logiciel sur mesure vous paraît cher ? Additionnez d'abord ce que vous louez.",
    "h2_en": "Does custom software sound expensive? First add up what you rent.",
    "lede_fr": "Les abonnements logiciels se paient chaque mois et ne vous laissent rien. Les heures passées à recopier d'un outil à l'autre non plus. Mettez vos chiffres : le calcul court sur cinq ans.",
    "lede_en": "Software subscriptions are paid every month and leave you nothing. Neither do the hours spent retyping from one tool to another. Enter your figures: the calculation runs over five years.",
    "inputs": [
      {
        "key": "abonnements",
        "label_fr": "Abonnements logiciels de l'équipe, par mois",
        "label_en": "The team's software subscriptions, per month",
        "kind": "eur",
        "min": 0,
        "max": 5000,
        "step": 50,
        "value": 400,
        "hypothesis": true,
        "note_fr": "Les licences et outils que l'application remplacerait.",
        "note_en": "The licences and tools the application would replace."
      },
      {
        "key": "heures",
        "label_fr": "Heures de ressaisie par semaine, toute l'équipe",
        "label_en": "Hours of retyping per week, whole team",
        "unit_fr": "h par semaine",
        "unit_en": "h per week",
        "min": 0,
        "max": 60,
        "step": 1,
        "value": 5,
        "hypothesis": true
      },
      {
        "key": "coutHeure",
        "label_fr": "Coût chargé d'une heure de travail",
        "label_en": "Loaded cost of one hour of work",
        "kind": "eur",
        "min": 20,
        "max": 150,
        "step": 5,
        "value": 50,
        "hypothesis": true,
        "note_fr": "Salaire et charges ramenés à l'heure ; même valeur de départ que le calculateur de ROI.",
        "note_en": "Salary and payroll charges per hour; same starting value as the ROI calculator."
      },
      {
        "key": "semaines",
        "label_fr": "Semaines travaillées par an",
        "label_en": "Weeks worked per year",
        "unit_fr": "semaines",
        "unit_en": "weeks",
        "min": 40,
        "max": 52,
        "step": 1,
        "value": 46,
        "slider": false,
        "hypothesis": true,
        "note_fr": "Les 52 semaines de l'année, moins les 5 semaines de congés payés et les jours fériés.",
        "note_en": "The 52 weeks of the year, minus the 5 weeks of paid leave and public holidays.",
        "sources": [
          {
            "label_fr": "Service-Public.fr, congés payés du salarié dans le secteur privé",
            "label_en": "Service-Public.fr, paid leave for private-sector employees (in French)",
            "url": "https://www.service-public.gouv.fr/particuliers/vosdroits/F2258",
            "read_at": "2026-12-07"
          }
        ]
      }
    ],
    "terms": [
      {
        "label_fr": "Abonnements",
        "label_en": "Subscriptions",
        "factors": [
          "abonnements"
        ],
        "multiplier": 12
      },
      {
        "label_fr": "Heures de ressaisie",
        "label_en": "Retyping hours",
        "factors": [
          "heures",
          "coutHeure",
          "semaines"
        ],
        "multiplier": 1
      }
    ],
    "horizon_years": 5,
    "offer_fr": "En face, la construction se paie une fois : un sprint de cadrage à {{prix.sprint}} € HT, puis la réalisation sur devis, à {{prix.horaire}} € HT de l'heure. Le code, la base de données et la documentation vous sont remis.",
    "offer_en": "Opposite, the build is paid once: a scoping sprint at €{{prix.sprint.en}} excl. VAT, then the build on quote, at €{{prix.horaire}} excl. VAT per hour of work. The code, the database and the documentation are handed over to you."
  });
