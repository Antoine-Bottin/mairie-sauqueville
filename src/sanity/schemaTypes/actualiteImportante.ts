// sanity/schemaTypes/actualiteImportante.ts
import { defineArrayMember, defineField, defineType } from "sanity";

export const actualiteImportante = defineType({
  name: "actualiteImportante",
  title: "Actualité importante",
  type: "document",
  fields: [
    defineField({
      name: "titre",
      title: "Titre de l'actualité",
      type: "string",
      description:
        "Affiché dans l'encadré orangé de la rubrique \"Actualité importante\", sous \"Informations utiles\" sur la page d'accueil.",
      validation: (Rule) => Rule.required().error("Le titre est obligatoire."),
    }),
    defineField({
      name: "texte",
      title: "Texte (Optionnel)",
      type: "text",
      rows: 12,
      description:
        "Ex. : message de la gendarmerie. Affiché dans la rubrique, et dans la fenêtre d'alerte si elle est activée. Les retours à la ligne sont conservés.",
    }),
    defineField({
      name: "afficherEnModale",
      title: "Ouvrir une fenêtre d'alerte à l'arrivée sur le site",
      type: "boolean",
      description:
        "Le texte s'ouvre en fenêtre jusqu'à ce que le visiteur la ferme ; il ne la reverra plus ensuite. Une seule fenêtre à la fois : la plus récente.",
      initialValue: false,
      validation: (Rule) =>
        Rule.custom((value, context) =>
          value && !context.document?.texte
            ? "Renseignez le texte à afficher dans la fenêtre."
            : true,
        ),
    }),
    defineField({
      name: "fichiers",
      title: "Documents (PDF ou image)",
      type: "array",
      of: [
        defineArrayMember({
          type: "file",
          title: "PDF",
          options: { accept: "application/pdf" },
        }),
        defineArrayMember({
          type: "image",
          title: "Image",
        }),
      ],
      validation: (Rule) =>
        Rule.custom((value: unknown[] | undefined, context) =>
          value?.length || context.document?.texte
            ? true
            : "Ajoutez au moins un document ou un texte.",
        ),
    }),
    defineField({
      name: "isActive",
      title: "Activer l'actualité",
      type: "boolean",
      description:
        "Désactivez ce bouton pour retirer la rubrique de la page d'accueil sans la supprimer.",
      initialValue: true,
    }),
    defineField({
      name: "dateExpiration",
      title: "Date d'expiration (Optionnel)",
      type: "date",
      description:
        "Si renseignée, la rubrique disparaît automatiquement de la page d'accueil après cette date.",
    }),
  ],
  preview: {
    select: {
      title: "titre",
      active: "isActive",
      expiration: "dateExpiration",
    },
    prepare({ title, active, expiration }) {
      const status = active ? "🟢 EN LIGNE" : "⚫ INACTIF";
      return {
        title: `${status} - ${title}`,
        subtitle: expiration ? `Expire le ${expiration}` : "Pas d'expiration",
      };
    },
  },
});
