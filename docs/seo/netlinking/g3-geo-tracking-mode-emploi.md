# G3 · Suivre les citations de Waimia par les assistants IA

État au 25 décembre 2026. Un premier relevé existe : 20 questions posées à quatre moteurs, les 10 et 11 décembre 2026. Le compte rendu est dans [geo-releve-2026-12-10.md](../geo-releve-2026-12-10.md), les réponses ligne par ligne dans [geo-tracking.csv](../geo-tracking.csv).

## Le point de départ

| Moteur | Réponses lues | Waimia citée | D'où vient la citation |
| --- | --- | --- | --- |
| Google, aperçus IA | 20 | 2 | Deux pages de waimia.com : l'intégration de Claude, l'AI Act |
| ChatGPT, sans compte | 20 | 2 | La liste de Move On ; pour « Waimia avis », le site, Cofounderbase et Move On |
| Gemini | 20 | 0 | |
| Claude | 20 | 0 | |

Sur les neuf questions d'agence (P01 à P03, P05 à P07, P11, P18 et P19), Waimia n'est citée qu'une fois, par ChatGPT, et grâce au site d'un autre. C'est ce que les envois de [G1](g1-emails-listicles.md) et les fiches de [G2](g2-fiches-annuaires.md) doivent changer.

## Les deux prochains relevés : mi-janvier, puis mars 2027

Les mêmes 20 questions, mot pour mot, sur Google, ChatGPT, Gemini et Claude. Compter une demi-journée.

- **Mi-janvier : un second point de départ.** Les messages partent à partir du 4 janvier. Une page modifiée met des jours, parfois des semaines, à être relue par les moteurs : ce relevé ne dira rien de leur effet. Il dira ce qui bouge tout seul d'un mois à l'autre.
- **Mars : le premier relevé « après ».** Six à huit semaines après le dernier envoi. C'est lui qu'on compare aux deux premiers.

Ensuite, un point par mois.

**Conditions à garder d'un relevé à l'autre**

- ChatGPT : **sans compte**, dans une fenêtre privée. Avec un compte, il lit la mémoire et ramène Waimia dans chaque réponse. Le premier passage de décembre a été écarté pour cette raison.
- Claude et Gemini : le compte de Simon, faute de mieux, en le notant. Le profil du compte peut orienter la réponse, même en conversation privée.
- Google : noter si la session est connectée, et la ville où la question est posée.
- Perplexity : abandonné, il exige une connexion.
- Ouvrir une conversation neuve pour chaque question.

**Ce qu'on note, pour chaque réponse**

| Colonne du fichier | Contenu |
| --- | --- |
| `id_prompt`, `prompt` | P01 à P20 et le texte exact. Ne pas renuméroter, ne pas reformuler |
| `moteur`, `mois`, `date_releve` | Le moteur, le mois (`AAAA-MM`), le jour (`AAAA-MM-JJ`) |
| `waimia_cite` | `oui` ou `non`. Vide si la réponse n'a pas été relevée |
| `url_citee` | L'adresse citée, celle de waimia.com ou celle du site qui parle de Waimia |
| `concurrents_cites` | Les agences nommées, séparées par des points-virgules |
| `releve_par` | Simon, ou l'agent qui a fait le relevé |
| `capture` | Facultatif : l'endroit où la réponse est copiée |
| `notes` | Les sources affichées, une erreur sur Waimia, un réglage inhabituel |

Les lignes « Google AI Mode » et « Perplexity » du fichier sont vides : ce mode de Google n'a pas été relevé en décembre. Les aperçus IA, qui l'ont été, sont dans le compte rendu. En janvier, ajouter 20 lignes « Google (aperçus IA) » au fichier, pour que tout se lise au même endroit.

## Comment compter

- **Citations sans la marque** : les `oui` de P01 à P19. En décembre : 1 pour ChatGPT, 0 pour Claude et Gemini ; 2 pour les aperçus de Google.
- **La marque** : P20, « Waimia avis », se lit à part. Noter ce que le moteur affirme, surtout ce qui est faux. En décembre, Google décrivait un magasin de surf d'Anglet.
- **Les sites des autres** : pour chaque réponse qui cite des agences, noter d'où viennent les noms. Un site cité deux fois devient une cible de G1.

Une réponse change d'un jour à l'autre : un écart d'une citation n'est pas une tendance. Deux relevés de suite dans le même sens commencent à en être une.

## Ce qui ne se mélange pas

- Le relevé mensuel de la routine SEO (`docs/seo/ROUTINE.md`, bilan mensuel) porte sur une huitaine de requêtes et se range dans `docs/seo/data/`. Il ne remplace pas celui-ci.
- Une réponse obtenue dans le compte de Simon avec sa mémoire ne compte pas.

## À quoi sert la mesure

- À savoir quels envois ont porté : Move On, Koïno, Entreprise.ai, La Fabrique du Net apparaissent-ils comme sources ?
- À nourrir l'étude proposée dans [G5](g5-contenus-invites.md), qui attend le relevé de mars.
- À la page [/services/referencement-ia](https://waimia.com/services/referencement-ia), qui ne donne que des résultats mesurés, avec leur date.
